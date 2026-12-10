import { useState, useRef } from 'react';
import { useModalAccessibility } from '../lib/useModalAccessibility';
import { 
  X, 
  BookOpen, 
  ShieldCheck, 
  RefreshCw, 
  Award, 
  Scale, 
  Heart,
  FileText,
  User,
  Mail,
  GraduationCap
} from 'lucide-react';

interface AboutDialogProps {
  onClose: () => void;
}

type TabType = 'about' | 'author' | 'updates' | 'terms' | 'license';

export default function AboutDialog({ onClose }: AboutDialogProps) {
  const [activeTab, setActiveTab] = useState<TabType>('about');
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalAccessibility(dialogRef, onClose);

  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'about', label: 'O programie', icon: BookOpen },
    { id: 'author', label: 'Autor i Kontakt', icon: User },
    { id: 'updates', label: 'Aktualizacje', icon: RefreshCw },
    { id: 'terms', label: 'Regulamin', icon: FileText },
    { id: 'license', label: 'Licencja', icon: ShieldCheck },
  ];

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-dialog-title"
        tabIndex={-1}
        className="relative w-full max-w-3xl h-[85vh] md:h-[70vh] flex flex-col bg-[#fcfbf7] border-2 border-[#e5e5d1] rounded-xl shadow-2xl overflow-hidden font-sans text-[#2a2a1e] focus:outline-none"
      >
        
        {/* Decorative corner borders */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-parchment-300 pointer-events-none rounded-tl-xl m-1.5 opacity-55"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-parchment-300 pointer-events-none rounded-tr-xl m-1.5 opacity-55"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-parchment-300 pointer-events-none rounded-bl-xl m-1.5 opacity-55"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-parchment-300 pointer-events-none rounded-br-xl m-1.5 opacity-55"></div>

        {/* Modal Header */}
        <header className="flex-none bg-parchment-900 text-white px-6 py-4 flex items-center justify-between border-b border-parchment-300/30">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-[#a64d32] rounded-lg text-white">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 id="about-dialog-title" className="font-serif text-lg font-bold uppercase tracking-wider">O Programie i Licencji</h2>
              <p className="text-xs font-mono tracking-widest text-[#dcdcd0] uppercase">Krainy Pisma Świętego v{__APP_VERSION__}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/75 hover:text-white transition-all cursor-pointer"
            id="about-close-btn"
            aria-label="Zamknij"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Modal Main Area (Sidebar Tabs on desktop/Select on mobile + Tab Content) */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Tab buttons (Left column on desktop, scrolling row on mobile) */}
          <nav className="flex-none bg-[#f4f2ea] border-b md:border-b-0 md:border-r border-[#e5e5d1] flex md:flex-col overflow-x-auto md:overflow-y-auto md:w-52 scrollbar-none" aria-label="Zakładki informacji o programie">
            <div className="flex md:flex-col p-2 md:p-3 space-x-1 md:space-x-0 md:space-y-1.5 w-full" role="tablist">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`about-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls="about-tab-content"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap cursor-pointer text-left w-full
                      ${isActive 
                        ? 'bg-parchment-900 border-parchment-900 text-[#fdfbf7] shadow-sm' 
                        : 'bg-transparent border-transparent hover:bg-parchment-200/55 hover:border-parchment-300 text-[#5a5a40]'
                      }`}
                  >
                    <Icon className={`w-4 h-4 flex-none ${isActive ? 'text-[#e8a890]' : 'text-[#6b6b52]'}`} aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Tab Content Panel */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-white" id="about-tab-content" role="tabpanel" aria-labelledby={`about-tab-${activeTab}`}>
            
            {/* TABS CONTROLLER CONTAINER */}
            
            {/* TAB 1: About */}
            {activeTab === 'about' && (
              <div className="space-y-4 animate-fade-in">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-[#a64d32]/10 text-[#a64d32] border border-[#a64d32]/25">
                  <BookOpen className="w-3.5 h-3.5" />
                  Wprowadzenie Naukowe
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2a2a1e]">Interaktywny Przewodnik Geograficzny</h3>
                <p className="text-sm leading-relaxed text-[#4a4a35] font-serif">
                  Wizualny program <strong>„Krainy Pisma Świętego”</strong> to nowoczesne dzieło multimedialne, stworzone w celu wiernego odwzorowania historycznego, topograficznego i teologicznego wymiaru tekstów biblijnych. Odniesienia oraz pełne teksty biblijne przy stacjach oparte są na <strong>Biblii Tysiąclecia (wyd. V)</strong>. Uwaga: oficjalny tekst liturgiczny podaje Lekcjonarz mszalny i może się nieznacznie różnić od tekstu Biblii Tysiąclecia.
                </p>
                <p className="text-sm leading-relaxed text-[#4a4a35]">
                  Aplikacja łączy zaawansowaną technologię kartograficzną z głęboką analizą egzegetyczną. Trasy takie jak wędrówka Abrahama z Haranu do Kanaanu, 40-letnia wędrówka Mojżesza przez Synaj oraz cudowne wydarzenia z Ewangelii są tu usystematyzowane chronologicznie i osadzone na rzeczywistych współrzędnych geograficznych.
                </p>
                
                <div className="p-4 bg-[#f4f2ea]/60 rounded-lg border border-[#e5e5d1] space-y-3">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#2a2a1e] flex items-center gap-1.5 border-b border-[#e5e5d1] pb-1.5">
                    <Heart className="w-3.5 h-3.5 text-[#a64d32]" aria-hidden="true" /> Wykorzystane Źródła i Technologie
                  </h4>
                  <ul className="text-xs text-[#5a5a40] space-y-2 leading-relaxed">
                    <li>
                      📖 <strong>Teksty Pisma Świętego:</strong> Odniesienia oraz pełne fragmenty biblijne oparte są na <span className="text-[#a64d32] font-semibold">Biblii Tysiąclecia (wyd. V)</span>. Uwaga: oficjalny tekst liturgiczny podaje Lekcjonarz mszalny i może się nieznacznie różnić od tekstu Biblii Tysiąclecia.
                    </li>
                    <li>
                      🛡 <strong>Informacje Teologiczno-Historyczne:</strong> Opracowane z użyciem narzędzi AI (m.in. <a href="https://www.magisterium.com/pl" target="_blank" rel="noopener noreferrer" className="text-[#a64d32] font-semibold underline hover:text-[#2a2a1e] transition-colors">Magisterium AI</a>); wymagają weryfikacji redakcyjnej.
                    </li>
                    <li>
                      💻 <strong>Projekt i Rozwój Oprogramowania:</strong> Pełny projekt techniczny, algorytmy ruchu, interaktywne osie czasu oraz całość działania aplikacji powstały za pomocą platformy <span className="text-[#a64d32] font-semibold">Google AI Studio</span>.
                    </li>
                  </ul>
                </div>

                <blockquote className="p-3 bg-[#fcfbf7] border-l-4 border-[#a64d32] rounded-r-lg text-xs italic font-serif text-[#5a5a40]">
                  „Kto ma uszy do słuchania, niechaj słucha!” (Mk 4, 9)
                </blockquote>
              </div>
            )}

            {/* TAB 2: Author & Contact */}
            {activeTab === 'author' && (
              <div className="space-y-5 animate-fade-in">
                <div className="flex items-center gap-4 pb-4 border-b border-[#e5e5d1]">
                  <div
                    className="w-12 h-12 rounded-lg bg-parchment-900 text-[#fdfbf7] flex items-center justify-center font-serif text-base font-bold tracking-wider flex-none shadow-sm"
                    aria-hidden="true"
                  >
                    KJ
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#2a2a1e]">
                      mgr Krzysztof Jureczek
                    </h3>
                    <p className="text-xs font-medium text-[#5a5a40] mt-0.5">
                      Autor projektu · Teolog i katecheta
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#f4f2ea]/60 rounded-lg border border-[#e5e5d1] space-y-2.5">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#2a2a1e] flex items-center gap-1.5 border-b border-[#e5e5d1] pb-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-[#a64d32]" aria-hidden="true" />
                    Wykształcenie i doświadczenie pedagogiczne
                  </h4>
                  <p className="text-sm leading-relaxed text-[#4a4a35] font-serif">
                    W <strong>2009 roku</strong> ukończył studia magisterskie na kierunku <strong>Teologia katechetyczno-pastoralna</strong> na <strong>Uniwersytecie Opolskim</strong>.
                  </p>
                  <p className="text-sm leading-relaxed text-[#4a4a35]">
                    Od tamtego czasu nieprzerwanie realizuje swoją misję dydaktyczną i wychowawczą jako nauczyciel na wszystkich poziomach edukacji: w <strong>przedszkolach</strong>, <strong>szkołach podstawowych</strong>, <strong>gimnazjach</strong>, <strong>liceach</strong> oraz <strong>technikach</strong>.
                  </p>
                  <p className="text-xs leading-relaxed text-[#5a5a40]">
                    Aplikacja „Krainy Pisma Świętego” została pomyślana jako narzędzie wspierające katechezę, lekcje religii i indywidualną lekturę Pisma Świętego w kontekście geografii i historii zbawienia.
                  </p>
                </div>

                <div className="p-4 bg-[#fcfbf7] rounded-lg border border-[#e5e5d1] space-y-2.5">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#2a2a1e] flex items-center gap-1.5 border-b border-[#e5e5d1] pb-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#a64d32]" aria-hidden="true" />
                    Kontakt z autorem
                  </h4>
                  <p className="text-xs leading-relaxed text-[#5a5a40]">
                    W sprawach uwag merytorycznych, propozycji rozwoju programu lub pytań dotyczących projektu można skontaktować się bezpośrednio drogą elektroniczną:
                  </p>
                  <div className="pt-0.5">
                    <a
                      href="mailto:kjureczek@proton.me"
                      aria-label="Wyślij wiadomość e-mail do autora: kjureczek@proton.me"
                      className="inline-flex items-center gap-2 text-sm font-mono font-semibold text-[#a64d32] hover:text-[#2a2a1e] underline underline-offset-4 transition-colors"
                    >
                      <Mail className="w-4 h-4 flex-none" aria-hidden="true" />
                      <span>kjureczek@proton.me</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Updates */}
            {activeTab === 'updates' && (
              <div className="space-y-4 animate-fade-in">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-[#6b6b52]/10 text-[#6b6b52] border border-[#6b6b52]/25">
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  Historia Wersji i Rozwoju
                </div>
                <div className="space-y-4 mt-2">
                  {/* Wersja 1.26.0 */}
                  <div className="relative pl-5 border-l-2 border-[#a64d32] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#a64d32]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#a64d32]">Wersja {__APP_VERSION__} (Aktualna)</span>
                      <span className="text-xs bg-parchment-200 px-1.5 py-0.5 rounded text-[#5a5a40] font-mono">Bieżąca</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Stabilizacja Mapy, Walidacja Danych, Quiz i Dostępność</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Stabilizacja mapy i sygnalizacja błędów kafli:</strong> Oparto cykl życia mapy Leaflet wyłącznie na publicznym API, dodano baner ostrzegawczy przy problemach z pobieraniem kafelków (z przyciskiem <em>Ponów</em> i powrotem na warstwę <em>Karta</em>) oraz doprecyzowano zasady offline PWA dla OpenStreetMap i Esri.<br/>
                      • <strong>Walidator danych tras i obsługa błędów:</strong> Wprowadzono sprawdzanie spójności wszystkich 23 tras biblijnych (ID, współrzędne, okresy, chronologia) oraz poprawiono utrzymanie komunikatu błędu przy nieudanym wczytaniu trasy.<br/>
                      • <strong>Quiz, dostępność i testy integracyjne:</strong> Przeniesiono tasowanie odpowiedzi miniquizu z <code className="font-mono">useMemo</code> do jawnego stanu, naprawiono utrzymanie fokusu w oknach dialogowych, wzmocniono atrybuty ARIA i kontrast WCAG AA oraz rozszerzono pakiet testów automatycznych (54 testy).
                    </p>
                  </div>

                  {/* Wersja 1.25.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.25.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Informacje o Autorze, Kontakt i Prawa Autorskie</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Nowa zakładka „Autor i Kontakt”:</strong> W oknie <em>O programie</em> dodano dedykowaną zakładkę z biogramem autora projektu (mgr Krzysztof Jureczek – Teologia katechetyczno-pastoralna na Uniwersytecie Opolskim, nauczanie na wszystkich szczeblach edukacji od 2009 roku).<br/>
                      • <strong>Bezpośredni kontakt e-mail:</strong> Udostępniono klikalny adres kontaktowy autora (<code className="font-mono text-[#a64d32]">kjureczek@proton.me</code>) otwierający domyślny program pocztowy.<br/>
                      • <strong>Aktualizacja zapisu praw autorskich:</strong> Uzupełniono notę o prawach autorskich w zakładce <em>Licencja</em> o imię i nazwisko autora.
                    </p>
                  </div>

                  {/* Wersja 1.24.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.24.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Dostojny Lektor, Wybór Głosu i Tryb Kontemplacji</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Spokojne tempo i naturalne przerwy oddechowe:</strong> Nadano lektorowi stałe, spokojniejsze tempo czytania z wyważonymi pauzami po tytułach, zdaniach, akapitach i przed Słowem Bożym; numery wersetów nie są odczytywane na głos, a skróty (<em>św.</em>, <em>p.n.e.</em>, <em>ok.</em>, <em>m.in.</em>) rozwijane są do pełnych polskich słów.<br/>
                      • <strong>Pełne czytanie stacji i zatrzymanie na kontemplację:</strong> W trybie automatycznego zwiedzania z lektorem program odczytuje kolejno opis stacji oraz cały fragment Biblii Tysiąclecia (wyd. V), po czym zatrzymuje się w ciszy aż do kliknięcia <strong>Dalej</strong>.<br/>
                      • <strong>Wybór polskiego głosu i odsłuch próbki:</strong> W ustawieniach odtwarzania na dolnym pasku dodano listę polskich głosów systemowych (zapamiętywaną między sesjami) z przyciskiem <em>Próbka</em> oraz zaktualizowano przewodnik po aplikacji.
                    </p>
                  </div>

                  {/* Wersja 1.23.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.23.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Pełny Tekst Biblii Tysiąclecia (wyd. V) i Zgodność Cytatów</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Pełny tekst biblijny przy każdej stacji:</strong> Dodano sekcję <em>Tekst biblijny (BT wyd. V)</em> dla wszystkich 216 stacji we wszystkich 23 trasach, z numeracją wersetów, opcją rozwijania i zwijania oraz niezależnym przyciskiem lektora (<em>Czytaj / Zatrzymaj</em>).<br/>
                      • <strong>Pełna zgodność cytatów z Biblią Tysiąclecia (wyd. V):</strong> Zweryfikowano i uzgodniono dosłowne brzmienie wszystkich cytatów biblijnych w opisach stacji oraz pytań i wyjaśnień w miniquizach bezpośrednio z tekstem V wydania Biblii Tysiąclecia.<br/>
                      • <strong>Optymalizacja, PWA i samouczek:</strong> Wydzielono trasy do dynamicznie ładowanych modułów, zaktualizowano przewodnik po aplikacji oraz dopracowano obsługę lektora i publikacji statycznej (PWA / GitHub Pages).
                    </p>
                  </div>

                  {/* Wersja 1.22.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.22.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Historia Królów Izraela i Judy (Stary Testament)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Nowy szlak historyczny i geograficzny:</strong> Dodano 8 ważnych merytorycznie i chronologicznie stacji na mapie (Jerozolima, Betel, Dan, Samaria) przedstawiających epokę Zjednoczonej Monarchii (Dawid i Salomon), Schizmę polityczno-religijną (Jeroboam I i Roboam), rządy Omriego/Achaba, złote czasy Jeroboama II oraz tragiczne upadki i zburzenie Samarii (Ozeasz) i Jerozolimy (Sedecjasz).<br/>
                      • <strong>Płynna integracja kartograficzna:</strong> Kompleksowe odnośniki biblijne (Księgi Samuela, Królewskie, Kronik) oraz merytoryczne omówienie wierności Przymierzu i wpływu wielkich imperiów (Asyria, Babilon).<br/>
                      • <strong>Interaktywny Quiz Edukacyjny:</strong> Dodano nowy zestaw sprawdzający składający się z 5 pytań z automatycznym, uczciwym tasowaniem opcji na temat królów, schizm i reform.
                    </p>
                  </div>

                  {/* Wersja 1.21.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.21.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Księga Rodzaju: Historia Józefa Egipskiego (Stary Testament)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Nowy interaktywny szlak Józefa Egipskiego:</strong> Dodano 8 rozbudowanych, ustrukturyzowanych i chronologicznych stacji geograficznych od Hebronu i Dotain, przez niewolę pałacową, więzienie, wywyższenie na dworze faraona koło Heliopolis, po ziemię Goszen i finalne złożenie ciała w jaskini Makpela.<br/>
                      • <strong>Konteksty naukowe i archeologiczne:</strong> Przeprowadzono merytoryczne opracowanie tekstów opisujących Opatrzność Bożą, starożytne karawany handlowe, osadnictwo semickie w Delcie Nilu oraz cytatów z Biblii Tysiąclecia.<br/>
                      • <strong>Edukacyjny Miniquiz:</strong> Opracowano zestaw 5 interaktywnych pytań i odpowiedzi powiązanych ze szlakiem Józefa, wspierany przez w pełni losowe i rzetelne tasowanie odpowiedzi.
                    </p>
                  </div>

                  {/* Wersja 1.20.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.20.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Wprowadzenie do Atlasu & Dynamiczne Tasowanie Quizów</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Wprowadzenie do Atlasu na Start:</strong> Dodano nową, stałą trasę wprowadzającą, uruchamianą domyślnie przy starcie aplikacji. Pozwala ona nowym użytkownikom natychmiast zapoznać się z obsługą mapy i zasobami atlasu za pomocą przewodnika po Jerozolimie, Mezopotamii, Synaju i Galilei.<br/>
                      • <strong>Dynamiczne Shuffling Pytań i Odpowiedzi w Quizach:</strong> Wyeliminowano błąd polegający na tym, że prawidłowe odpowiedzi były często statycznie przypisane do opcji A (index 0). Dodano niezawodny algorytm tasowania Fishera-Yatesa, który miesza warianty odpowiedzi przy każdym uruchomieniu i śledzi poprawny indeks, oferując pełne edukacyjne wyzwanie.<br/>
                      • <strong>Poprawki Nawigacji:</strong> Udoskonalono przełączanie tras i aktualizacje punktów na mapie w trakcie zmiany aktywnego okresu.
                    </p>
                  </div>

                  {/* Wersja 1.19.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.19.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Księga Daniela: Wierność i Wizje Apokaliptyczne (Stary Testament)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Nowa interaktywna podróż prorocza:</strong> Dodano kompletny szlak Księgi Daniela obejmujący 8 rozbudowanych stacji historyczno-geograficznych rozciągających się od Jerozolimy i Babilonu po Susę (dzisiejsze Shush w Iranie) i rzekę Tygrys.<br/>
                      • <strong>Kompletne opisy historyczno-teologiczne:</strong> Opracowano precyzyjny kontekst badawczy wokół niewoli babilońskiej, snu o posągu, cudownego ocalenia w piecu ognistym, tajemniczego napisu na uczcie Baltazara, ocalenia z lwiej jamy oraz wizji apokaliptycznych.<br/>
                      • <strong>Interaktywny Quiz Wiedzy:</strong> Stworzono zestaw pytań i odpowiedzi sprawdzający i popularyzujący wiedzę o Księdze Daniela z odnośnikami do Biblii Tysiąclecia oraz precyzyjnymi wyjaśnieniami merytorycznymi.<br/>
                      • <strong>Dźwiękowy odtwarzacz Play/Pause:</strong> Zmieniono wygląd i funkcjonalność ikonki głośnika lektora w wersji mobilnej na intuicyjny i uniwersalny przycisk odtwarzania/zatrzymania, zapobiegając pomyłkom interpretacyjnym.
                    </p>
                  </div>

                  {/* Wersja 1.18.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.18.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Księga Rodzaju: Historia Noego, Potopu i Przymierza (Stary Testament)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Przedstawienie geografii potopu:</strong> Dodano nową, interaktywną mapę osadzoną w historyczno-teologicznym kontekście Księgi Rodzaju (Rdz 6-9), łącząc początki w Mezopotamii z osadzeniem arki na Górach Ararat.<br/>
                      • <strong>Faza zalania i geologia (hebr. *erets*):</strong> Oznaczono topograficzne ramy Bliskiego Wschodu, z teologicznym ujęciem pojęcia całego globu vs. zamieszkanego regionu oraz naukowym odniesieniem do lokalnych powodzie u przeciwników globalnego potopu.<br/>
                      • <strong>Symbolika teologiczna i przypisy:</strong> Umieszczono głębokie odniesienia do Ojców Kościoła (Hieronim, Augustyn) prefigurujące arkę jako Kościół, a gołębice i tęczę jako pojednanie, z precyzyjnymi przypisami i odnośnikami do narzędzi AI (m.in. <em>Magisterium AI</em>).<br/>
                      • <strong>Kompletny quiz wiedzy:</strong> Opracowano interaktywny zestaw pytań i odpowiedzi sprawdzający wiadomości o arce, jej wymiarach metrycznych i przebiegu ocalenia.
                    </p>
                  </div>

                  {/* Wersja 1.17.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.17.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Księga Izajasza: Proroctwo i Wygnanie (Stary Testament)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Trzy Warstwy Dziejów Zbawienia:</strong> Odtworzono merytoryczno-kartograficzną ścieżkę Księgi Izajasza, rozgraniczając warianty Proto-, Deutero- oraz Trito-Izajasza współgrające z precyzyjną chronologią i topografią Bliskiego Wschodu.<br/>
                      • <strong>Wymiar Geopolityczno-Militarny (Proto-Izajasz):</strong> Oznaczono oblężoną przez Asyryjczyków Jerozolimę (Szeroki Mur Ezechiasza) oraz lokalne wyżyny i wzgórza Judy, będące przedmiotem surowych upomnień moralnych proroka.<br/>
                      • <strong>Wygnanie i Powrót (Deutero- i Trito-Izajasz):</strong> Wdrożono szerokie ujęcie geograficzne łączące Babilon, szlak bagnisto-pustynny („Droga Pana” na Pustyni Syryjskiej) oraz dalekie porty Śródziemnomorza (wyspy), wieńcząc trasę post-wygnaniową Drugą Świątynią na Syjonie jako domem modlitwy wszystkich narodów i rolniczym rozkwitem Saronu i Akor.
                    </p>
                  </div>

                  {/* Wersja 1.16.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.16.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Księga Królewska: Prorok Eliasz (Stary Testament)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Wędrówki Proroka Ognia:</strong> Stworzono nowy, wielkoobszarowy szlak kartograficzny opisujący dramatyczne życie Eliasza – od wyżyn górzystego Gileadu, przez Fenicję (Sareptę) i tętniącą życiem stolicę Samarii, po krańce Półwyspu Synaj (Horeb) i widowiskowy finał nad rzeką Jordan.<br/>
                      • <strong>Wymiar Geograficzno-Archeologiczny:</strong> Ukazano obronny charakter Samarii (stolicy Achaba), oazowy charakter Beer-Szeby (bramy pustyni Negew), oraz historyczne pasmo Karmelu z ołtarzem <em>El-Muhraqa</em>, gdzie ogień strawił zroszoną ofiarę.<br/>
                      • <strong>Symbole Teologiczne:</strong> Dodano unikalne oznaczenia zaopatrzenia (dzban wdowy w Sarepcie, potok Kerit i posiłek u kruków) oraz nowej formuły intymnego objawienia się Boga w cichym „szmerze łagodnego powiewu” chroniącym w grocie Horebu.
                    </p>
                  </div>

                  {/* Wersja 1.15.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.15.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Księga Samuela: Prorok i Sędzia</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Geneza Monarchii Hebrajskiej:</strong> Zaimplementowano szlak kartograficzno-narracyjny opisujący życie i działalność proroka Samuela, od dzieciństwa w Szilo po potajemne namaszczenie króla Dawida w Betlejem.<br/>
                      • <strong>Geopolityka i Archeologia:</strong> Przedstawiono strategiczne lokalizacje m.in. Szilo (potwierdzona archeologicznie zagłada z rąk Filistynów), Ramę (ojczyznę i ośrodek władzy Samuela) oraz Mispę (punkt zgromadzeń pokutnych i ufortyfikowanej strażnicy granicznej).<br/>
                      • <strong>Sądownictwo Objazdowe i Teologia:</strong> Odtworzono cykl rocznych podróży sędziowskich proroka przez Betel, Gilgal i Mispę oraz umieszczono wymowne symbole m.in. Kamień Ebenezer („Kamień Pomocy”) czy naczynie z olejem do namaszczenia.
                    </p>
                  </div>

                  {/* Wersja 1.14.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.14.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Księga Rut: Opowieść o Wierności i Odkupieniu</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Ruch od Wykluczenia ku Rodowodowi Królewskiemu:</strong> Odtworzono kompletną, chronologiczno-geograficzną ścieżkę Rut i Noemi od ucieczki przed głodem do kraju Moabu po odzyskanie statusu społecznego i ugruntowanie mesjańskiego rodowodu w Betlejem.<br/>
                      • <strong>Precyzyjna Topografia:</strong> Dodano zróżnicowane geologicznie stacje, w tym głęboki kanion doliny rzeki Arnon (Wadi al-Mujib), brody rzeki Jordan przy Jerychu oraz wzgórze w Gibeonie pełniące funkcję bezpiecznego korytarza transportowego omijającego Jerozolimę.
                    </p>
                  </div>

                  {/* Wersja 1.13.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.13.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Przewodnik po Aplikacji (Interaktywny Samouczek)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Wprowadzenie dla Użytkowników:</strong> Wdrożono piękny, wieloetapowy, interaktywny przewodnik krok-po-kroku (samouczek) ułatwiający zapoznanie się z bogactwem funkcji atlasu.<br/>
                      • <strong>Kluczowe Kroki:</strong> Samouczek objaśnia wybór szlaków i epok, nawigowanie na mapie, odniesienia do V wydania Biblii Tysiąclecia, korzystanie z polskiego Syntezatora Mowy (Lektora) oraz sprawdzanie wiedzy w quizach.<br/>
                      • <strong>Przyjazne Opcje:</strong> Użytkownik ma pełną swobodę przewijania, przechodzenia wstecz oraz wygodnego pominięcia całego przewodnika jednym kliknięciem.
                    </p>
                  </div>

                  {/* Wersja 1.12.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.12.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Śladami św. Piotra Apostoła (Nowy Testament)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Bieg Ewangelii i Tradycji:</strong> Odtworzono szczegółową, chronologiczną trasę Szymona Piotra od galilejskiego rzemiosła po rzymskie męczeństwo.<br/>
                      • <strong>Etap Galilejski i Judejski:</strong> Przedstawiono powołanie w Kafarnaum, wyznanie prymatu pod Cezareą Filipową, odnowienie misji w Tabha, przewodnictwo w Jerozolimie, doniosłe wizje w Joppie oraz chrzest Korneliusza w Cezarei Maritima.<br/>
                      • <strong>Wymiar Europejski i Misyjny:</strong> Ukazano posługę na stolicy w Antiochii Syryjskiej oraz męczeńską śmierć w Rzymie (Wzgórze Watykańskie), wraz z aspektami archeologicznymi (dom w Kafarnaum, nekropolia pod Bazyliką św. Piotra).
                    </p>
                  </div>

                  {/* Wersja 1.11.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.11.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Śladami Apostołów i Wczesnych Misjonarzy</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Wyprawa Dwunastu:</strong> Dodano wielki historyczny szlak przedstawiający podróże misyjne pozostałych apostołów i ewangelistów (poza św. Pawłem) zgodnie z tradycją i pismami Ojców Kościoła.<br/>
                      • <strong>Misyjne Kierunki:</strong> Odtworzono m.in. podróż św. Tomasza do portu Muziris w Indiach, misję i kaukaskie męczeństwo św. Bartłomieja w Armenii, obecność św. Jakuba Większego w rzymskiej prowincji Hispania, szlak św. Szymona Zeloty aż po Brytanię oraz obecność św. Marka w egipskiej Aleksandrii.<br/>
                      • <strong>Bazy Misyjne:</strong> Oznaczono i opisano tętniące życiem starożytne ośrodki archeologiczno-historyczne, takie jak Efez, Antiochia i Salerno.
                    </p>
                  </div>

                  {/* Wersja 1.10.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.10.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Wojny i Podboje Izraela w Starym Testamencie</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Wielka Chronologia Konfliktów:</strong> Wprowadzono szczegółowy, interaktywny szlak prezentujący podbój Kanaanu pod wodzą Jozuego (zdobycie Jerycha, zasadzka pod Ai, sojusz z Gibeonem, kampania południowa i spalenie Hazor).<br/>
                      • <strong>Wzlot i Upadek Królestwa:</strong> Zobrazowano szczyt potęgi militarnej pod wodzą Dawida i Salomona, podział królestwa oraz najazd asyryjski (722 r. p.n.e.) i babilońską katastrofę Jerozolimy (586 r. p.n.e.).<br/>
                      • <strong>Zagraniczna Hegemonia:</strong> Przedstawiono powrót z niewoli babilońskiej pod egidą perską, kampanię Aleksandra Macedońskiego, zwycięskie powstanie Machabeuszy oraz ostateczne rzymskie zwierzchnictwo Pompejusza (63 r. p.n.e.).
                    </p>
                  </div>

                  {/* Wersja 1.9.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.9.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Ucieleśnienie Wiary, Cuda i Droga Świętej Rodziny</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Droga Świętej Rodziny:</strong> Kompleksowa mapa podróży posłuszeństwa – od zwiastowania w cichym Nazarecie, przez spis ludności i narodziny w Betlejem, 400-milową ucieczkę przez pustynię do Egiptu, powrót, zgubienie 12-letniego Jezusa, aż po duchowe uwieńczenie na Golgocie i narodziny Kościoła w Wieczerniku.<br/>
                      • <strong>Cuda i Znaki Nowego Testamentu:</strong> Nowy trójwymiarowy szlak cudów (przemiana wody w wino w Kanie, uzdrowienie paralityka w domu św. Piotra, Bethesda o pięciu portykach, wskrzeszenie w Nain, rozmnożenie chleba w Tabgha, wiara setnika), zinterpretowany i zlokalizowany na kanwie historycznej i archeologicznej.<br/>
                      • <strong>Kluczowe Drogi Nowego Testamentu:</strong> Trasa łącząca przełomowe ziemskie i apostolskie drogi oraz nawrócenie św. Pawła, jako świadectwo utrwalonej w rzeczywistym miejscu i czasie historii zbawienia.
                    </p>
                  </div>

                  {/* Wersja 1.8.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.8.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Asystent Dźwiękowy, Miniquiz Biblijny i Statystyki Geograficzne</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Lektor Pisma Świętego (TTS):</strong> Zaimplementowano syntezator mowy zoptymalizowany dla języka polskiego, umożliwiający odsłuchiwanie cytatów i komentarzy przy każdej stacji biblijnej.<br/>
                      • <strong>Interaktywne Miniquizy Wiedzy:</strong> Dodano zintegrowany, dopasowany do każdej z wybranych podróży zestaw pytań testowych wraz z komentarzami dydaktycznymi i archeologicznymi wyjaśniającymi poprawne odpowiedzi.<br/>
                      • <strong>Dynamiczny Panel Analiz Geograficznych:</strong> Uruchomiono precyzyjny algorytm obliczający rzeczywistą długość tras (w kilometrach) przy użyciu odległości ortodromicznej (wzór Haversine), uzupełniony o wykaz państw współczesnych, na których leżą obecnie starożytne terytoria.
                    </p>
                  </div>

                  {/* Wersja 1.7.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.7.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Dzieje Patriarchów (Droga Abrahama, Izaaka i Jakuba)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • Rozszerzono historyczną „Wędrówkę Abrahama” do wielkiej sagi <strong>Drogi Patriarchów</strong>, dodając kompletne geografie i opisy biblijno-archeologiczne dla Izaaka i Jakuba.<br/>
                      • <strong>Dzieje Izaaka:</strong> Zmapowano jego pobyt w Negebie, romantyczne spotkanie Rebeki przy źródle Beer-lahai-roi, spory o wodę i odtwarzanie studni w dolinie Geraru (Esek, Sitna, Rechobot), przymierze w Beer-szebie oraz pochówek w jaskini Makpela w Hebronie.<br/>
                      • <strong>Wędrówki Jakuba:</strong> Przedstawiono dramatyczną samotną ucieczkę z Beer-szeby, niebiański sen o drabinie w Betel, 20 lat wiernej pracy w Haranie i narodziny plemion Izraela, nocne zmagania nad potokiem Jabbok (Penuel) i przyjęcie imienia Izrael, aż po zakup pola i wykopanie studni w Sychem (dzisiejszy Nablus).
                    </p>
                  </div>

                  {/* Wersja 1.6.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.6.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Udoskonalenie Podróży św. Pawła (Efez, Ateny i inne)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • Przeprowadzono gruntowną rewizję naukową i zaktualizowano kontekst biblijno-historyczny dla wszystkich trzech podróży misyjnych św. Pawła.<br/>
                      • Rozwinięto opisy stacji merytorycznych o rzetelne badania historyczne z I wieku n.e. (m.in. kontekst społeczny rzymskiej prowincji Antiochii, kolonię wojskową Listrę oraz Filippi, Areopag w Atenach, precyzyjne datowanie Koryntu na lata 51–52 n.e. z Gallionem, znaczenie kultu i magii w Efezie oraz dramatyczne aresztowanie Pawła w Jerozolimie za Trofima).
                    </p>
                  </div>

                  {/* Wersja 1.5.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.5.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Tablica Narodów (Księga Rodzaju 10)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • Dodano nową, interaktywną ścieżkę Starego Testamentu: <strong>Tablica Narodów (Genesis 10)</strong> (27 punktów geograficzno-etnograficznych).<br/>
                      • Przedstawiono pochodzenie ludzkości od trzech synów Noego: Jafeta, Chama i Sema wraz ze streszczeniami i odniesieniami do V wydania Biblii Tysiąclecia oraz lokalizacją.<br/>
                      • Zmapowano osadnictwo w basenie Morza Śródziemnego, Europie, Azji Mniejszej, Bliskim Wschodzie oraz Afryce Północnej.<br/>
                      • Dodano specjalny punkt podsumowujący precyzyjne <strong>granice Kanaanu</strong> zgodnie z Rdz 10, 19.
                    </p>
                  </div>

                  {/* Wersja 1.4.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.4.0</span>
                    </div>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Podział Ziemi Obiecanej (Księga Jozuego)</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • Dodano interaktywną ścieżkę: <strong>Podział Ziemi Obiecanej</strong> (13 rozbudowanych stacji) z precyzyjną kartografią.<br/>
                      • Wprowadzono szczegółowe opisy dziedzictw pokoleń (Zajordanie, pierwsze losowanie Judy i przywilej Hebronu dla Kaleba, ziemie Efraima, Manassesa, Szilo oraz podziały pozostałych siedmiu pokoleń).<br/>
                      • Dodano punkty kartograficzne dla <strong>Miast Ucieczki</strong> oraz miast lewickich i Timnat-Serach.<br/>
                      • Skorygowano oficjalny odnośnik do serwisu teologiczno-historycznego <strong className="text-[#a64d32]">Magisterium AI</strong> na właściwy adres regionalny: <a href="https://www.magisterium.com/pl" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-[#a64d32]">www.magisterium.com/pl</a>.<br/>
                      • Przeprowadzono refaktoryzację nazewnictwa programu i zastąpiono stary ekran wprowadzenia spójnym oknem informacyjnym programu.
                    </p>
                  </div>

                  {/* Wersja 1.3.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.3.0</span>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Rozszerzenie o Stary Testament</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • Dodano kompletną mapę i chronologiczną podróż <strong>patriarchy Abrahama</strong> (11 stacji) od Haranu do Makpeli.<br/>
                      • Dodano wielką mapę <strong>Wyjścia z Egiptu i Synaju (Exodus)</strong> opisującą 11 kluczowych punktów drogi Mojżesza.<br/>
                      • Udoskonalono algorytm „Autoodtwarzania” na osi czasu oraz wprowadzono inteligentny responsywny podział krain.
                    </p>
                  </div>

                  {/* Wersja 1.1.0 */}
                  <div className="relative pl-5 border-l-2 border-[#6b6b52] space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6b6b52]"></span>
                    <span className="text-xs font-bold text-[#6b6b52]">Wersja 1.1.0</span>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Podróże św. Pawła</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      Zaimplementowano trzy niezależne, szczegółowe mapy podróży misyjnych św. Pawła wraz z opisami teologiczno-historycznymi (I, II, III podróż misyjna).
                    </p>
                  </div>

                  {/* Wersja 1.0.0 */}
                  <div className="relative pl-5 border-l-2 border-parchment-300 space-y-1">
                    <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-parchment-300"></span>
                    <span className="text-xs font-bold text-parchment-400">Wersja 1.0.0</span>
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Inicjalna Publikacja</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      Uruchomienie interaktywnego systemu „Śladami Ewangelii” (Ziemia Święta, Judea, Samaria, Perea, Galilea).
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Terms */}
            {activeTab === 'terms' && (
              <div className="space-y-4 animate-fade-in">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-[#2a2a1e]/10 text-[#2a2a1e] border border-[#2a2a1e]/25">
                  <FileText className="w-3.5 h-3.5" />
                  Regulamin Korzystania
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2a2a1e]">Zasady i Warunki Użytkowania</h3>
                
                <div className="text-xs leading-relaxed text-[#5a5a40] space-y-2.5 pr-1 font-sans">
                  <p><strong>§1. Postanowienia Ogólne</strong></p>
                  <p className="pl-3">
                    Niniejszy regulamin określa zasady korzystania z interaktywnej platformy „Krainy Pisma Świętego”. Korzystanie z platformy oznacza pełną akceptację poniższych zapisów obyczajowych i prawnych.
                  </p>
                  
                  <p><strong>§2. Charakter i Cele Programu</strong></p>
                  <p className="pl-3">
                    Program ma charakter wyłącznie dydaktyczny, naukowy oraz ewangelizacyjny. Prezentuje treści o charakterze religijnym i historycznym. Użytkownik zobowiązuje się do korzystania z platformy w sposób pełen szacunku dla sakralnego charakteru ilustrowanych zdarzeń oraz Słowa Bożego.
                  </p>

                  <p><strong>§3. Dostępność i Opłaty</strong></p>
                  <p className="pl-3">
                    Korzystanie z podstawowych funkcji programu jest całkowicie bezpłatne i nie wymaga rejestracji, zarówno podczas studiowania indywidualnego, jak i w zorganizowanych grupach wyznaniowych bądź szkolnych.
                  </p>

                  <p><strong>§4. Odpowiedzialność</strong></p>
                  <p className="pl-3">
                    Dołożono wszelkich starań, aby prezentowane dane geograficzne, historyczne oraz wersety biblijne były precyzyjne i zgodne z V wydaniem Biblii Tysiąclecia. Nie ponosi się jednak odpowiedzialności za ewentualne rozbieżności interpretacyjne ani kartograficzne.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 5: License */}
            {activeTab === 'license' && (
              <div className="space-y-4 animate-fade-in">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-[#a64d32]/10 text-[#a64d32] border border-[#a64d32]/25">
                  <Scale className="w-3.5 h-3.5" />
                  Warunki Licencyjne i Autorskie
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2a2a1e] text-red-950">Licencja Użytkowania Edukacyjnego</h3>
                
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200 space-y-3">
                  <h4 className="text-xs uppercase font-bold text-[#a64d32] tracking-wider">
                    Darmowy Użytek Edukacyjny i Osobisty
                  </h4>
                  <p className="text-xs text-amber-950 font-serif leading-relaxed">
                    Niniejszy program udostępnia się <strong>całkowicie bezpłatnie</strong> do użytku dydaktycznego w szkolnych placówkach oświatowych (lekcje religii, historii, katecheza), podczas zorganizowanych zajęć parafialnych, w seminariach duchownych oraz na potrzeby <strong>indywidualnego i domowego studiowania</strong> Pisma Świętego.
                  </p>
                </div>

                <div className="p-4 bg-red-50/70 border border-red-200 rounded-lg space-y-2.5">
                  <h4 className="text-xs uppercase font-bold text-red-800 tracking-wider">
                    Surowy Zakaz Kopiowania i Modyfikacji
                  </h4>
                  <p className="text-xs text-red-900 leading-relaxed">
                    <strong>Wszelkie prawa autorskie do tego oprogramowania są zastrzeżone.</strong> Zabrania się kopiowania, powielania, dystrybuowania kodu źródłowego, elementów interfejsu graficznego, unikalnych zestawień współrzędnych i opisów bez uprzedniej <strong>pisemnej zgody</strong>. 
                  </p>
                  <p className="text-xs text-red-900 leading-relaxed font-semibold">
                    Zabrania się dekompilowania, tworzenia dzieł zależnych oraz modyfikowania struktury programu bez pisemnego uprawnienia.
                  </p>
                </div>

                <p className="text-xs text-[#6b6b52] font-sans text-center pt-2">
                  Copyright © 2026 mgr Krzysztof Jureczek · Krainy Pisma Świętego. Wszystkie prawa zastrzeżone.
                </p>
              </div>
            )}

            {/* END OF TABS CONTROLLER CONTAINER */}

          </div>

        </div>

        {/* Modal Footer */}
        <footer className="flex-none bg-[#f4f2ea] px-6 py-3.5 border-t border-[#e5e5d1] flex items-center justify-between">
          <span className="text-xs text-[#6b6b52] font-serif">
            Ad Maiorem Dei Gloriam
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-parchment-900 hover:bg-[#2a2a1e] text-[#fdfbf7] text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
            id="about-footer-close-btn"
          >
            Rozumiem i Akceptuję
          </button>
        </footer>

      </div>
    </div>
  );
}
