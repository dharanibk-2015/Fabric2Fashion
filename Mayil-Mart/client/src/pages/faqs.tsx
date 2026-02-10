import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChevronDown, HelpCircle, Truck, CreditCard, RefreshCw, Mail, Phone } from "lucide-react";
import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
  icon: React.ReactNode;
};

const faqs: FAQItem[] = [
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit and debit cards (Visa, Mastercard, American Express), UPI payments, Net Banking, and Cash on Delivery (COD) for select locations.",
    icon: <CreditCard className="h-5 w-5 text-primary" />
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping typically takes 3-7 business days. Express shipping is available for 2-3 business days delivery. You'll receive a tracking number once your order ships.",
    icon: <Truck className="h-5 w-5 text-primary" />
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 15-day return policy from the date of delivery. Items must be unworn, unwashed, and have all original tags attached. Please refer to our Returns & Exchanges page for detailed instructions.",
    icon: <RefreshCw className="h-5 w-5 text-primary" />
  },
  {
    question: "How do I track my order?",
    answer: "Once your order is shipped, you'll receive a confirmation email with a tracking number and a link to track your package. You can also track your order by logging into your account.",
    icon: <Truck className="h-5 w-5 text-primary" />
  },
  {
    question: "Do you ship internationally?",
    answer: "Currently, we only ship within India. We're working on expanding our shipping options to other countries in the near future.",
    icon: <Truck className="h-5 w-5 text-primary" />
  },
  {
    question: "How can I contact customer service?",
    answer: "You can reach our customer service team via email at support@mayilgarments.com or call us at +91 98765 43210. Our team is available Monday to Saturday, 9AM to 6PM IST.",
    icon: <Phone className="h-5 w-5 text-primary" />
  },
  {
    question: "What sizes do you offer?",
    answer: "We offer a wide range of sizes from XS to 5XL for men and 2-14 years for kids. Please refer to our size guide (available on each product page) for detailed measurements.",
    icon: <HelpCircle className="h-5 w-5 text-primary" />
  },
  {
    question: "Do you offer gift wrapping?",
    answer: "Yes, we offer gift wrapping services for an additional charge. You can select this option during checkout and include a personalized message with your gift.",
    icon: <HelpCircle className="h-5 w-5 text-primary" />
  }
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Can't find the answer you're looking for? Contact our customer support team for assistance.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border rounded-lg overflow-hidden">
                <button
                  className={`w-full px-6 py-4 text-left flex items-center justify-between ${openIndex === index ? 'bg-primary/5' : 'bg-white'}`}
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      {faq.icon}
                    </div>
                    <span className="font-medium text-left">{faq.question}</span>
                  </div>
                  <ChevronDown 
                    className={`h-5 w-5 text-muted-foreground transition-transform ${openIndex === index ? 'transform rotate-180' : ''}`} 
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4 pt-2 bg-white">
                    <p className="text-muted-foreground pl-8">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 bg-primary/5 rounded-xl p-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Our customer support team is here to help you with any questions you may have.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:support@mayilgarments.com" 
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  Email Us
                </a>
                <a 
                  href="tel:+919876543210" 
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-md hover:bg-primary/5 transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
