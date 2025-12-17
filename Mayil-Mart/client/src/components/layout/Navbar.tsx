import { Link, useLocation } from "wouter";
import { ShoppingCart, User, Search, Menu, LogOut, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { useAuth, useCart } from "@/lib/context";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        {/* Mobile Menu */}
        <div className="flex md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="mr-2">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Home</Link>
                <Link href="/products?category=Men" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Men</Link>
                <Link href="/products?category=Kids" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Kids</Link>
                <div className="h-px bg-border my-2" />
                {user ? (
                  <>
                     {user.role === 'admin' && (
                        <Link href="/admin" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
                     )}
                     <button onClick={() => { logout(); setIsOpen(false); }} className="text-lg font-medium text-left text-destructive">Logout</button>
                  </>
                ) : (
                  <Link href="/login" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Login</Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-2">
           <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="font-serif text-2xl md:text-3xl font-bold text-primary tracking-tight">Mayil Garments</span>
           </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 mx-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Home</Link>
          <Link href="/products?category=Men" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Men</Link>
          <Link href="/products?category=Kids" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Kids</Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <form onSubmit={handleSearch} className="hidden md:flex relative w-40 lg:w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search for products, brands and more" 
              className="pl-8 h-9 bg-muted/30 border-muted" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
          
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]">
                  {itemCount}
                </Badge>
              )}
              <span className="sr-only">Cart</span>
            </Button>
          </Link>
          
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-muted-foreground hover:text-primary gap-2">
                  <User className="h-5 w-5" />
                  <span className="hidden lg:inline-block">{user.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {user.role === 'admin' && (
                  <Link href="/admin">
                    <DropdownMenuItem className="cursor-pointer">
                      <Package className="mr-2 h-4 w-4" /> Admin Dashboard
                    </DropdownMenuItem>
                  </Link>
                )}
                <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login">
              <Button variant="default" size="sm" className="bg-white text-primary hover:bg-white/90 border border-primary font-medium px-6">
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
