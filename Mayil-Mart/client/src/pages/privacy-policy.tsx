import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield, Lock, CreditCard, Mail } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
              <p className="text-muted-foreground">
                Last updated: December 19, 2024
              </p>
            </div>

            <div className="prose prose-slate max-w-none">
              <section className="mb-12">
                <p className="text-lg text-muted-foreground mb-6">
                  At Mayil Garments, we are committed to protecting your privacy. This Privacy Policy explains how we collect, 
                  use, disclose, and safeguard your information when you visit our website or make a purchase from us.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <Lock className="h-6 w-6 text-primary" />
                  Information We Collect
                </h2>
                <p className="mb-4">We collect several types of information from and about users of our website, including:</p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Personal information such as name, email address, phone number, and shipping address</li>
                  <li>Payment information (processed securely through our payment processor)</li>
                  <li>Order history and purchase details</li>
                  <li>Browsing behavior and preferences</li>
                  <li>Device and usage information, including IP address and browser type</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <CreditCard className="h-6 w-6 text-primary" />
                  How We Use Your Information
                </h2>
                <p className="mb-4">We may use the information we collect for various purposes, including to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Process and fulfill your orders</li>
                  <li>Communicate with you about your orders and account</li>
                  <li>Provide customer support</li>
                  <li>Improve our website and services</li>
                  <li>Send promotional emails (you can opt-out at any time)</li>
                  <li>Prevent fraud and enhance security</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Data Security
                </h2>
                <p className="mb-4">
                  We implement appropriate technical and organizational measures to protect your personal information 
                  against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
                  over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Access, update, or delete your personal information</li>
                  <li>Object to or restrict processing of your data</li>
                  <li>Request data portability</li>
                  <li>Withdraw consent at any time</li>
                  <li>Lodge a complaint with a data protection authority</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Changes to This Policy</h2>
                <p className="mb-4">
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new 
                  Privacy Policy on this page and updating the "Last updated" date at the top of this policy.
                </p>
              </section>

              <section className="bg-primary/5 p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Contact Us
                </h2>
                <p className="mb-2">If you have any questions about this Privacy Policy, please contact us at:</p>
                <p className="font-medium">Email: privacy@mayilgarments.com</p>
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
