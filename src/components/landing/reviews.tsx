import { Card, CardContent, CardFooter } from '@/components/ui/card';
import SectionTitle from './section-title';
import { Star } from 'lucide-react';

const reviews = [
  { text: "Very tasty mandi and good quantity", author: "Local Customer" },
  { text: "Nice place for mandi lovers in Gajwel", author: "Foodie" },
  { text: "Good food at reasonable price", author: "Regular" },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 lg:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <SectionTitle>What Our Customers Say</SectionTitle>
          <div className="flex justify-center items-center gap-2 mt-4">
            <div className="flex text-accent">
              <Star className="w-6 h-6 fill-current" />
              <Star className="w-6 h-6 fill-current" />
              <Star className="w-6 h-6 fill-current" />
              <Star className="w-6 h-6 fill-current" />
              <Star className="w-6 h-6 fill-muted stroke-accent" />
            </div>
            <p className="text-lg text-muted-foreground">Rated 3.8+ by local customers</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card key={index} className="flex flex-col bg-card hover:shadow-xl transition-shadow">
              <CardContent className="p-6 flex-grow">
                <blockquote className="text-lg text-foreground italic">
                  “{review.text}”
                </blockquote>
              </CardContent>
              <CardFooter>
                <p className="text-sm font-semibold text-primary">- {review.author}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
