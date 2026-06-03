import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Courses from '@/components/Courses';
import WhyUs from '@/components/WhyUs';
import Tutors from '@/components/Tutors';
import Testimonials from '@/components/Testimonials';
import Enrol from '@/components/Enrol';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <WhyUs />
      <Tutors />
      <Testimonials />
      <Enrol />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
