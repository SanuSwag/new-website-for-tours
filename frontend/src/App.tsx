import { Route, Routes } from 'react-router-dom';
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
import { AdminPage } from './pages/Admin/AdminPage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';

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
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
