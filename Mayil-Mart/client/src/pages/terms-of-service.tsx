import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FileText, AlertCircle, CreditCard, Truck, RefreshCw, Shield } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
              <p className="text-muted-foreground">
                Last updated: December 19, 2024
              </p>
            </div>

            <div className="prose prose-slate max-w-none">
              <section className="mb-12">
                <p className="text-lg text-muted-foreground mb-6">
                  Welcome to Mayil Garments. These Terms of Service ("Terms") govern your access to and use of our website 
                  and services. By accessing or using our services, you agree to be bound by these Terms.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <AlertCircle className="h-6 w-6 text-primary" />
                  Account Registration
                </h2>
                <p className="mb-4">To place orders or access certain features, you may need to create an account. You agree to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Be responsible for all activities that occur under your account</li>
                  <li>Immediately notify us of any unauthorized use of your account</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <CreditCard className="h-6 w-6 text-primary" />
                  Orders and Payments
                </h2>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>All orders are subject to product availability</li>
                  <li>Prices are subject to change without notice</li>
                  <li>We accept various payment methods as indicated on our website</li>
                  <li>You agree to provide current and complete payment information</li>
                  <li>Sales tax will be applied to orders as required by law</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <Truck className="h-6 w-6 text-primary" />
                  Shipping and Delivery
                </h2>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Shipping times are estimates and not guaranteed</li>
                  <li>Risk of loss passes to you upon delivery</li>
                  <li>You are responsible for providing accurate shipping information</li>
                  <li>Additional charges may apply for international shipping</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <RefreshCw className="h-6 w-6 text-primary" />
                  Returns and Refunds
                </h2>
                <p className="mb-4">Please refer to our <a href="/shipping-returns" className="text-primary hover:underline">Shipping & Returns</a> policy for detailed information about returns and refunds.</p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Intellectual Property
                </h2>
                <p className="mb-4">
                  All content on our website, including text, graphics, logos, and images, is our property or the property of our licensors and is protected by intellectual property laws. You may not use, reproduce, or distribute any content without our prior written permission.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
                <p className="mb-4">
                  To the maximum extent permitted by law, Mayil Garments shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Governing Law</h2>
                <p className="mb-4">
                  These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in Chennai, Tamil Nadu.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Changes to Terms</h2>
                <p className="mb-4">
                  We reserve the right to modify these Terms at any time. We will notify you of any changes by updating the "Last updated" date at the top of these Terms. Your continued use of our services after such modifications constitutes your acceptance of the revised Terms.
                </p>
              </section>

              <section className="bg-primary/5 p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
                <p className="mb-2">If you have any questions about these Terms, please contact us at:</p>
                <p className="font-medium">Email: legal@mayilgarments.com</p>
                <p className="font-medium">Phone: +91 98765 43210</p>
                <p className="font-medium mt-2">Address: 123 Fashion Street, Chennai, Tamil Nadu 600001, India</p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
