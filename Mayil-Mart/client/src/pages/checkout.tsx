import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/context";
import { useAuth } from "@/lib/context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useForm } from "react-hook-form";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  if (items.length === 0) {
     return (
        <div className="min-h-screen flex flex-col bg-background">
           <Navbar />
           <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
              <Button onClick={() => setLocation("/products")}>Go Shopping</Button>
           </div>
        </div>
     )
  }

  const onSubmit = async (data: any) => {
    setIsProcessing(true);
    
    // Simulate API call/payment processing
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      setLocation("/order-success");
      toast({
        title: "Order Placed Successfully!",
        description: "Thank you for shopping with Mayil Garments.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container py-12 px-4 md:px-6">
        <h1 className="text-3xl font-serif font-bold text-primary mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
               {/* Shipping Address */}
               <Card>
                 <CardHeader>
                   <CardTitle className="flex items-center gap-2">
                     <CheckCircle2 className="h-5 w-5 text-primary" /> Shipping Address
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="grid gap-4">
                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <Label htmlFor="firstName">First Name</Label>
                       <Input id="firstName" {...register("firstName", { required: true })} placeholder="John" />
                       {errors.firstName && <span className="text-destructive text-xs">Required</span>}
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="lastName">Last Name</Label>
                       <Input id="lastName" {...register("lastName", { required: true })} placeholder="Doe" />
                       {errors.lastName && <span className="text-destructive text-xs">Required</span>}
                     </div>
                   </div>
                   
                   <div className="space-y-2">
                     <Label htmlFor="email">Email</Label>
                     <Input id="email" type="email" defaultValue={user?.email} {...register("email", { required: true })} placeholder="john@example.com" />
                     {errors.email && <span className="text-destructive text-xs">Required</span>}
                   </div>

                   <div className="space-y-2">
                     <Label htmlFor="address">Address</Label>
                     <Input id="address" {...register("address", { required: true })} placeholder="123 Main St, Apt 4B" />
                     {errors.address && <span className="text-destructive text-xs">Required</span>}
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <Label htmlFor="city">City</Label>
                       <Input id="city" {...register("city", { required: true })} placeholder="Chennai" />
                       {errors.city && <span className="text-destructive text-xs">Required</span>}
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="zip">ZIP Code</Label>
                       <Input id="zip" {...register("zip", { required: true })} placeholder="600001" />
                       {errors.zip && <span className="text-destructive text-xs">Required</span>}
                     </div>
                   </div>
                 </CardContent>
               </Card>

               {/* Payment Method */}
               <Card>
                 <CardHeader>
                   <CardTitle>Payment Method</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <RadioGroup defaultValue="card" className="grid gap-4">
                     <div className="flex items-center space-x-2 border p-4 rounded-md has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                       <RadioGroupItem value="card" id="card" />
                       <Label htmlFor="card" className="flex-1 cursor-pointer font-medium">Credit / Debit Card</Label>
                     </div>
                     <div className="flex items-center space-x-2 border p-4 rounded-md has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                       <RadioGroupItem value="cod" id="cod" />
                       <Label htmlFor="cod" className="flex-1 cursor-pointer font-medium">Cash on Delivery</Label>
                     </div>
                   </RadioGroup>

                   <div className="mt-4 p-4 bg-muted/50 rounded text-sm text-muted-foreground">
                      Note: This is a demo. No real payment will be processed.
                   </div>
                 </CardContent>
               </Card>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-muted/30 p-6 rounded-lg sticky top-24">
              <h3 className="font-serif font-bold text-xl mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                   <div key={`${item.productId}-${item.size}`} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.quantity}x {item.name} ({item.size})</span>
                      <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                   </div>
                ))}
                
                <Separator className="my-4" />
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
              
              <Button 
                type="submit" 
                form="checkout-form"
                className="w-full h-12 text-lg" 
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : "Place Order"}
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
