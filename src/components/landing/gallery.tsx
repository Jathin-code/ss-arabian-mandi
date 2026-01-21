import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import SectionTitle from './section-title';

export default function Gallery() {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <SectionTitle>Our Food & Restaurant</SectionTitle>
          <p className="mt-4 text-lg text-muted-foreground">A glimpse of what awaits you.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg shadow-lg group">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
                data-ai-hint={image.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
