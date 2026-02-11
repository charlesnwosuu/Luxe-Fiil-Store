import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, Search, User } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import CartDrawer from "./cart-drawer";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out border-b border-transparent",
          scrolled || !isHome
            ? "bg-background/80 backdrop-blur-md border-white/5 py-4"
            : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-current hover:bg-white/10">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-background border-r border-white/10 text-foreground pt-20">
                <div className="flex flex-col space-y-6 text-2xl font-serif">
                  <Link href="/">Home</Link>
                  <Link href="/shop">Shop</Link>
                  <Link href="/collections">Collections</Link>
                  <Link href="/about">About</Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase font-medium">
            <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
            <Link href="/collections" className="hover:text-primary transition-colors">Collections</Link>
          </div>

          {/* Logo */}
          <Link href="/">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer group">
              <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] group-hover:text-primary transition-colors duration-500">
                LUXEFIIL
              </h1>
            </div>
          </Link>

          {/* Icons */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <Button variant="ghost" size="icon" className="hidden md:flex text-current hover:bg-white/10 hover:text-primary">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex text-current hover:bg-white/10 hover:text-primary">
              <User className="h-5 w-5" />
            </Button>
            
            <CartDrawer />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-0 min-h-screen">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card text-card-foreground border-t border-white/5 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <h3 className="font-serif text-xl tracking-widest">LUXEFIIL</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Crafting atmospheric fragrances for spaces that demand distinction.
                Elevating the ordinary into the ceremonial.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-sm tracking-widest mb-6">Explore</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/shop" className="hover:text-primary transition-colors">All Products</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Diffuser Oils</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Room Sprays</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Sets & Gifts</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-sm tracking-widest mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Our Story</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Sustainability</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Stockists</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-sm tracking-widest mb-6">Newsletter</h4>
              <p className="text-xs text-muted-foreground mb-4">Subscribe for exclusive releases.</p>
              <div className="flex border-b border-white/20 pb-2">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-transparent border-none outline-none w-full text-sm placeholder:text-muted-foreground/50 focus:ring-0"
                />
                <button className="text-xs uppercase tracking-widest hover:text-primary">Join</button>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground pt-8 border-t border-white/5">
            <p>&copy; 2025 LUXEFIIL. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Shipping</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
