import SectionTitle from './section-title';

export default function About() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="container max-w-3xl text-center">
        <SectionTitle>Welcome to S S Arabian Mandi</SectionTitle>
        <p className="mt-6 text-lg text-muted-foreground">
          S S Arabian Mandi is a popular local mandi restaurant in Gajwel, cherished for its tasty Chicken Mandi, Mutton Mandi, and a variety of flavorful rice meals. We are committed to great taste, fresh preparation, and providing a satisfying quantity in every meal. Our restaurant is the perfect spot for families and friends to enjoy a delicious meal together, whether you choose to dine-in or order a takeaway.
        </p>
      </div>
    </section>
  );
}
