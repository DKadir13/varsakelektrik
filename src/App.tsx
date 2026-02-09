import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';

const SEO_CONFIG: Record<string, { title: string; description: string }> = {
  home: {
    title: 'Varsak Elektrik Teknik | Antalya Elektrik, Beyaz Eşya, Uydu ve Klima Servisi',
    description:
      "Antalya Varsak'ta elektrik, beyaz eşya tamiri, uydu montajı, şofben, klima bakımı. 7/24 teknik servis. Profesyonel ve güvenilir hizmet. 0543 352 82 80.",
  },
  about: {
    title: 'Hakkımızda | Varsak Elektrik Teknik - Antalya',
    description:
      "Varsak Elektrik Teknik olarak Antalya Varsak bölgesinde yıllardır elektrik ve teknik servis hizmeti sunuyoruz. Uzman kadromuz ve müşteri memnuniyeti odaklı çalışma anlayışımız.",
  },
  services: {
    title: 'Hizmetlerimiz | Elektrik, Beyaz Eşya, Uydu, Klima - Varsak Elektrik',
    description:
      "Elektrik ve elektronik, beyaz eşya tamiri, uydu montajı, şofben ve kombi, klima bakımı, aydınlatma. Antalya Varsak'ta tüm teknik servis hizmetleri.",
  },
  contact: {
    title: 'İletişim | Varsak Elektrik Teknik - Antalya',
    description:
      "Varsak Elektrik Teknik ile iletişime geçin. Merkez Varsak, Antalya. Telefon: 0543 352 82 80. WhatsApp ile 7/24 ulaşabilirsiniz.",
  },
};

const PATH_TO_PAGE: Record<string, string> = {
  '/': 'home',
  '/hakkimizda': 'about',
  '/hizmetler': 'services',
  '/iletisim': 'contact',
};

const PAGE_TO_PATH: Record<string, string> = {
  home: '/',
  about: '/hakkimizda',
  services: '/hizmetler',
  contact: '/iletisim',
};

function pathToPage(pathname: string): string {
  const normalized = pathname.replace(/\/$/, '') || '/';
  return PATH_TO_PAGE[normalized] ?? 'home';
}

function updatePageSEO(title: string, description: string) {
  document.title = title;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute('content', description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => pathToPage(window.location.pathname));
  const [isLoading, setIsLoading] = useState(true);
  const [pageTransition, setPageTransition] = useState(false);

  useEffect(() => {
    const seo = SEO_CONFIG[currentPage] ?? SEO_CONFIG.home;
    updatePageSEO(seo.title, seo.description);
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => setCurrentPage(pathToPage(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (page: string) => {
    if (page === currentPage) return;

    const path = PAGE_TO_PATH[page] ?? '/';
    window.history.pushState({}, '', path);

    setPageTransition(true);
    setTimeout(() => {
      setCurrentPage(page);
      setPageTransition(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <div
        className={`flex-grow transition-opacity duration-300 ${
          pageTransition ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {renderPage()}
      </div>

      <Footer />
    </div>
  );
}

export default App;
