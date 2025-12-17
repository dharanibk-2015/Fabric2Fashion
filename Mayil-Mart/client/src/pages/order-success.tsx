import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { Link } from "wouter";

export default function OrderSuccess() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container flex flex-col items-center justify-center text-center py-20 px-4">
        <div className="h-24 w-24 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-6 animate-in zoom-in duration-500">
          <CheckCircle2 className="h-12 w-12" />
        </div>
        
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">Order Placed Successfully!</h1>
        <p className="text-lg text-muted-foreground max-w-md mb-8">
          Thank you for your purchase. Your order has been confirmed and will be shipped shortly.
        </p>
        
        <div className="bg-muted/30 p-6 rounded-lg w-full max-w-md mb-8 text-left">
           <h3 className="font-bold mb-2">Order Details</h3>
           <p className="text-sm text-muted-foreground mb-1">Order ID: #MG-{Math.floor(Math.random() * 10000)}</p>
           <p className="text-sm text-muted-foreground">Estimated Delivery: 3-5 Business Days</p>
        </div>

        <div className="flex gap-4">
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
          <Link href="/products">
            <Button>
              <ShoppingBag className="mr-2 h-4 w-4" /> Continue Shopping
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
