import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/lib/context";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default function Login() {
  const { login } = useAuth();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Hidden Admin Logic: Check email domain or specific email
    const isAdmin = values.email.toLowerCase().includes("admin") || values.email === "mayil@garments.com";
    const role = isAdmin ? "admin" : "user";

    login(values.email, role);
    
    toast({
      title: "Welcome back!",
      description: `Successfully logged in.`,
    });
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

                <Button type="submit" className="w-full bg-accent text-primary hover:bg-accent/90 font-bold">Login</Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 text-center text-sm text-muted-foreground">
             <div className="text-xs w-full">
              <p className="mb-2">New to Mayil Garments? <Link href="/signup" className="text-primary font-bold hover:underline">Create an account</Link></p>
              
              {/* Development Hint - Hidden in Production usually */}
              <div className="bg-muted p-2 rounded mt-4 text-left">
                <p className="font-bold mb-1 text-[10px] uppercase tracking-wider">Dev Notes:</p>
                <p>User: user@example.com / password</p>
                <p>Admin: admin@mayil.com / password</p>
              </div>
            </div>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
