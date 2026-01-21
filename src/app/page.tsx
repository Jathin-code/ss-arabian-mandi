import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import About from '@/components/landing/about';
import Menu from '@/components/landing/menu';
import Extras from '@/components/landing/extras';
import Gallery from '@/components/landing/gallery';
import Location from '@/components/landing/location';
import Reviews from '@/components/landing/reviews';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Menu />
        <Extras />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
