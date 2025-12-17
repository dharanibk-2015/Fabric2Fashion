import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/fashion_store_hero_banner_with_peacock_color_theme.png";
import menImage from "@assets/generated_images/men's_fashion_category_image.png";
import kidsImage from "@assets/generated_images/kids'_fashion_category_image.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Mayil Garments Collection" 
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>
        
        <div className="container relative h-full flex flex-col justify-center text-white px-4 md:px-6">
          <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
            <span className="inline-block px-3 py-1 bg-accent text-primary text-xs font-bold tracking-widest uppercase rounded-sm mb-2">
              New Season
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              Style for <br />
              <span className="text-accent italic">Every Occasion</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-lg">
              Explore our premium collection of Men's and Kids' wear. Quality fabrics and trending designs waiting for you.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/products?category=Men">
                <Button size="lg" className="bg-white text-primary hover:bg-accent hover:text-primary border-none text-base font-semibold px-8 h-12">
                  Shop Men
                </Button>
              </Link>
              <Link href="/products?category=Kids">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary text-base font-semibold px-8 h-12 bg-transparent">
                  Shop Kids
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-primary py-8 text-primary-foreground border-b border-white/10">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-2">
              <Truck className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-lg">Free Shipping</h3>
            <p className="text-sm text-primary-foreground/70">On all orders above ₹1999</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-2">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-lg">Secure Payment</h3>
            <p className="text-sm text-primary-foreground/70">100% secure payment gateways</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-2">
              <RefreshCw className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-lg">Easy Returns</h3>
            <p className="text-sm text-primary-foreground/70">7 days hassle-free return policy</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-muted/20">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Shop by Category</h2>
            <p className="text-muted-foreground">Curated collections for Men and Kids</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {/* Men */}
            <Link href="/products?category=Men">
              <div className="group relative h-[400px] overflow-hidden rounded-lg cursor-pointer">
                <img 
                  src={menImage} 
                  alt="Men's Fashion" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-serif font-bold mb-2">Men</h3>
                  <span className="inline-flex items-center text-sm font-medium hover:text-accent transition-colors">
                    Explore Collection <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
            
            {/* Kids */}
            <Link href="/products?category=Kids">
              <div className="group relative h-[400px] overflow-hidden rounded-lg cursor-pointer">
                <img 
                  src={kidsImage} 
                  alt="Kids' Fashion" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-serif font-bold mb-2">Kids</h3>
                  <span className="inline-flex items-center text-sm font-medium hover:text-accent transition-colors">
                    Explore Collection <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Featured Collection</h2>
              <p className="text-muted-foreground">Handpicked favorites just for you</p>
            </div>
            <Link href="/products">
              <Button variant="outline" className="hidden md:flex">View All Products</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link href="/products">
              <Button variant="outline" className="w-full">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container relative z-10 px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Join the Mayil Family</h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Sign up for our newsletter to receive updates on new arrivals, special offers, and exclusive discounts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 h-12 px-4 rounded-md focus:outline-none focus:border-accent"
              />
            </div>
            <Button size="lg" className="bg-accent text-primary hover:bg-accent/90 h-12 px-8 font-bold">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
