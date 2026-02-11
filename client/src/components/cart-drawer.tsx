import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { products } from "@/lib/data";
import { Link } from "wouter";

export default function CartDrawer() {
  const [cartItems, setCartItems] = useState([
    { ...products[0], quantity: 1 }
  ]);

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative text-current hover:bg-white/10 hover:text-primary">
          <ShoppingBag className="h-5 w-5" />
          {cartItems.length > 0 && (
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" />
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md bg-card border-l border-white/10 p-0 flex flex-col">
        <SheetHeader className="p-6 border-b border-white/10">
          <SheetTitle className="font-serif text-2xl tracking-wide text-foreground">Your Selection</SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="h-24 w-20 bg-white/5 flex-shrink-0 overflow-hidden">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="font-serif text-lg">{item.name}</h4>
                    <button className="text-muted-foreground hover:text-destructive transition-colors">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{item.category}</p>
                </div>
                
                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center border border-white/10">
                    <button className="p-1 hover:bg-white/5"><Minus className="h-3 w-3" /></button>
                    <span className="text-xs w-8 text-center">{item.quantity}</span>
                    <button className="p-1 hover:bg-white/5"><Plus className="h-3 w-3" /></button>
                  </div>
                  <span className="text-sm font-medium">${item.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
          
          {cartItems.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
              <ShoppingBag className="h-12 w-12 opacity-20" />
              <p>Your cart is empty.</p>
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-card">
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${total}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            <Link href="/checkout">
              <SheetTrigger asChild>
                <Button className="w-full rounded-none bg-foreground text-background hover:bg-primary hover:text-foreground h-12 text-xs uppercase tracking-widest font-bold">
                  Proceed to Checkout
                </Button>
              </SheetTrigger>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
