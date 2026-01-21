import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { menu, type MenuCategory, type MenuItem as MenuItemType } from '@/lib/menu-data';
import SectionTitle from './section-title';

function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <div className="flex justify-between items-baseline gap-2">
      <p className="text-foreground">{item.name}</p>
      <div className="flex-grow border-b border-dashed border-muted-foreground/50 mx-2"></div>
      <p className="font-semibold text-primary">₹{item.price}</p>
    </div>
  );
}

function MenuCategoryCard({ category }: { category: MenuCategory }) {
  return (
    <Card className="w-full h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 font-headline text-2xl text-primary">
          <span>{category.emoji}</span>
          {category.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-4">
          {category.items.map((item, index) => (
            <MenuItem key={index} item={item} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="py-16 lg:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <SectionTitle>Our Delicious Menu</SectionTitle>
          <p className="mt-4 text-lg text-muted-foreground">All prices are in Indian Rupees (₹)</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menu.map((category) => (
            <MenuCategoryCard key={category.name} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
