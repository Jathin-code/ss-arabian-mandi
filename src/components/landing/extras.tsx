import { Card, CardContent } from '@/components/ui/card';
import { extras } from '@/lib/menu-data';
import SectionTitle from './section-title';

export default function Extras() {
  return (
    <section id="extras" className="py-16 lg:py-24">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <SectionTitle>Extras & Add-ons</SectionTitle>
        </div>
        <Card className="shadow-md">
          <CardContent className="p-6 sm:p-8">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {extras.map((item, index) => (
                <li key={index} className="flex justify-between items-baseline">
                  <span className="text-foreground">{item.name}</span>
                  <div className="flex-grow border-b border-dashed border-muted-foreground/50 mx-2"></div>
                  <span className="font-semibold text-primary">₹{item.price}</span>
                </li>
              ))}
            </ul>
            <p className="text-center text-muted-foreground mt-8 text-sm">
              Water bottles & soft drinks available
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
