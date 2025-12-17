import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, ShieldCheck, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import heroImage from "@assets/generated_images/fashion_store_hero_banner_with_peacock_color_theme.png";
import menImage from "@assets/generated_images/men's_fashion_category_image.png";
import kidsImage from "@assets/generated_images/kids'_fashion_category_image.png";
import trackPantImg from "@assets/generated_images/men's_track_pant_fashion_shot.png";
import formalShirtImg from "@assets/generated_images/men's_formal_shirt_fashion_shot.png";

const heroSlides = [
  {
    image: heroImage,
    tag: "New Season",
    title: "Style for",
    highlight: "Every Occasion",
    description: "Explore our premium collection of Men's and Kids' wear. Quality fabrics and trending designs waiting for you.",
    primaryLink: "/products?category=Men",
    primaryText: "Shop Men",
    secondaryLink: "/products?category=Kids",
    secondaryText: "Shop Kids"
  },
  {
    image: menImage,
    tag: "Men's Collection",
    title: "Classic &",
    highlight: "Contemporary",
    description: "Discover timeless styles and modern trends. From casual to formal, find your perfect fit.",
    primaryLink: "/products?category=Men",
    primaryText: "Explore Men",
    secondaryLink: "/products",
    secondaryText: "View All"
  },
  {
    image: kidsImage,
    tag: "Kids' Special",
    title: "Fun &",
    highlight: "Comfortable",
    description: "Adorable outfits for your little ones. Quality fabrics that are gentle on delicate skin.",
    primaryLink: "/products?category=Kids",
    primaryText: "Shop Kids",
    secondaryLink: "/products",
    secondaryText: "View All"
  },
  {
    image: trackPantImg,
    tag: "Athleisure",
    title: "Move in",
    highlight: "Style",
    description: "From gym to street, our athletic wear keeps you comfortable and stylish all day long.",
    primaryLink: "/products?category=Men",
    primaryText: "Shop Now",
    secondaryLink: "/products",
    secondaryText: "View All"
  },
  {
    image: formalShirtImg,
    tag: "Formal Wear",
    title: "Dress to",
    highlight: "Impress",
    description: "Elevate your professional wardrobe with our crisp formal collection. Quality that speaks for itself.",
    primaryLink: "/products?category=Men",
    primaryText: "Shop Formals",
    secondaryLink: "/products",
    secondaryText: "View All"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setIsAnimating(false);
      }, 300);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    if (index !== currentSlide) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide(index);
        setIsAnimating(false);
      }, 300);
    }
  };

  const nextSlide = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      setIsAnimating(false);
    }, 300);
  };

  const prevSlide = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
      setIsAnimating(false);
    }, 300);
  };

  const slide = heroSlides[currentSlide];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <section className="relative h-[80vh] w-full overflow-hidden">
        <div className={`absolute inset-0 transition-opacity duration-500 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          <img 
            src={slide.image} 
            alt="Mayil Garments Collection" 
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        </div>
        
        <div className="container relative h-full flex flex-col justify-center text-white px-4 md:px-6">
          <div className={`max-w-2xl space-y-6 transition-all duration-500 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <span className="inline-block px-3 py-1 bg-accent text-primary text-xs font-bold tracking-widest uppercase rounded-sm mb-2">
              {slide.tag}
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              {slide.title} <br />
              <span className="text-accent italic">{slide.highlight}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-lg">
              {slide.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href={slide.primaryLink}>
                <Button size="lg" className="bg-white text-primary hover:bg-accent hover:text-primary border-none text-base font-semibold px-8 h-12">
                  {slide.primaryText}
                </Button>
              </Link>
              <Link href={slide.secondaryLink}>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary text-base font-semibold px-8 h-12 bg-transparent">
                  {slide.secondaryText}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-8 bg-accent' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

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

      <section className="py-20 bg-muted/20">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Shop by Category</h2>
            <p className="text-muted-foreground">Curated collections for Men and Kids</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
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
