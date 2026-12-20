import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { initLineaMotion } from './lib/lineaMotion';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { BrandCustomizerProvider } from './context/BrandCustomizerContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

// Agency Pages
import { Home } from './pages/Home';
import { ServicesPage } from './pages/ServicesPage';
import { PricingPage } from './pages/PricingPage';
import { DemosIndex } from './pages/DemosIndex';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFound } from './pages/NotFound';
import { ClientOnboardingPage } from './pages/ClientOnboardingPage';

// Admin Suite Pages
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminPricing } from './pages/admin/AdminPricing';
import { AdminWebsiteSettings } from './pages/admin/AdminWebsiteSettings';
import { AdminClients } from './pages/admin/AdminClients';
import { AdminWebsites } from './pages/admin/AdminWebsites';
import { AdminLeads } from './pages/admin/AdminLeads';
import { AdminSeo } from './pages/admin/AdminSeo';

// Demo Business Admin (demo-only auth)
import { DemoAdminLogin } from './pages/admin/demo/DemoAdminLogin';
import { DemoAdminLayout } from './pages/admin/demo/DemoAdminLayout';
import { DemoAdminDashboard } from './pages/admin/demo/DemoAdminDashboard';
import { DemoAdminBusiness } from './pages/admin/demo/DemoAdminBusiness';
import { DemoAdminMenu } from './pages/admin/demo/DemoAdminMenu';
import { DemoAdminCategories } from './pages/admin/demo/DemoAdminCategories';
import { DemoAdminOrders } from './pages/admin/demo/DemoAdminOrders';
import { DemoAdminTimeSlots } from './pages/admin/demo/DemoAdminTimeSlots';
import { DemoAdminHours } from './pages/admin/demo/DemoAdminHours';
import { DemoAdminDelivery } from './pages/admin/demo/DemoAdminDelivery';
import { DemoAdminWhatsApp } from './pages/admin/demo/DemoAdminWhatsApp';
import { DemoAdminSeo } from './pages/admin/demo/DemoAdminSeo';
import { DemoAdminReset } from './pages/admin/demo/DemoAdminReset';

// Demo Pages
import { RestaurantDemo } from './pages/demos/Restaurant';
import { CafeDemo } from './pages/demos/Cafe';
import { BakeryDemo } from './pages/demos/Bakery';
import { ShopDemo } from './pages/demos/Shop';
import { SalonDemo } from './pages/demos/Salon';
import { GymDemo } from './pages/demos/Gym';
import { TuitionDemo } from './pages/demos/Tuition';
import { ClinicDemo } from './pages/demos/Clinic';

function AppContent() {
  const location = useLocation();
  const isDemoPage = location.pathname.startsWith('/demos/');
  const isAdminPage = location.pathname.startsWith('/admin') || location.pathname.startsWith('/agency') || location.pathname.startsWith('/demo-admin');

  useEffect(() => {
    if (isAdminPage) return;
    return initLineaMotion();
  }, [location.pathname, isAdminPage]);

  return (
    <div
      className={
        !isDemoPage && !isAdminPage
          ? 'linea-root min-h-screen flex flex-col'
          : 'min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors overflow-x-hidden w-full relative'
      }
    >
      <ScrollToTop />
      {!isDemoPage && !isAdminPage && <Navbar />}

      <div className="flex-1">
        <Routes>
          {/* Main Agency Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/demos" element={<DemosIndex />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/onboarding" element={<ClientOnboardingPage />} />

          {/* Master Admin Portal (with Plan Pricing & Website Details Editor) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="pricing" element={<AdminPricing />} />
            <Route path="settings" element={<AdminWebsiteSettings />} />
            <Route path="details" element={<AdminWebsiteSettings />} />
            <Route path="clients" element={<AdminClients />} />
            <Route path="websites" element={<AdminWebsites />} />
            <Route path="leads" element={<AdminLeads />} />
            <Route path="seo" element={<AdminSeo />} />
          </Route>

          {/* Legacy / Alias Agency CRM routes */}
          <Route path="/agency/login" element={<AdminLogin />} />
          <Route path="/agency" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="pricing" element={<AdminPricing />} />
            <Route path="settings" element={<AdminWebsiteSettings />} />
            <Route path="details" element={<AdminWebsiteSettings />} />
            <Route path="clients" element={<AdminClients />} />
            <Route path="websites" element={<AdminWebsites />} />
            <Route path="leads" element={<AdminLeads />} />
            <Route path="seo" element={<AdminSeo />} />
          </Route>

          {/* Demo Business Admin Panel (portfolio demo cms) */}
          <Route path="/demo-admin">
            <Route index element={<DemoAdminLogin />} />
            <Route element={<DemoAdminLayout />}>
              <Route path="dashboard" element={<DemoAdminDashboard />} />
              <Route path="business" element={<DemoAdminBusiness />} />
              <Route path="menu" element={<DemoAdminMenu />} />
              <Route path="categories" element={<DemoAdminCategories />} />
              <Route path="orders" element={<DemoAdminOrders />} />
              <Route path="time-slots" element={<DemoAdminTimeSlots />} />
              <Route path="hours" element={<DemoAdminHours />} />
              <Route path="delivery" element={<DemoAdminDelivery />} />
              <Route path="whatsapp" element={<DemoAdminWhatsApp />} />
              <Route path="seo-settings" element={<DemoAdminSeo />} />
              <Route path="settings" element={<DemoAdminReset />} />
            </Route>
          </Route>

          {/* 8 Working Business Demos */}
          <Route path="/demos/restaurant" element={<RestaurantDemo />} />
          <Route path="/demos/cafe" element={<CafeDemo />} />
          <Route path="/demos/bakery" element={<BakeryDemo />} />
          <Route path="/demos/shop" element={<ShopDemo />} />
          <Route path="/demos/salon" element={<SalonDemo />} />
          <Route path="/demos/gym" element={<GymDemo />} />
          <Route path="/demos/tuition" element={<TuitionDemo />} />
          <Route path="/demos/clinic" element={<ClinicDemo />} />

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {!isDemoPage && !isAdminPage && <Footer />}
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrandCustomizerProvider>
          <AppContent />
        </BrandCustomizerProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
