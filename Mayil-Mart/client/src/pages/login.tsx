import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/lib/context";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { AlertCircle } from "lucide-react";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const { login } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showSignupPrompt, setShowSignupPrompt] = useState(false);
  const [email, setEmail] = useState("");
  const [, navigate] = useLocation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setIsLoading(true);
      setEmail(values.email);
      setShowSignupPrompt(false);
      
      await login(values.email, values.password);
      
      toast({
        title: "Welcome back!",
        description: "Successfully logged in.",
      });
      
      // Redirect to home or previous page after successful login
      navigate("/");
      
    } catch (error: any) {
      let errorMessage = error.message || "Failed to login. Please try again.";
      
      // Handle specific error cases
      if (error.message.includes("Invalid email or password")) {
        errorMessage = "Invalid email or password. Please try again.";
      } else if (error.message.includes("User not found")) {
        errorMessage = "No account found with this email.";
        setShowSignupPrompt(true);
      }
      
      toast({
        title: "Login Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  function handleSignupClick() {
    navigate(`/signup?email=${encodeURIComponent(email)}`);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center bg-muted/30 py-12 px-4">
        <Card className="w-full max-w-md border-none shadow-lg">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-serif font-bold text-primary">Login</CardTitle>
            <CardDescription>
              Get access to your Orders, Wishlist and Recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter Email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="Enter Password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-accent text-primary hover:bg-accent/90 font-bold"
                  disabled={isLoading}
                >
                  {isLoading ? "Logging in..." : "Login"}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            {showSignupPrompt && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>No account found</AlertTitle>
                <AlertDescription className="mt-2">
                  Would you like to create a new account with this email?
                  <Button 
                    variant="link" 
                    className="h-auto p-0 ml-2"
                    onClick={handleSignupClick}
                  >
                    Sign up now
                  </Button>
                </AlertDescription>
              </Alert>
            )}
            
            <div className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary hover:underline">
                Sign up
              </Link>
            </div>
            
            {/* Development Hint - Hidden in Production usually */}
            <div className="bg-muted p-2 rounded text-left text-xs">
              <p className="font-bold mb-1 uppercase tracking-wider">Dev Notes:</p>
              <p>User: user@example.com / password</p>
              <p>Admin: admin@mayil.com / password</p>
            </div>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
