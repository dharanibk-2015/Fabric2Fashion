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
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { CheckCircle2, User, MapPin, Phone, CreditCard } from "lucide-react";

interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  createAccount: boolean;
  password?: string;
}

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const { user, login } = useAuth();
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [createAccount, setCreateAccount] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<CheckoutFormData>();
  const watchPassword = watch("password");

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

  const onSubmit = async (data: CheckoutFormData) => {
    if (createAccount && !user && (!data.password || data.password.length < 6)) {
      toast({
        title: "Password Required",
        description: "Please enter a password with at least 6 characters to create an account.",
        variant: "destructive",
      });
      return;
    }
    
    setIsProcessing(true);
    
    setTimeout(() => {
      if (createAccount && !user && data.password) {
        toast({
          title: "Account Created!",
          description: `Welcome ${data.firstName}! Your account has been created. You can login with your email and password.`,
        });
      }
      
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
          <div className="lg:col-span-2 space-y-8">
            <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
               <Card>
                 <CardHeader>
                   <CardTitle className="flex items-center gap-2">
                     <User className="h-5 w-5 text-primary" /> Contact Information
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="grid gap-4">
                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <Label htmlFor="firstName">First Name *</Label>
                       <Input id="firstName" {...register("firstName", { required: true })} placeholder="John" />
                       {errors.firstName && <span className="text-destructive text-xs">Required</span>}
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="lastName">Last Name *</Label>
                       <Input id="lastName" {...register("lastName", { required: true })} placeholder="Doe" />
                       {errors.lastName && <span className="text-destructive text-xs">Required</span>}
                     </div>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <Label htmlFor="email">Email Address *</Label>
                       <Input id="email" type="email" defaultValue={user?.email} {...register("email", { required: true, pattern: /^\S+@\S+$/i })} placeholder="john@example.com" />
                       {errors.email && <span className="text-destructive text-xs">Valid email required</span>}
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="phone">Phone Number *</Label>
                       <Input id="phone" type="tel" {...register("phone", { required: true, minLength: 10 })} placeholder="+91 98765 43210" />
                       {errors.phone && <span className="text-destructive text-xs">Valid phone number required</span>}
                     </div>
                   </div>
                 </CardContent>
               </Card>

               <Card>
                 <CardHeader>
                   <CardTitle className="flex items-center gap-2">
                     <MapPin className="h-5 w-5 text-primary" /> Shipping Address
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="grid gap-4">
                   <div className="space-y-2">
                     <Label htmlFor="address">Street Address *</Label>
                     <Input id="address" {...register("address", { required: true })} placeholder="123 Main Street, Apt 4B" />
                     {errors.address && <span className="text-destructive text-xs">Required</span>}
                   </div>

                   <div className="grid grid-cols-3 gap-4">
                     <div className="space-y-2">
                       <Label htmlFor="city">City *</Label>
                       <Input id="city" {...register("city", { required: true })} placeholder="Chennai" />
                       {errors.city && <span className="text-destructive text-xs">Required</span>}
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="state">State *</Label>
                       <Input id="state" {...register("state", { required: true })} placeholder="Tamil Nadu" />
                       {errors.state && <span className="text-destructive text-xs">Required</span>}
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="zip">PIN Code *</Label>
                       <Input id="zip" {...register("zip", { required: true, minLength: 6, maxLength: 6 })} placeholder="600001" />
                       {errors.zip && <span className="text-destructive text-xs">Valid PIN required</span>}
                     </div>
                   </div>
                 </CardContent>
               </Card>

               {!user && (
                 <Card className="border-primary/20 bg-primary/5">
                   <CardHeader>
                     <CardTitle className="flex items-center gap-2">
                       <CheckCircle2 className="h-5 w-5 text-primary" /> Create Account
                     </CardTitle>
                   </CardHeader>
                   <CardContent className="space-y-4">
                     <div className="flex items-center space-x-2">
                       <Checkbox 
                         id="createAccount" 
                         checked={createAccount}
                         onCheckedChange={(checked) => setCreateAccount(checked as boolean)}
                       />
                       <Label htmlFor="createAccount" className="text-sm font-medium leading-none cursor-pointer">
                         Create an account for faster checkout next time
                       </Label>
                     </div>
                     
                     <p className="text-sm text-muted-foreground">
                       By creating an account, you can track orders, save addresses, and checkout faster. Your details from above will be used to create your account.
                     </p>
                     
                     {createAccount && (
                       <div className="space-y-4 p-4 bg-background rounded-md border">
                         <p className="text-sm text-muted-foreground">
                           Your email <span className="font-medium text-foreground">{watch("email") || "entered above"}</span> will be your username.
                         </p>
                         <div className="space-y-2">
                           <Label htmlFor="password">Create Password *</Label>
                           <Input 
                             id="password" 
                             type="password" 
                             {...register("password", { minLength: 6 })} 
                             placeholder="Minimum 6 characters" 
                           />
                           {errors.password && <span className="text-destructive text-xs">Password must be at least 6 characters</span>}
                         </div>
                       </div>
                     )}
                   </CardContent>
                 </Card>
               )}

               <Card>
                 <CardHeader>
                   <CardTitle className="flex items-center gap-2">
                     <CreditCard className="h-5 w-5 text-primary" /> Payment Method
                   </CardTitle>
                 </CardHeader>
                 <CardContent>
                   <RadioGroup defaultValue="card" className="grid gap-4">
                     <div className="flex items-center space-x-2 border p-4 rounded-md has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                       <RadioGroupItem value="card" id="card" />
                       <Label htmlFor="card" className="flex-1 cursor-pointer font-medium">Credit / Debit Card</Label>
                     </div>
                     <div className="flex items-center space-x-2 border p-4 rounded-md has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                       <RadioGroupItem value="upi" id="upi" />
                       <Label htmlFor="upi" className="flex-1 cursor-pointer font-medium">UPI / Google Pay / PhonePe</Label>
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

          <div className="lg:col-span-1">
            <div className="bg-muted/30 p-6 rounded-lg sticky top-24">
              <h3 className="font-serif font-bold text-xl mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                   <div key={`${item.productId}-${item.size}`} className="flex gap-3">
                      <div className="h-16 w-16 rounded bg-muted overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Size: {item.size} | Qty: {item.quantity}</p>
                        <p className="text-sm font-medium">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                      </div>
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
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (GST)</span>
                  <span>Included</span>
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
              
              <p className="text-xs text-muted-foreground text-center mt-4">
                By placing your order, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
