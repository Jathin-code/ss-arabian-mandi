import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="font-headline text-lg font-bold text-primary">
          S S Arabian Mandi
        </Link>
        <div className="flex items-center space-x-2">
          <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href="tel:+919372188404">
              <Phone className="mr-2 h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline">Call Now</span>
            </a>
          </Button>
          <Button asChild size="sm" className="bg-green-500 text-white hover:bg-green-600">
            <a href="https://wa.me/919372188404" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
