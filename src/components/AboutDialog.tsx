import { useState, useRef, useEffect, useCallback } from 'react';
import { useModalAccessibility } from '../lib/useModalAccessibility';
import {
  BT_FULL_TEXT_ENABLED,
  BT_LICENSE_STATUS,
  ESRI_LICENSE_STATUS,
} from '../lib/contentCompliance';
import { safeStorage } from '../lib/safeStorage';
import {
  getOfflineCachePreview,
  clearOfflineCaches,
  type OfflineCachePreview,
  type OfflineCacheClearResult,
} from '../lib/offlineCache';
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
  GraduationCap,
  Database,
  Trash2,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

interface AboutDialogProps {
  onClose: () => void;
}

type TabType = 'about' | 'author' | 'updates' | 'terms' | 'license' | 'privacy';

function formatBytesPl(bytes: number | null): string {
  if (bytes === null || !Number.isFinite(bytes)) return 'brak danych';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AboutDialog({ onClose }: AboutDialogProps) {
  const [activeTab, setActiveTab] = useState<TabType>('about');
  const [cachePreview, setCachePreview] = useState<OfflineCachePreview | null>(null);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);
  const [isConfirmingCacheClear, setIsConfirmingCacheClear] = useState(false);
  const [isClearingCache, setIsClearingCache] = useState(false);
  const [clearResult, setClearResult] = useState<OfflineCacheClearResult | null>(null);
  const [settingsClearedCount, setSettingsClearedCount] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalAccessibility(dialogRef, onClose);

  const refreshCachePreview = useCallback(async () => {
    setIsLoadingPreview(true);
    try {
      const preview = await getOfflineCachePreview();
      setCachePreview(preview);
    } finally {
      setIsLoadingPreview(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'privacy') {
      void refreshCachePreview();
    }
  }, [activeTab, refreshCachePreview]);

  const handleConfirmClearOfflineCache = async () => {
    setIsClearingCache(true);
    try {
      const result = await clearOfflineCaches();
      setClearResult(result);
      setIsConfirmingCacheClear(false);
      await refreshCachePreview();
    } finally {
      setIsClearingCache(false);
    }
  };

  const handleClearAppSettings = () => {
    const removed = safeStorage.clearAppStorage();
    setSettingsClearedCount(removed);
  };

  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'about', label: 'O programie', icon: BookOpen },
    { id: 'author', label: 'Autor i Kontakt', icon: User },
    { id: 'updates', label: 'Aktualizacje', icon: RefreshCw },
    { id: 'terms', label: 'Regulamin', icon: FileText },
    { id: 'license', label: 'Licencja', icon: ShieldCheck },
    { id: 'privacy', label: 'Dane i licencje', icon: Database },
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
                  Wizualny program <strong>„Krainy Pisma Świętego”</strong> to nowoczesne dzieło multimedialne, stworzone w celu wiernego odwzorowania historycznego, topograficznego i teologicznego wymiaru opisów biblijnych. Odniesienia wersetów (sigla) przy stacjach wskazują na <strong>Biblię Tysiąclecia (wyd. V)</strong>.{' '}
                  {BT_FULL_TEXT_ENABLED
                    ? 'Uwaga: oficjalny tekst liturgiczny podaje Lekcjonarz mszalny i może się nieznacznie różnić od tekstu Biblii Tysiąclecia.'
                    : `Pełny tekst przekładu oraz dosłowne cytaty są wyłączone z publicznej dystrybucji do czasu potwierdzenia pisemnej licencji wydawcy (${BT_LICENSE_STATUS}).`}
                </p>
                <p className="text-sm leading-relaxed text-[#4a4a35]">
                  Aplikacja łączy interaktywną kartografię z autorskimi streszczeniami i kontekstem biblijno-historycznym. Trasy takie jak wędrówka Abrahama z Haranu do Kanaanu, wyjście Izraela z Egiptu oraz wydarzenia Ewangelii są usystematyzowane chronologicznie i osadzone na współrzędnych geograficznych.
                </p>
                
                <div className="p-4 bg-[#f4f2ea]/60 rounded-lg border border-[#e5e5d1] space-y-3">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#2a2a1e] flex items-center gap-1.5 border-b border-[#e5e5d1] pb-1.5">
                    <Heart className="w-3.5 h-3.5 text-[#a64d32]" aria-hidden="true" /> Wykorzystane Źródła i Technologie
                  </h4>
                  <ul className="text-xs text-[#5a5a40] space-y-2 leading-relaxed">
                    <li>
                      📖 <strong>Odniesienia Pisma Świętego:</strong> Sigla biblijne przy stacjach odsyłają do <span className="text-[#a64d32] font-semibold">Biblii Tysiąclecia (wyd. V)</span>. {BT_FULL_TEXT_ENABLED ? 'Oficjalny tekst liturgiczny podaje Lekcjonarz mszalny.' : `Status praw do publikacji pełnego przekładu: ${BT_LICENSE_STATUS}.`}
                    </li>
                    <li>
                      🗺 <strong>Mapy i warstwy zewnętrzne:</strong> Podkład główny dostarcza <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="text-[#a64d32] font-semibold underline hover:text-[#2a2a1e] transition-colors">OpenStreetMap (ODbL)</a> przez host <code className="font-mono">tile.openstreetmap.org</code>. Warstwa satelitarna Esri: {ESRI_LICENSE_STATUS}.
                    </li>
                    <li>
                      🛡 <strong>Informacje Teologiczno-Historyczne:</strong> Autorskie opracowania redakcyjne wspomagane narzędziami AI (m.in. <a href="https://www.magisterium.com/pl" target="_blank" rel="noopener noreferrer" className="text-[#a64d32] font-semibold underline hover:text-[#2a2a1e] transition-colors">Magisterium AI</a>); wymagają weryfikacji redakcyjnej.
                    </li>
                    <li>
                      💻 <strong>Projekt i Rozwój Oprogramowania:</strong> Kod aplikacji, interfejs i osie czasu powstały przy wsparciu <span className="text-[#a64d32] font-semibold">Google AI Studio</span>; szczegółowy wykaz bibliotek open source znajduje się w zakładce <em>Dane i licencje</em>.
                    </li>
                  </ul>
                </div>

                <blockquote className="p-3 bg-[#fcfbf7] border-l-4 border-[#a64d32] rounded-r-lg text-xs italic font-serif text-[#5a5a40]">
                  Uważna lektura i rozważanie Słowa Bożego w geografii historii zbawienia (por. Mk 4, 9).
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
                    <h4 className="text-xs font-bold text-[#2a2a1e]">Bezpieczeństwo, Zgodność Licencyjna, Mapowanie OSM i Magazynowanie Danych</h4>
                    <p className="text-xs text-[#5a5a40] leading-relaxed">
                      • <strong>Zgodność prawno-licencyjna treści:</strong> Zachowano model samych odniesień biblijnych (<code className="font-mono">bibleRef</code>) z autorskimi streszczeniami bez tekstu Biblii Tysiąclecia oraz przygotowano wymienny moduł <code className="font-mono">optionalBiblicalTexts.ts</code> do ewentualnego podłączenia licencjonowanego przekładu w przyszłości.<br/>
                      • <strong>Dostawcy map i PWA:</strong> Przełączono OpenStreetMap na dokładny endpoint <code className="font-mono">tile.openstreetmap.org</code>, wyłączono na stałe warstwę satelitarną Esri (<code className="font-mono">VITE_ENABLE_ESRI_SATELLITE=false</code> domyślnie) i ukryto ją w interfejsie mapy oraz dodano czyszczenie pamięci offline oddzielone od ustawień użytkownika.<br/>
                      • <strong>Hardening i łańcuch dostaw:</strong> Wzmocniono walidację <code className="font-mono">safeStorage</code>, konstrukcję DOM markerów Leaflet (anty-XSS), kontrolę czystości artefaktu <code className="font-mono">dist/</code>, generowanie SBOM CycloneDX oraz przypięcie akcji CI do pełnych SHA.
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
                      • <strong>Symbole Teologiczne:</strong> Dodano unikalne oznaczenia zaopatrzenia (dzban wdowy w Sarepcie, potok Kerit i posiłek u kruków) oraz nowej formuły intymnego objawienia się Boga w delikatnym powiewie na górze Horeb.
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

                  <p><strong>§4. Odpowiedzialność i status źródeł</strong></p>
                  <p className="pl-3">
                    Dołożono wszelkich starań, aby prezentowane dane geograficzne, historyczne oraz odniesienia do Pisma Świętego były precyzyjne. Nie ponosi się jednak odpowiedzialności za ewentualne rozbieżności interpretacyjne ani kartograficzne. Ze względu na brak potwierdzonej licencji na publiczną dystrybucję pełnego przekładu BT wyd. V oraz podkładów satelitarnych Esri, w aplikacji prezentowane są odniesienia siglowe, autorskie streszczenia oraz warstwa OpenStreetMap.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 5: License */}
            {activeTab === 'license' && (
              <div className="space-y-4 animate-fade-in">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-[#a64d32]/10 text-[#a64d32] border border-[#a64d32]/25">
                  <Scale className="w-3.5 h-3.5" />
                  Warunki Licencyjne i Rozdział Praw
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2a2a1e]">Rozdział praw: kod, treści autorskie i zasoby zewnętrzne</h3>
                
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200 space-y-2.5">
                  <h4 className="text-xs uppercase font-bold text-[#a64d32] tracking-wider">
                    Kod własny i treści autorskie (mgr Krzysztof Jureczek)
                  </h4>
                  <p className="text-xs text-amber-950 font-serif leading-relaxed">
                    Aplikacja jest udostępniana bezpłatnie do użytku edukacyjnego i katechetycznego w szkołach, parafiach, seminariach oraz w studium osobistym. Własny kod aplikacji, autorskie streszczenia stacji, opisy historyczne oraz zestawy pytań quizowych pozostają własnością autora (kontakt: <a href="mailto:kjureczek@proton.me" className="underline font-semibold">kjureczek@proton.me</a>). Zabrania się ich nieuprawnionego kopiowania lub dalszej komercyjnej dystrybucji bez pisemnej zgody autora.
                  </p>
                </div>

                <div className="p-4 bg-[#f4f2ea]/70 border border-[#e5e5d1] rounded-lg space-y-2 text-xs text-[#4a4a35] leading-relaxed">
                  <h4 className="text-xs uppercase font-bold text-[#2a2a1e] tracking-wider">
                    Zasoby osób trzecich, biblioteki i mapy (odrębny status prawny)
                  </h4>
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Biblioteki i fonty open source:</strong> Zależności aplikacji (m.in. React, Leaflet, Lucide, pakiety <code className="font-mono">@fontsource</code>) podlegają własnym licencjom (MIT, BSD-2-Clause, Apache-2.0, ISC, OFL-1.1 itd.) opisanym w pliku <code className="font-mono">THIRD_PARTY_NOTICES.md</code>. Brak ogólnej licencji open source obejmującej całość repozytorium.
                    </li>
                    <li>
                      <strong>Kafle mapowe OpenStreetMap:</strong> Dane mapowe udostępniane na licencji <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline text-[#a64d32] font-semibold">ODbL © OpenStreetMap contributors</a>, zgodnie z <a href="https://operations.osmfoundation.org/policies/tiles/" target="_blank" rel="noopener noreferrer" className="underline text-[#a64d32] font-semibold">OSMF Tile Usage Policy</a>.
                    </li>
                    <li>
                      <strong>Warstwa satelitarna Esri World Imagery:</strong> Wyłączona na stałe w domyślnej konfiguracji (<em>{ESRI_LICENSE_STATUS}</em>) i ukryta w interfejsie mapy. Ewentualne włączenie po zakupie licencji opisano w <code className="font-mono">README.md</code>; kafle Esri nie są przechowywane offline.
                    </li>
                    <li>
                      <strong>Biblia Tysiąclecia (wyd. V, Wydawnictwo Pallottinum):</strong> Status publikacji pełnych tekstów i dosłownych cytatów: <strong>{BT_LICENSE_STATUS}</strong> (wyłączone z publicznej dystrybucji; w aplikacji prezentowane są wyłącznie odniesienia siglowe oraz autorskie streszczenia).
                    </li>
                  </ul>
                </div>

                <p className="text-xs text-[#6b6b52] font-sans text-center pt-2">
                  Copyright © 2026 mgr Krzysztof Jureczek · Krainy Pisma Świętego. Wszelkie prawa do treści autorskich zastrzeżone.
                </p>
              </div>
            )}

            {/* TAB 6: Data, Privacy & Offline Cache */}
            {activeTab === 'privacy' && (
              <div className="space-y-5 animate-fade-in">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-[#5a5a40]/10 text-[#5a5a40] border border-[#5a5a40]/25">
                  <Database className="w-3.5 h-3.5" aria-hidden="true" />
                  Prywatność, Rejestry i Pamięć Offline
                </div>
                <h3 className="font-serif text-xl font-bold text-[#2a2a1e]">Dane lokalne, pamięć offline PWA i dokumenty zgodności</h3>

                {/* Privacy & Storage summary */}
                <div className="p-4 bg-[#f4f2ea]/60 rounded-lg border border-[#e5e5d1] space-y-2 text-xs text-[#4a4a35] leading-relaxed">
                  <h4 className="text-xs uppercase font-bold text-[#2a2a1e] tracking-wider border-b border-[#e5e5d1] pb-1.5">
                    Co aplikacja zapisuje na urządzeniu
                  </h4>
                  <p>
                    Aplikacja nie posiada backendu, kont użytkowników, ciasteczek śledzących ani analityki. Lokalnie używane są wyłącznie dwie rozdzielone warstwy przeglądarki:
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      <strong><code className="font-mono">localStorage</code> (tylko 3 krótkie ustawienia):</strong> informacja o obejrzeniu samouczka (<code className="font-mono">gospel_map_tutorial_seen</code>), okna O programie (<code className="font-mono">gospel_map_about_seen</code>) oraz identyfikator wybranego polskiego głosu lektora (<code className="font-mono">gospel_map_voice_uri</code>). Status trwałego zapisu: <strong>{safeStorage.isPersistent() ? 'aktywny' : 'tryb sesyjny w pamięci (localStorage zablokowane)'}</strong>.
                    </li>
                    <li>
                      <strong>Cache Storage (PWA / Workbox):</strong> pliki statyczne interfejsu oraz do 120 ostatnio wyświetlonych kafli mapy OpenStreetMap (maks. 14 dni). Kafle Esri ani pełne teksty BT wyd. V nie są zapisywane offline.
                    </li>
                    <li>
                      <strong>Połączenia zewnętrzne:</strong> wyłącznie pobieranie wyświetlanych kafli mapy z <code className="font-mono">https://tile.openstreetmap.org/</code> (z nagłówkiem <code className="font-mono">Referrer-Policy: strict-origin-when-cross-origin</code>) oraz opcjonalne otwarcie zewnętrznych linków po kliknięciu użytkownika.
                    </li>
                  </ul>
                </div>

                {/* Interactive Offline Cache Management */}
                <div
                  id="about-offline-cache-section"
                  className="p-4 bg-[#fcfbf7] rounded-lg border border-[#e5e5d1] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#e5e5d1] pb-1.5">
                    <h4 className="text-xs uppercase font-bold text-[#2a2a1e] tracking-wider">
                      Zarządzanie pamięcią offline (PWA)
                    </h4>
                    <button
                      type="button"
                      onClick={() => void refreshCachePreview()}
                      disabled={isLoadingPreview}
                      className="text-xs font-mono font-semibold text-[#5a5a40] hover:text-[#2a2a1e] underline cursor-pointer disabled:opacity-50"
                    >
                      {isLoadingPreview ? 'Sprawdzanie...' : 'Odśwież stan'}
                    </button>
                  </div>

                  {cachePreview ? (
                    <div className="space-y-2 text-xs text-[#4a4a35]">
                      {!cachePreview.supported ? (
                        <p className="text-[#6b6b52]">
                          Interfejs Cache Storage nie jest dostępny w tym środowisku przeglądarki.
                        </p>
                      ) : cachePreview.caches.length === 0 ? (
                        <p className="text-[#5a5a40]">
                          Brak zapisanych zasobów offline aplikacji lub kafli mapy w Cache Storage (0 wpisów).
                        </p>
                      ) : (
                        <div className="space-y-1.5">
                          <p className="font-semibold text-[#2a2a1e]">
                            Zasoby wykryte w Cache Storage ({cachePreview.totalEntries} wpisów):
                          </p>
                          <ul className="list-disc pl-4 space-y-1 text-xs font-mono text-[#5a5a40]">
                            {cachePreview.caches.map((item) => (
                              <li key={item.name}>
                                {item.name} ({item.category === 'osm-tiles' ? 'kafle OSM' : 'zasoby aplikacji PWA'}) — {item.entryCount} wpisów
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {cachePreview.estimate.supported && (
                        <p className="text-[11px] text-[#6b6b52] font-mono">
                          Szacowane użycie pamięci witryny (Storage API): {formatBytesPl(cachePreview.estimate.usageBytes)} / {formatBytesPl(cachePreview.estimate.quotaBytes)}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs text-[#6b6b52]">Trwa sprawdzanie pamięci offline...</p>
                  )}

                  {clearResult && (
                    <div
                      id="about-offline-cache-cleared-msg"
                      role="status"
                      className="p-2.5 rounded-md bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Usunięto {clearResult.deletedEntries} wpisów z pamięci offline ({clearResult.deletedCacheNames.length} zasobów Cache Storage). Twoje ustawienia (samouczek, wybrany głos lektora) zostały zachowane.
                      </span>
                    </div>
                  )}

                  {isConfirmingCacheClear ? (
                    <div
                      id="about-offline-cache-confirm-box"
                      className="p-3 rounded-md bg-amber-50 border border-amber-300 space-y-2 text-xs text-amber-950"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#a64d32] shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-1">
                          <p className="font-bold">Potwierdź usunięcie pamięci offline</p>
                          <p>
                            Zostaną usunięte wyłącznie zasoby Cache Storage ({cachePreview?.caches.length ?? 0} pamięć/pamięci, {cachePreview?.totalEntries ?? 0} wpisów: pliki PWA i zapisane kafle OSM). Zapamiętane ustawienia w <code className="font-mono">localStorage</code> pozostaną nienaruszone.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          id="about-confirm-clear-cache-btn"
                          onClick={() => void handleConfirmClearOfflineCache()}
                          disabled={isClearingCache}
                          className="px-3 py-1.5 rounded bg-[#a64d32] hover:bg-[#8f3e27] text-white font-bold cursor-pointer disabled:opacity-50"
                        >
                          {isClearingCache ? 'Czyszczenie...' : 'Potwierdź usunięcie'}
                        </button>
                        <button
                          type="button"
                          id="about-cancel-clear-cache-btn"
                          onClick={() => setIsConfirmingCacheClear(false)}
                          className="px-3 py-1.5 rounded bg-white border border-[#dcdcc5] text-[#5a5a40] hover:text-[#2a2a1e] font-semibold cursor-pointer"
                        >
                          Anuluj
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        id="about-clear-offline-cache-btn"
                        onClick={() => {
                          setClearResult(null);
                          setIsConfirmingCacheClear(true);
                        }}
                        disabled={!cachePreview?.supported || (cachePreview?.caches.length ?? 0) === 0}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#a64d32]/40 bg-white text-[#a64d32] hover:bg-[#a64d32]/5 text-xs font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Wyczyść pamięć offline</span>
                      </button>

                      <button
                        type="button"
                        id="about-clear-settings-btn"
                        onClick={handleClearAppSettings}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#dcdcc5] bg-white text-[#5a5a40] hover:bg-[#f2f0e9] text-xs font-semibold cursor-pointer"
                      >
                        <span>Resetuj lokalne ustawienia (3 klucze)</span>
                      </button>
                    </div>
                  )}

                  {settingsClearedCount !== null && (
                    <p id="about-settings-cleared-msg" className="text-[11px] text-[#5a5a40]" role="status">
                      Usunięto klucze ustawień aplikacji z localStorage (wyczyszczono zapisanych kluczy: {settingsClearedCount}); pamięć offline pozostała bez zmian.
                    </p>
                  )}
                </div>

                {/* Documentation index */}
                <div className="p-4 bg-[#f4f2ea]/60 rounded-lg border border-[#e5e5d1] space-y-2.5">
                  <h4 className="text-xs uppercase font-bold text-[#2a2a1e] tracking-wider border-b border-[#e5e5d1] pb-1.5">
                    Dokumentacja prawna i techniczna w repozytorium
                  </h4>
                  <ul className="text-xs text-[#4a4a35] space-y-1.5 leading-relaxed">
                    <li>
                      📄 <code className="font-mono font-semibold text-[#a64d32]">THIRD_PARTY_NOTICES.md</code> — pełny wykaz wszystkich 616 pakietów produkcyjnych i deweloperskich wraz z wersją, licencją SPDX, źródłem i obowiązkami atrybucji.
                    </li>
                    <li>
                      📄 <code className="font-mono font-semibold text-[#a64d32]">docs/rejestr-praw-do-tresci.md</code> — rejestr praw do treści (kod własny, opracowania autorskie, BT wyd. V: <em>{BT_LICENSE_STATUS}</em>, OSM, Esri, fonty).
                    </li>
                    <li>
                      📄 <code className="font-mono font-semibold text-[#a64d32]">docs/polityka-prywatnosci.md</code> — opis lokalnych preferencji, braku analityki i komunikacji z zewnętrznymi serwerami mapowymi.
                    </li>
                    <li>
                      📄 <code className="font-mono font-semibold text-[#a64d32]">docs/architektura-magazynowania-danych.md</code> — macierz odpowiedzialności warstw <code className="font-mono">localStorage</code> / <code className="font-mono">IndexedDB</code> / <code className="font-mono">Cache Storage</code> / moduły statyczne.
                    </li>
                    <li>
                      📄 <code className="font-mono font-semibold text-[#a64d32]">docs/dostawcy-map-i-offline.md</code> oraz <code className="font-mono font-semibold text-[#a64d32]">docs/naglowki-hostingu.md</code> — polityka kafli OSM/Esri oraz zalecane nagłówki HTTP serwera.
                    </li>
                  </ul>
                </div>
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
