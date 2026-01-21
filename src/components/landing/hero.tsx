import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'mandi-platter-hero');
  
  return (
    <section id="home" className="relative h-[70vh] min-h-[450px] w-full flex items-center justify-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.5)]">
          S S Arabian Mandi
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200 md:text-xl [text-shadow:0_1px_2px_rgba(0,0,0,0.7)]">
          Authentic Arabian Mandi & Flavorful Rice Meals in Gajwel
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
            <a href="tel:+919372188404">
              <Phone className="mr-2" /> Call Now
            </a>
          </Button>
          <Button asChild size="lg" className="bg-green-500 text-white hover:bg-green-600 shadow-lg">
            <a href="https://wa.me/919372188404" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2" /> WhatsApp Order
            </a>
          </Button>
          <Button asChild size="lg" variant="secondary" className="shadow-lg">
            <a href="https://maps.app.goo.gl/s7xu185CdD7oDts26" target="_blank" rel="noopener noreferrer">
              <MapPin className="mr-2" /> Get Directions
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
