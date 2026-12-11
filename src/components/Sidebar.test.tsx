// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import Sidebar from './Sidebar';
import AboutDialog from './AboutDialog';
import { introJourney } from '../data/journeys/intro';
import type { Journey } from '../data/journeys/types';

describe('Sidebar & AboutDialog — XSS w Markdown, zgodność BT i bezpieczne linki', () => {
  beforeEach(() => {
    cleanup();
    if (!Element.prototype.scrollIntoView) {
      Element.prototype.scrollIntoView = vi.fn();
    }
  });

  it('blokuje surowy HTML, iframe, script, img oraz linki javascript: w opisach Markdown', () => {
    const xssJourney: Journey = structuredClone(introJourney);
    xssJourney.events = [
      {
        ...xssJourney.events[0],
        biblicalText: '',
        fullDesc:
          'Bezpieczny akapit.\n\n<script>window.__xss=1</script>\n<img src="x" onerror="alert(1)" />\n<iframe src="https://evil.example"></iframe>\n[Kliknij](javascript:alert(1))',
      },
    ];

    const { container } = render(
      <Sidebar
        events={xssJourney.events}
        activeEventId={xssJourney.events[0].id}
        onSelectEvent={vi.fn()}
        filterPeriod="all"
        setFilterPeriod={vi.fn()}
        showFullRoute={true}
        setShowFullRoute={vi.fn()}
        activeJourney={xssJourney}
        onChangeJourney={vi.fn()}
        isPlayingSpeech={false}
        speechSource={null}
        ttsAvailable={false}
        onToggleSectionSpeech={vi.fn()}
        onOpenTutorial={vi.fn()}
      />
    );

    expect(screen.getByText('Bezpieczny akapit.')).toBeInTheDocument();
    expect(container.querySelectorAll('script, iframe').length).toBe(0);
    // W treści Markdown usunięto img oraz a (disallowedElements + skipHtml)
    const markdownBody = container.querySelector('.markdown-body')!;
    expect(markdownBody.querySelectorAll('img, a, script, iframe').length).toBe(0);
    expect(markdownBody.innerHTML).not.toContain('javascript:');
    expect((window as unknown as { __xss?: unknown }).__xss).toBeUndefined();
  });

  it('wyświetla komunikat zgodności BT wyd. V z odniesieniem biblijnym, gdy biblicalText jest wyłączony', () => {
    render(
      <Sidebar
        events={introJourney.events}
        activeEventId={introJourney.events[0].id}
        onSelectEvent={vi.fn()}
        filterPeriod="all"
        setFilterPeriod={vi.fn()}
        showFullRoute={true}
        setShowFullRoute={vi.fn()}
        activeJourney={introJourney}
        onChangeJourney={vi.fn()}
        isPlayingSpeech={false}
        speechSource={null}
        ttsAvailable={false}
        onToggleSectionSpeech={vi.fn()}
        onOpenTutorial={vi.fn()}
      />
    );

    const notice = document.getElementById('sidebar-biblical-text-notice');
    expect(notice).toBeInTheDocument();
    expect(notice).toHaveTextContent('zgoda niepotwierdzona');
    expect(notice).toHaveTextContent(introJourney.events[0].bibleRef);
  });

  it('wszystkie linki z target="_blank" w oknie O programie posiadają bezpieczne rel="noopener noreferrer"', () => {
    const { container } = render(<AboutDialog onClose={vi.fn()} />);

    const tabIds = ['about', 'author', 'updates', 'terms', 'license', 'privacy'];
    for (const id of tabIds) {
      fireEvent.click(document.getElementById(`about-tab-${id}`)!);
      const externalLinks = container.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]');
      externalLinks.forEach((link) => {
        const rel = link.getAttribute('rel') || '';
        expect(rel).toContain('noopener');
        expect(rel).toContain('noreferrer');
      });
    }
  });
});
