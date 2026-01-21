export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <div>
            <h3 className="font-headline text-xl font-bold">S S Arabian Mandi</h3>
            <p className="text-sm opacity-80">Mutrajpally Road, Gajwel, Telangana – 502278</p>
            <p className="text-sm opacity-80">+91 93721 88404</p>
          </div>
          <div className="text-sm opacity-80">
            <p>&copy; {currentYear} S S Arabian Mandi. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
