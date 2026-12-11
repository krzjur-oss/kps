// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen, waitFor, fireEvent, cleanup, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createLeafletMockRegistry } from './test/leafletMock';
import * as journeysDataModule from './data/journeysData';
import { quizQuestions } from './data/quizData';
import { INTRO_JOURNEY_OPTION, JOURNEY_OPTION_GROUPS } from './data/journeyOptions';

const leafletRegistry = vi.hoisted(() => ({
  current: null as ReturnType<typeof createLeafletMockRegistry> | null,
}));

vi.mock('leaflet', async () => {
  const { createLeafletMockRegistry: createRegistry } = await import('./test/leafletMock');
  const reg = createRegistry();
  leafletRegistry.current = reg;
  return { default: reg.LMock };
});

import App from './App';

function setupJsdomShims() {
  if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = vi.fn();
  }
  if (!Element.prototype.scrollTo) {
    Element.prototype.scrollTo = vi.fn();
  }
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
}

interface SpeechMockControl {
  voices: SpeechSynthesisVoice[];
  speakCalls: SpeechSynthesisUtterance[];
  cancelCalls: number;
  setVoices: (next: SpeechSynthesisVoice[]) => void;
  triggerVoicesChanged: () => void;
}

function installSpeechMock(initialVoices: SpeechSynthesisVoice[] = []): SpeechMockControl {
  let voices = initialVoices;
  const listeners: Record<string, Array<() => void>> = {};
  const speakCalls: SpeechSynthesisUtterance[] = [];
  const control: SpeechMockControl = {
    voices,
    speakCalls,
    cancelCalls: 0,
    setVoices(next) {
      voices = next;
      control.voices = next;
    },
    triggerVoicesChanged() {
      (listeners.voiceschanged || []).forEach((fn) => fn());
    },
  };

  class MockUtterance {
    text: string;
    lang = 'pl-PL';
    rate = 1;
    pitch = 1;
    voice: SpeechSynthesisVoice | null = null;
    onend: ((this: SpeechSynthesisUtterance, ev: SpeechSynthesisEvent) => void) | null = null;
    onerror: ((this: SpeechSynthesisUtterance, ev: SpeechSynthesisErrorEvent) => void) | null = null;
    constructor(text: string) {
      this.text = text;
    }
  }

  Object.defineProperty(globalThis, 'SpeechSynthesisUtterance', {
    configurable: true,
    writable: true,
    value: MockUtterance,
  });

  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    writable: true,
    value: {
      getVoices: () => voices,
      speak: (u: SpeechSynthesisUtterance) => {
        speakCalls.push(u);
      },
      cancel: () => {
        control.cancelCalls += 1;
      },
      addEventListener: (event: string, fn: () => void) => {
        listeners[event] = listeners[event] || [];
        listeners[event].push(fn);
      },
      removeEventListener: (event: string, fn: () => void) => {
        if (listeners[event]) {
          listeners[event] = listeners[event].filter((h) => h !== fn);
        }
      },
    },
  });

  return control;
}

function makeVoice(lang: string, name: string, localService = true): SpeechSynthesisVoice {
  return {
    lang,
    name,
    localService,
    default: false,
    voiceURI: name,
  } as SpeechSynthesisVoice;
}

describe('App — testy integracyjne kluczowych przepływów', () => {
  beforeEach(() => {
    cleanup();
    vi.restoreAllMocks();
    localStorage.clear();
    setupJsdomShims();
    leafletRegistry.current?.reset();
    // Domyślnie w większości testów oznaczamy dialogi powitalne jako obejrzane,
    // a pierwszy test sprawdza pełne otwarcie i zamknięcie samouczka pierwszego uruchomienia.
    localStorage.setItem('gospel_map_tutorial_seen', 'true');
    localStorage.setItem('gospel_map_about_seen', 'true');
  });

  it('uruchamia aplikację, pokazuje samouczek przy pierwszej wizycie, zamyka go Escape i nawiguje dialogiem O programie', async () => {
    localStorage.clear();
    installSpeechMock([]);
    const user = userEvent.setup();

    render(<App />);

    expect(screen.getByRole('heading', { name: /Krainy Pisma Świętego/i })).toBeInTheDocument();
    const tutorialDialog = screen.getByRole('dialog');
    expect(within(tutorialDialog).getByText(/Witamy w Atlasie!/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    const aboutBtn = screen.getByRole('button', { name: 'O programie' });
    aboutBtn.focus();
    await user.click(aboutBtn);

    const aboutDialog = screen.getByRole('dialog');
    expect(within(aboutDialog).getByText(/O Programie i Licencji/i)).toBeInTheDocument();

    await user.click(within(aboutDialog).getByRole('tab', { name: /Autor i Kontakt/i }));
    expect(within(aboutDialog).getByText(/mgr Krzysztof Jureczek/i)).toBeInTheDocument();
    expect(within(aboutDialog).getByRole('link', { name: /kjureczek@proton\.me/i })).toHaveAttribute(
      'href',
      'mailto:kjureczek@proton.me'
    );

    await user.click(within(aboutDialog).getByRole('tab', { name: /Dane i licencje/i }));
    expect(within(aboutDialog).getByText(/THIRD_PARTY_NOTICES\.md/i)).toBeInTheDocument();
    expect(within(aboutDialog).getByText(/Zarządzanie pamięcią offline/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    expect(aboutBtn).toHaveFocus();
  });

  it('ładuje trasy z każdej grupy (Wprowadzenie, Stary Testament, Nowy Testament), obsługuje wybór z mapy/listy, nawigację wstecz/dalej, filtr okresu i wyszukiwanie', async () => {
    installSpeechMock([]);
    const user = userEvent.setup();

    render(<App />);

    const selector = document.getElementById('journey-selector') as HTMLSelectElement;
    expect(selector.value).toBe(INTRO_JOURNEY_OPTION.id);
    expect(JOURNEY_OPTION_GROUPS).toHaveLength(2);

    // Wybierz trasę ze Starego Testamentu (abraham)
    const otId = JOURNEY_OPTION_GROUPS[0].options.find((o) => o.id === 'abraham')!.id;
    await user.selectOptions(selector, otId);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Droga Patriarchów/i })).toBeInTheDocument();
    });

    // Wybierz trasę z Nowego Testamentu (gospel)
    const ntId = JOURNEY_OPTION_GROUPS[1].options.find((o) => o.id === 'gospel')!.id;
    await user.selectOptions(selector, ntId);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Śladami Ewangelii/i })).toBeInTheDocument();
    });

    // Wybierz stację 3 z listy w panelu bocznym
    const thirdStationItem = document.getElementById('sidebar-event-item-3')!;
    await user.click(thirdStationItem);
    expect(screen.getByText('Klucz 3')).toBeInTheDocument();
    expect(document.getElementById('sidebar-biblical-text-notice')).toHaveTextContent('zgoda niepotwierdzona');

    // Poprzednia stacja z przycisku w panelu bocznym
    await user.click(document.getElementById('sidebar-prev-btn')!);
    expect(screen.getByText('Klucz 2')).toBeInTheDocument();

    // Następna stacja z dolnej osi czasu
    await user.click(document.getElementById('timeline-next-click')!);
    expect(screen.getByText('Klucz 3')).toBeInTheDocument();

    // Wybór punktu bezpośrednio z mapy (kliknięcie aktywnego markera stacji 1 w DOM)
    const activeMapMarkers = document.querySelectorAll<HTMLButtonElement>('[data-mock-leaflet-marker="true"]');
    expect(activeMapMarkers.length).toBeGreaterThan(0);
    fireEvent.click(activeMapMarkers[0]);
    expect(screen.getByText('Klucz 1')).toBeInTheDocument();

    // Wyszukiwanie oraz czyszczenie wyszukiwania
    const searchInput = document.getElementById('sidebar-search-input') as HTMLInputElement;
    await user.type(searchInput, 'Kana');
    expect(screen.getByText(/Miejsca \(1\)/)).toBeInTheDocument();
    await user.click(document.getElementById('sidebar-clear-search')!);
    expect(searchInput.value).toBe('');

    // Filtr okresu (np. Działalność w Galilei) i powrót do Wszystkie
    const galileaFilter = screen.getByRole('button', { name: /^Działalność/i });
    await user.click(galileaFilter);
    expect(galileaFilter).toHaveAttribute('aria-pressed', 'true');
    const allFilter = screen.getByRole('button', { name: /^Wszystkie/i });
    await user.click(allFilter);
    expect(allFilter).toHaveAttribute('aria-pressed', 'true');
  });

  it('przeprowadza pełny miniquiz (odpowiedzi mimo tasowania, wynik, restart i reset po zmianie trasy)', async () => {
    installSpeechMock([]);
    const user = userEvent.setup();

    render(<App />);

    const selector = document.getElementById('journey-selector') as HTMLSelectElement;
    await user.selectOptions(selector, 'abraham');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Droga Patriarchów/i })).toBeInTheDocument();
    });

    const quizTabBtn = document.getElementById('sidebar-quiz-tab-btn')!;
    await user.click(quizTabBtn);

    const expectedQuestions = quizQuestions.abraham;
    for (let i = 0; i < expectedQuestions.length; i++) {
      const q = expectedQuestions[i];
      const correctOptionText = q.options[q.correctAnswerIndex];

      expect(screen.getByText(`Krok ${i + 1} z ${expectedQuestions.length}`)).toBeInTheDocument();
      const correctBtn = screen.getByRole('button', {
        name: new RegExp(correctOptionText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
      });
      await user.click(correctBtn);
      expect(correctBtn).toHaveAttribute('aria-pressed', 'true');

      await user.click(document.getElementById('sidebar-quiz-submit-btn')!);
      expect(screen.getByText(q.explanation)).toBeInTheDocument();

      await user.click(document.getElementById('sidebar-quiz-next-btn')!);
    }

    expect(screen.getByText(/Quiz zakończony!/i)).toBeInTheDocument();
    expect(screen.getByText(`${expectedQuestions.length} / ${expectedQuestions.length}`)).toBeInTheDocument();

    // Restart quizu resetuje wynik, indeks pytania i zaznaczenie
    await user.click(document.getElementById('sidebar-quiz-restart-btn')!);
    expect(screen.getByText(`Krok 1 z ${expectedQuestions.length}`)).toBeInTheDocument();
    expect(document.getElementById('sidebar-quiz-submit-btn')).toBeDisabled();

    // Zmiana trasy resetuje aktywny quiz
    await user.selectOptions(selector, 'gospel');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Śladami Ewangelii/i })).toBeInTheDocument();
    });
    expect(screen.queryByText('Miniquiz Biblijny')).toBeNull();
  });

  it('przełącza widok mobilny Mapa / Opis i obsługuje stan braku polskich głosów oraz wybór głosu TTS i przerwanie po zmianie trasy', async () => {
    const speechMock = installSpeechMock([makeVoice('en-US', 'English', true)]);
    const user = userEvent.setup();

    render(<App />);

    // Przełączenie widoku mobilnego
    const mapMobileBtn = screen.getByRole('button', { name: /Mapa i Trasa/i });
    const infoMobileBtn = screen.getByRole('button', { name: /^Opis/i });
    await user.click(infoMobileBtn);
    expect(infoMobileBtn.className).toContain('bg-[#5a5a40]');
    await user.click(mapMobileBtn);
    expect(mapMobileBtn.className).toContain('bg-[#5a5a40]');

    // Brak polskiego głosu -> przyciski lektora wyłączone i widoczny komunikat
    expect(screen.getAllByText(/Brak polskiego głosu na tym urządzeniu/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: /Brak polskiego głosu na tym urządzeniu/i })[0]).toBeDisabled();

    // Pojawienie się polskich głosów systemowych (voiceschanged)
    speechMock.setVoices([
      makeVoice('pl-PL', 'Zosia', true),
      makeVoice('pl-PL', 'Paulina', false),
    ]);
    speechMock.triggerVoicesChanged();

    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: 'Odtwórz lektora' })[0]).toBeEnabled();
    });

    // Otwarcie ustawień dolnego paska, wybór głosu Paulina i weryfikacja zapisu w localStorage
    await user.click(document.getElementById('timeline-settings-toggle')!);
    const voiceSelect = document.getElementById('timeline-voice-select') as HTMLSelectElement;
    await user.selectOptions(voiceSelect, 'Paulina');
    expect(localStorage.getItem('gospel_map_voice_uri')).toBe('Paulina');

    // Escape zamyka popover ustawień i zwraca fokus na przycisk ustawień
    await user.keyboard('{Escape}');
    expect(document.getElementById('timeline-settings-popover')).toBeNull();
    expect(document.getElementById('timeline-settings-toggle')).toHaveFocus();

    // Start i stop lektora sekcji
    const playBtns = screen.getAllByRole('button', { name: 'Odtwórz lektora' });
    await user.click(playBtns[0]);
    expect(speechMock.speakCalls.length).toBeGreaterThanOrEqual(1);
    expect(speechMock.speakCalls[0].voice?.name).toBe('Paulina');

    const stopBtn = screen.getAllByRole('button', { name: 'Zatrzymaj lektora' })[0];
    await user.click(stopBtn);
    expect(speechMock.cancelCalls).toBeGreaterThanOrEqual(1);

    // Ponowny start lektora i zmiana trasy podczas odczytu -> musi wywołać cancel()
    await user.click(screen.getAllByRole('button', { name: 'Odtwórz lektora' })[0]);
    const cancelsBeforeSwitch = speechMock.cancelCalls;
    await user.selectOptions(document.getElementById('journey-selector') as HTMLSelectElement, 'abraham');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Droga Patriarchów/i })).toBeInTheDocument();
    });
    expect(speechMock.cancelCalls).toBeGreaterThan(cancelsBeforeSwitch);
  });

  it('wyświetla status offline i powraca do stanu online po odzyskaniu połączenia', async () => {
    installSpeechMock([]);
    render(<App />);

    expect(screen.queryByText(/Brak połączenia/i)).toBeNull();

    fireEvent(window, new Event('offline'));
    await waitFor(() => {
      expect(screen.getAllByText(/Brak połączenia/i).length).toBeGreaterThanOrEqual(1);
    });

    fireEvent(window, new Event('online'));
    await waitFor(() => {
      expect(screen.queryByText(/Brak połączenia/i)).toBeNull();
    });
  });

  it('wyświetla widoczny alert błędu gdy dynamiczny import trasy nie powiedzie się i bezpiecznie wraca do poprzedniej trasy', async () => {
    installSpeechMock([]);
    const user = userEvent.setup();
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const origLoadJourney = journeysDataModule.loadJourney;
    vi.spyOn(journeysDataModule, 'loadJourney').mockImplementation((id: string) => {
      if (id === 'daniel') {
        return Promise.reject(new Error('Network chunk load failed'));
      }
      return origLoadJourney(id);
    });

    render(<App />);

    const selector = document.getElementById('journey-selector') as HTMLSelectElement;
    await user.selectOptions(selector, 'daniel');

    const alertBanner = await screen.findByRole('alert');
    expect(within(alertBanner).getByText(/Nie udało się wczytać trasy/i)).toBeInTheDocument();
    expect(selector.value).toBe('intro');
  });
});
