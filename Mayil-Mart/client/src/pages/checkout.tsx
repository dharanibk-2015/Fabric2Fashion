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
import { useState, useEffect } from "react";
import { CheckCircle2, User, MapPin, Phone, CreditCard } from "lucide-react";
import { ordersApi, authApi } from "@/lib/api";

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

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm<CheckoutFormData>();
  const watchPassword = watch("password");

  // Addresses & profile state
  const [savedAddresses, setSavedAddresses] = useState<Array<any>>([]);
  const [selectedAddressIndex, setSelectedAddressIndex] = useState<number | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressIndex, setEditingAddressIndex] = useState<number | null>(null);

  // Helper to parse addresses safely from server response
  const parseAddresses = (raw: any) => {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    if (typeof raw === 'string') {
      try {
        return JSON.parse(raw);
      } catch (err) {
        console.error('Failed to parse addresses JSON:', err);
        return [];
      }
    }
    return [];
  };

  // Refresh profile and addresses from server
  const refreshProfileAddresses = async () => {
    if (!user) return [];
    try {
      const resp = await authApi.getMe();
      const me = resp?.data?.user;
      const addrs = parseAddresses(me?.addresses);
      setSavedAddresses(addrs);
      if (addrs.length > 0 && (selectedAddressIndex === null || selectedAddressIndex === undefined)) {
        setSelectedAddressIndex(0);
      }
      // Also prefill contact fields when refreshing
      if (me?.name) {
        const parts = me.name.split(' ');
        setValue('firstName', parts[0] || '');
        setValue('lastName', parts.slice(1).join(' ') || '');
      }
      if (me?.phone) setValue('phone', me.phone);
      return addrs;
    } catch (err) {
      console.error('Failed to refresh profile:', err);
      return [];
    }
  };

  useEffect(() => {
    // If user is logged in, fetch profile to get addresses and phone
    async function loadProfile() {
      if (!user) return;
      try {
        const addrs = await refreshProfileAddresses();
        if (addrs.length > 0) {
          setSelectedAddressIndex(0); // default to first
        }
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      }
    }

    loadProfile();
  }, [user, setValue]);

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
    
    try {
      console.log('[Checkout] Starting order submission');
      console.log('[Checkout] Current user:', user);

      // If creating an account, register first
      if (createAccount && !user && data.password) {
        console.log('[Checkout] Creating new account');
        const registerResponse = await authApi.register(
          data.firstName + ' ' + data.lastName,
          data.email,
          data.password
        );
        console.log('[Checkout] Register response:', registerResponse);
        
        // Then login
        console.log('[Checkout] Logging in new account');
        const loginResponse = await authApi.login(data.email, data.password);
        console.log('[Checkout] Login response:', loginResponse);
        
        const token = loginResponse.token || loginResponse.data?.token;
        if (token) {
          console.log('[Checkout] Token saved:', token.substring(0, 20) + '...');
          localStorage.setItem('token', token);
        } else {
          console.error('[Checkout] No token in login response');
        }

        // Refresh profile info after login so addresses are available
        try {
          const meResp = await authApi.getMe();
          if (meResp.data?.user) {
            const me = meResp.data.user;
            const addrs = me.addresses ? JSON.parse(me.addresses) : [];
            setSavedAddresses(addrs);
            if (addrs.length > 0) setSelectedAddressIndex(0);
          }
        } catch (err) {
          console.error('Failed to refresh profile post-register:', err);
        }
      }

      // Determine which address to use
      let addressIdToUse: number | undefined = undefined;

      if (user) {
        if (savedAddresses.length > 0 && selectedAddressIndex !== null) {
          addressIdToUse = selectedAddressIndex as number;
        } else {
          // User has no saved addresses - save the address from form into profile
          const newAddr = {
            type: 'home',
            fullName: `${data.firstName} ${data.lastName}`.trim(),
            phone: data.phone,
            address: data.address,
            city: data.city,
            state: data.state,
            zipCode: data.zip,
            isDefault: savedAddresses.length === 0
          };

          // Save to user profile
          const updateResp = await authApi.updateProfile({
            phone: data.phone,
            addresses: [...savedAddresses, newAddr]
          });

          const me = updateResp?.data?.user;
          const addrs = me?.addresses ? JSON.parse(me.addresses) : [];
          setSavedAddresses(addrs);
          addressIdToUse = addrs.length - 1;
        }
      } else {
        throw new Error('Please login or create an account to place an order');
      }

      // Re-fetch profile addresses as a final validation to avoid stale state
      const latestAddrs = await refreshProfileAddresses();
      if (!latestAddrs || latestAddrs.length === 0) {
        throw new Error('No shipping address found. Please add an address to your profile.');
      }

      // If no addressIdToUse chosen (or it was undefined), pick selectedAddressIndex or default to 0
      let finalAddressId = addressIdToUse;
      if (finalAddressId === undefined || finalAddressId === null) {
        if (selectedAddressIndex !== null && selectedAddressIndex !== undefined) {
          finalAddressId = selectedAddressIndex;
        } else {
          finalAddressId = 0;
          setSelectedAddressIndex(0);
        }
      }

      // Create the order
      console.log('[Checkout] Creating order');
      const orderData = {
        items: items.map(item => ({
          productId: item.productId,
          productName: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        total: cartTotal,
        addressId: finalAddressId
      };

      console.log('[Checkout] Order data:', orderData);
      const response = await ordersApi.createOrder(
        orderData.items,
        orderData.total,
        orderData.addressId
      );

      console.log('[Checkout] Order response:', response);

      if (response.success) {
        console.log('[Checkout] Order created successfully');
        const orderNumber = response.order?.orderNumber || response.data?.order?.orderNumber || '';
        toast({
          title: "Order Placed Successfully!",
          description: `Your order ${orderNumber} has been created.`,
        });
        clearCart();
        setLocation("/order-success");
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to place order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Address management helpers
  const openAddAddress = () => {
    setEditingAddressIndex(null);
    setShowAddressForm(true);
  };

  const openEditAddress = (index: number) => {
    setEditingAddressIndex(index);
    setShowAddressForm(true);
    // Prefill form values with selected address
    const addr = savedAddresses[index];
    if (addr) {
      const nameParts = (addr.fullName || '').split(' ');
      setValue('firstName', nameParts[0] || '');
      setValue('lastName', nameParts.slice(1).join(' ') || '');
      setValue('phone', addr.phone || '');
      setValue('address', addr.address || '');
      setValue('city', addr.city || '');
      setValue('state', addr.state || '');
      setValue('zip', addr.zipCode || '');
    }
  };

  const handleSaveAddress = async (formData: CheckoutFormData) => {
    // Build address
    const addrObj = {
      type: 'other',
      fullName: `${formData.firstName} ${formData.lastName}`.trim(),
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zip,
      isDefault: savedAddresses.length === 0
    };

    try {
      let newAddresses = [...savedAddresses];
      if (editingAddressIndex !== null && editingAddressIndex >= 0) {
        newAddresses[editingAddressIndex] = addrObj;
      } else {
        newAddresses.push(addrObj);
      }

      // Disable the form while saving
      setIsProcessing(true);

      // Try the normal profile update first
      try {
        const resp = await authApi.updateProfile({ addresses: newAddresses, phone: formData.phone });
        const me = resp?.data?.user;
        const addrs = parseAddresses(me?.addresses);
        // Refresh the UI state using dedicated helper
        await refreshProfileAddresses();

        // Select the new or edited address
        const idx = editingAddressIndex !== null && editingAddressIndex >= 0 ? editingAddressIndex : addrs.length - 1;
        setSelectedAddressIndex(idx);
        setShowAddressForm(false);
        setEditingAddressIndex(null);

        toast({ title: 'Address saved', description: 'Your address has been saved to your profile.' });
        return;
      } catch (err: any) {
        console.warn('Primary updateProfile failed, trying POST /auth/addresses fallback', err.message || err);
        // Only attempt fallback for new address (not edits)
        if (editingAddressIndex === null) {
          try {
            await authApi.addAddress(addrObj as any);
            // Refresh profile
            await refreshProfileAddresses();
            const addrs = savedAddresses; // refreshProfileAddresses updated savedAddresses state
            const idx = addrs.length - 1;
            setSelectedAddressIndex(idx);
            setShowAddressForm(false);
            setEditingAddressIndex(null);
            toast({ title: 'Address saved', description: 'Saved using fallback method.' });
            return;
          } catch (err2: any) {
            console.error('Fallback addAddress also failed:', err2);
            throw err2;
          }
        }

        // If fallback not possible, rethrow original
        throw err;
      }
    } catch (err: any) {
      console.error('Failed to save address:', err);
      toast({ title: 'Error', description: err.message || 'Failed to save address', variant: 'destructive' });
    } finally {
      setIsProcessing(false);
    }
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
                   {/* If user is logged in and has saved addresses, show selector */}
                   {user && savedAddresses.length > 0 && !showAddressForm && (
                     <div className="space-y-4">
                       <Label className="text-sm font-medium">Select Shipping Address</Label>
                       <div className="space-y-2">
                         {savedAddresses.map((addr: any, idx: number) => (
                           <div key={idx} className={`border p-3 rounded-md flex justify-between items-start ${selectedAddressIndex === idx ? 'ring-2 ring-primary' : ''}`}>
                             <div className="flex-1">
                               <div className="font-medium">{addr.fullName} <span className="text-xs text-muted-foreground">{addr.type}</span></div>
                               <div className="text-sm text-muted-foreground">{addr.address}, {addr.city}, {addr.state} - {addr.zipCode}</div>
                               <div className="text-sm text-muted-foreground">{addr.phone}</div>
                             </div>
                             <div className="ml-4 flex flex-col items-end space-y-2">
                               <input type="radio" name="selectedAddress" checked={selectedAddressIndex === idx} onChange={() => setSelectedAddressIndex(idx)} />
                               <div className="flex gap-2">
                                 <button type="button" className="text-sm text-primary underline" onClick={() => openEditAddress(idx)}>Edit</button>
                                 <button type="button" className="text-sm underline" onClick={() => { setSelectedAddressIndex(idx); }}>Use</button>
                               </div>
                             </div>
                           </div>
                         ))}

                         <div className="pt-2">
                           <button type="button" className="text-sm text-primary underline" onClick={openAddAddress}>Add new address</button>
                         </div>
                       </div>
                     </div>
                   )}

                   {/* If user has no saved addresses or user clicked Add, show form */}
                   {(!user || savedAddresses.length === 0 || showAddressForm) && (
                     <div>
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

                       {/* Save address button (saves to profile for logged-in users) */}
                       {user && (
                         <div className="flex items-center justify-end mt-2">
                           <Button type="button" onClick={handleSubmit((d) => handleSaveAddress(d))}>Save Address</Button>
                         </div>
                       )}
                     </div>
                   )}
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
