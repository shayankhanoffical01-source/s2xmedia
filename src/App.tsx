import React from 'react';
import { CmsProvider } from './context/CmsContext';
import { useRouter } from './utils/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage, ServicesHubPage } from './pages/ServicesPages';
import { PortfolioDetailPage, PortfolioHubPage } from './pages/PortfolioPages';
import { BlogDetailPage, InsightsHubPage } from './pages/InsightsPages';
import { ContactPage, IndustriesPage, LegalPage, OffersPage } from './pages/SecondaryPages';
import { AdminDashboard } from './pages/admin/AdminDashboard';

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#171717]/10 rounded-2xl p-8 text-center space-y-4">
            <h1 className="text-xl font-bold text-[#171717]">Something went wrong</h1>
            <p className="text-xs text-[#171717]/70 break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-[#B58A3A] text-white text-xs font-semibold"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppRoutes() {
  const { pathname, navigate } = useRouter();
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/admin' || cleanPath.startsWith('/admin/')) {
    return <AdminDashboard onNavigate={navigate} />;
  }

  let content: React.ReactNode;
  if (cleanPath === '/') {
    content = <HomePage onNavigate={navigate} />;
  } else if (cleanPath === '/about') {
    content = <AboutPage onNavigate={navigate} />;
  } else if (cleanPath === '/services') {
    content = <ServicesHubPage onNavigate={navigate} />;
  } else if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.replace('/services/', '');
    content = <ServiceDetailPage slug={slug} onNavigate={navigate} />;
  } else if (cleanPath === '/portfolio') {
    content = <PortfolioHubPage onNavigate={navigate} />;
  } else if (cleanPath.startsWith('/portfolio/')) {
    const slug = cleanPath.replace('/portfolio/', '');
    content = <PortfolioDetailPage slug={slug} onNavigate={navigate} />;
  } else if (cleanPath === '/industries') {
    content = <IndustriesPage onNavigate={navigate} />;
  } else if (cleanPath === '/offers') {
    content = <OffersPage onNavigate={navigate} />;
  } else if (cleanPath === '/insights') {
    content = <InsightsHubPage onNavigate={navigate} />;
  } else if (cleanPath.startsWith('/insights/')) {
    const slug = cleanPath.replace('/insights/', '');
    content = <BlogDetailPage slug={slug} onNavigate={navigate} />;
  } else if (cleanPath === '/contact') {
    content = <ContactPage />;
  } else if (cleanPath === '/privacy-policy') {
    content = <LegalPage type="privacy" />;
  } else if (cleanPath === '/terms-and-conditions') {
    content = <LegalPage type="terms" />;
  } else if (cleanPath === '/cookie-policy') {
    content = <LegalPage type="cookie" />;
  } else {
    content = <HomePage onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      <Header pathname={cleanPath} onNavigate={navigate} />
      <main className="flex-1">{content}</main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsapp />
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <CmsProvider>
        <AppRoutes />
      </CmsProvider>
    </AppErrorBoundary>
  );
}
