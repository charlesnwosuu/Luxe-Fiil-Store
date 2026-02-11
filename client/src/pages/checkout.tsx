import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { products } from "@/lib/data";
import { Check, ShieldCheck, CreditCard, Lock } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Checkout() {
  const [step, setStep] = useState(1);
  const cartItem = products[0]; // Simulation

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Left: Checkout Form */}
      <div className="flex-1 p-6 md:p-12 lg:p-20 overflow-y-auto">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <h1 className="font-serif text-2xl tracking-[0.2em] font-bold">LUXEFIIL</h1>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" /> Secure Checkout
            </div>
          </div>

          {/* Stepper */}
          <div className="flex items-center mb-12 text-sm uppercase tracking-widest">
            <span className={step >= 1 ? "text-primary font-bold" : "text-muted-foreground"}>Shipping</span>
            <span className="mx-4 text-white/20">/</span>
            <span className={step >= 2 ? "text-primary font-bold" : "text-muted-foreground"}>Payment</span>
            <span className="mx-4 text-white/20">/</span>
            <span className={step >= 3 ? "text-primary font-bold" : "text-muted-foreground"}>Confirm</span>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <h2 className="font-serif text-2xl">Contact Information</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" className="bg-white/5 border-white/10 h-12 rounded-none focus:border-primary" placeholder="you@example.com" />
                    </div>
                  </div>
                </div>

                <h2 className="font-serif text-2xl pt-4">Shipping Address</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first">First Name</Label>
                      <Input id="first" className="bg-white/5 border-white/10 h-12 rounded-none focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last">Last Name</Label>
                      <Input id="last" className="bg-white/5 border-white/10 h-12 rounded-none focus:border-primary" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" className="bg-white/5 border-white/10 h-12 rounded-none focus:border-primary" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" className="bg-white/5 border-white/10 h-12 rounded-none focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip">Postal Code</Label>
                      <Input id="zip" className="bg-white/5 border-white/10 h-12 rounded-none focus:border-primary" />
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => setStep(2)} 
                  className="w-full h-14 bg-foreground text-background hover:bg-primary hover:text-foreground rounded-none uppercase tracking-widest text-xs font-bold mt-8"
                >
                  Continue to Payment
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <h2 className="font-serif text-2xl">Payment Method</h2>
                
                <RadioGroup defaultValue="card" className="space-y-4">
                  <div className="flex items-center justify-between border border-white/10 p-4 bg-white/5 cursor-pointer hover:border-primary/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="card" id="card" className="border-white/50 text-primary" />
                      <Label htmlFor="card" className="font-medium cursor-pointer">Credit Card</Label>
                    </div>
                    <div className="flex gap-2">
                       <CreditCard className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>
                  
                  <div className="p-6 border border-white/10 bg-black/20 space-y-4">
                     <Input placeholder="Card Number" className="bg-transparent border-white/10 rounded-none h-12" />
                     <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="MM / YY" className="bg-transparent border-white/10 rounded-none h-12" />
                        <Input placeholder="CVC" className="bg-transparent border-white/10 rounded-none h-12" />
                     </div>
                  </div>

                  <div className="flex items-center space-x-3 border border-white/10 p-4 bg-white/5 cursor-pointer opacity-50">
                    <RadioGroupItem value="apple" id="apple" disabled className="border-white/50" />
                    <Label htmlFor="apple" className="font-medium">Apple Pay</Label>
                  </div>
                </RadioGroup>

                <Button 
                  onClick={() => setStep(3)} 
                  className="w-full h-14 bg-foreground text-background hover:bg-primary hover:text-foreground rounded-none uppercase tracking-widest text-xs font-bold mt-8"
                >
                  Review Order
                </Button>
                <Button 
                  variant="link"
                  onClick={() => setStep(1)} 
                  className="w-full text-muted-foreground hover:text-white"
                >
                  Back to Shipping
                </Button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="text-center py-12"
              >
                <div className="h-20 w-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <Check className="h-10 w-10" />
                </div>
                <h2 className="font-serif text-3xl mb-4">Order Confirmed</h2>
                <p className="text-muted-foreground mb-8">
                  Thank you for your purchase. A confirmation email has been sent to you.
                </p>
                <Button 
                  onClick={() => window.location.href = '/'} 
                  className="bg-white text-black rounded-none px-8 py-6 uppercase tracking-widest text-xs"
                >
                  Return Home
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right: Order Summary */}
      <div className="w-full md:w-[450px] bg-card border-l border-white/5 p-6 md:p-12 lg:p-20 hidden md:block">
        <h3 className="font-serif text-xl mb-8">Order Summary</h3>
        
        <div className="flex gap-4 mb-8">
          <div className="h-24 w-20 bg-white/5 relative">
            <span className="absolute -top-2 -right-2 h-6 w-6 bg-primary text-black flex items-center justify-center rounded-full text-xs font-bold">1</span>
            <img src={cartItem.image} className="h-full w-full object-cover" />
          </div>
          <div className="flex-1">
             <h4 className="font-serif font-medium">{cartItem.name}</h4>
             <p className="text-sm text-muted-foreground">{cartItem.category}</p>
             <p className="mt-2 text-sm">${cartItem.price}.00</p>
          </div>
        </div>
        
        <Separator className="bg-white/10 my-6" />
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${cartItem.price}.00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>Free</span>
          </div>
        </div>
        
        <Separator className="bg-white/10 my-6" />
        
        <div className="flex justify-between items-baseline">
          <span className="text-lg">Total</span>
          <span className="text-2xl font-serif text-primary">${cartItem.price}.00</span>
        </div>

        <div className="mt-12 flex items-center gap-3 text-muted-foreground text-xs bg-white/5 p-4 rounded">
          <ShieldCheck className="h-4 w-4" />
          <p>Secure SSL Encrypted Transaction</p>
        </div>
      </div>
    </div>
  );
}
