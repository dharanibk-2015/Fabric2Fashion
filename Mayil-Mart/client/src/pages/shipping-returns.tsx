import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Truck, RefreshCw, Shield, Clock } from "lucide-react";

export default function ShippingReturns() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Shipping & Returns</h1>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              We want you to be completely satisfied with your purchase. Here's everything you need to know about shipping and returns.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            <div className="bg-card p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold">Shipping Information</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium">Processing Time</h3>
                    <p className="text-muted-foreground">Orders are typically processed within 1-2 business days. During peak seasons, processing may take 2-3 business days.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium">Shipping Methods</h3>
                    <ul className="list-disc pl-5 mt-2 space-y-2 text-muted-foreground">
                      <li><span className="font-medium">Standard Shipping:</span> 3-7 business days</li>
                      <li><span className="font-medium">Express Shipping:</span> 2-3 business days</li>
                      <li><span className="font-medium">Same Day Delivery:</span> Available in select cities</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium">Shipping Rates</h3>
                    <p className="text-muted-foreground">
                      We offer free standard shipping on all orders over ₹999. For orders below ₹999, a flat shipping fee of ₹99 applies.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-3 rounded-full">
                  <RefreshCw className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold">Returns & Exchanges</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium">Return Policy</h3>
                    <p className="text-muted-foreground">
                      We accept returns within 15 days of delivery. Items must be unworn, unwashed, and have all original tags attached. 
                      Final sale items are not eligible for return or exchange.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium">How to Return</h3>
                    <ol className="list-decimal pl-5 mt-2 space-y-2 text-muted-foreground">
                      <li>Log in to your account and go to Order History</li>
                      <li>Select the item(s) you wish to return</li>
                      <li>Print the return label and packing slip</li>
                      <li>Pack the items securely and attach the return label</li>
                      <li>Drop off the package at your nearest shipping center</li>
                    </ol>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium">Refunds</h3>
                    <p className="text-muted-foreground">
                      Refunds will be processed within 3-5 business days after we receive your return. 
                      The refund will be issued to your original method of payment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-8 rounded-lg shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold">Warranty & Damage Claims</h2>
              </div>
              
              <div className="space-y-6">
                <p className="text-muted-foreground">
                  We take great care in packaging your items to ensure they arrive in perfect condition. 
                  If you receive a damaged or defective item, please contact our customer service within 7 days of delivery.
                </p>
                
                <div className="flex items-start gap-4 bg-primary/5 p-4 rounded-lg">
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium">Need Help?</h3>
                    <p className="text-muted-foreground text-sm">
                      Our customer service team is available Monday to Saturday, 9AM to 6PM IST to assist you with any questions 
                      about shipping, returns, or exchanges.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
