import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import SectionTitle from './section-title';
import { Phone, MessageCircle, MapPin } from 'lucide-react';

export default function Location() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'map-placeholder');

  return (
    <section id="contact" className="py-16 lg:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <SectionTitle>Find & Contact Us</SectionTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h3 className="font-headline text-2xl font-semibold text-primary">Our Address</h3>
              <address className="text-lg text-muted-foreground not-italic mt-2">
                S S Arabian Mandi <br />
                Mutrajpally Road, <br />
                Gajwel, Telangana – 502278, <br />
                India
              </address>
            </div>
            <div>
              <h3 className="font-headline text-2xl font-semibold text-primary">Contact Details</h3>
              <p className="text-lg text-muted-foreground mt-2">
                Phone: <a href="tel:+919372188404" className="hover:underline text-primary font-semibold">+91 93721 88404</a>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="w-full sm:w-auto shadow-lg">
                <a href="tel:+919372188404">
                  <Phone className="mr-2" /> Call Now
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto shadow-lg">
                 <a href="https://wa.me/919372188404" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2" /> WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <a href="https://maps.app.goo.gl/s7xu185CdD7oDts26" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden shadow-xl group border-4 border-background hover:border-primary transition-colors">
              {mapImage && (
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={mapImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-background/80 text-foreground p-4 rounded-lg flex items-center gap-2 font-semibold">
                  <MapPin/>
                  <span>View on Google Maps</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
