import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/Home/HomePage';
import { AboutPage } from './pages/About/AboutPage';
import { BlogPage } from './pages/Blog/BlogPage';
import { BlogDetailPage } from './pages/BlogDetail/BlogDetailPage';
import { ServicesPage } from './pages/Services/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetail/ServiceDetailPage';
import { YachtsPage } from './pages/Yachts/YachtsPage';
import { YachtDetailPage } from './pages/YachtDetail/YachtDetailPage';
import { CarsPage } from './pages/Cars/CarsPage';
import { CarDetailPage } from './pages/CarDetail/CarDetailPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';
import { AdminLoginPage } from './pages/Admin/AdminLoginPage';
import { RequireAdmin } from './pages/Admin/RequireAdmin';
import { AdminLayout } from './pages/Admin/AdminLayout';
import { AdminBlogPage } from './pages/Admin/AdminBlogPage';
import { AdminServicesPage } from './pages/Admin/AdminServicesPage';
import { AdminYachtsPage } from './pages/Admin/AdminYachtsPage';
import { AdminCarsPage } from './pages/Admin/AdminCarsPage';
import { WaterSportsPage } from './pages/WaterSports/WaterSportsPage';
import { AdminWaterSportsPage } from './pages/Admin/AdminWaterSportsPage';
import { AdminContentPage } from './pages/Admin/AdminContentPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogDetailPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/:slug" element={<ServiceDetailPage />} />
      <Route path="/yachts" element={<YachtsPage />} />
      <Route path="/yachts/:slug" element={<YachtDetailPage />} />
      <Route path="/cars" element={<CarsPage />} />
      <Route path="/cars/:slug" element={<CarDetailPage />} />
      <Route path="/watersports" element={<WaterSportsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/admin">
        <Route path="login" element={<AdminLoginPage />} />
        <Route element={<RequireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="content" replace />} />
            <Route path="content" element={<AdminContentPage />} />
            <Route path="blog" element={<AdminBlogPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="yachts" element={<AdminYachtsPage />} />
            <Route path="watersports" element={<AdminWaterSportsPage />} />
            <Route path="cars" element={<AdminCarsPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
