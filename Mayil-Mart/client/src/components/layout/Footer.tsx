import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-accent">Mayil Garments</h3>
            <p className="text-primary-foreground/80 text-sm max-w-xs">
              Elegance in every thread. We bring you the finest collection of traditional and modern wear for Men and Kids.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-accent">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/products?category=Men" 
                  className="block py-1 hover:text-white transition-colors hover:underline"
                >
                  Men's Collection
                </Link>
              </li>
              <li>
                <Link 
                  href="/products?category=Kids" 
                  className="block py-1 hover:text-white transition-colors hover:underline"
                >
                  Kids' Collection
                </Link>
              </li>
              <li>
                <Link 
                  href="/products" 
                  className="block py-1 hover:text-white transition-colors hover:underline"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-accent">Customer Care</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-accent">Newsletter</h4>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded px-3 py-2 text-sm text-white placeholder:text-white/50 w-full focus:outline-none focus:border-accent"
              />
              <button className="bg-accent text-primary font-medium px-4 py-2 rounded text-sm hover:bg-accent/90 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>&copy; 2024 Mayil Garments. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
