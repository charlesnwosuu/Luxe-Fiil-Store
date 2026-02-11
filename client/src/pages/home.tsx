import Layout from "@/components/layout";
import Hero from "@/components/hero";
import ProductCard from "@/components/product-card";
import { products, reviews } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const featuredProducts = products.filter(p => p.bestseller);

  return (
    <Layout>
      <Hero />
      
      {/* Introduction */}
      <section className="py-24 md:py-32 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary text-xs uppercase tracking-widest font-medium mb-4 block">The Philosophy</span>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
              Scents that define <br/><span className="italic text-muted-foreground">the unspoken.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
              LUXEFIIL creates olfactory architectures. We believe that a fragrance is not just a scent, but a texture, a memory, and a presence that transforms the mundane into the ceremonial.
            </p>
            <Link href="/about">
              <span className="inline-flex items-center text-xs uppercase tracking-widest border-b border-primary/50 pb-1 hover:text-primary cursor-pointer transition-colors">
                Read Our Story <ArrowRight className="ml-2 h-3 w-3" />
              </span>
            </Link>
          </div>
          <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
             {/* Abstract luxury texture placeholder using a div or generated image */}
             <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-950 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-primary/20 blur-[80px]" />
             </div>
             <img 
               src={products[1].image} 
               className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
               alt="Philosophy"
             />
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-primary text-xs uppercase tracking-widest font-medium mb-2 block">Curated Selection</span>
              <h2 className="font-serif text-3xl md:text-4xl">Signature Collection</h2>
            </div>
            <Link href="/shop">
              <Button variant="link" className="text-white hover:text-primary p-0 h-auto font-normal text-xs uppercase tracking-widest">
                View All <ArrowRight className="ml-2 h-3 w-3" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews / Social Proof */}
      <section className="py-24 container mx-auto px-6">
        <h2 className="text-center font-serif text-3xl mb-16">Distinguished Spaces</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((review) => (
            <div key={review.id} className="bg-card border border-white/5 p-8 md:p-10 relative">
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="font-serif text-lg md:text-xl italic leading-relaxed mb-6 text-white/90">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center font-serif text-lg">
                  {review.author[0]}
                </div>
                <div>
                  <p className="text-sm font-medium">{review.author}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Newsletter / CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-0" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="font-serif text-4xl md:text-6xl mb-6">Join the Inner Circle</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            Receive exclusive access to limited edition releases, private events, and complimentary samples with your first order.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
             <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 bg-transparent border-b border-white/30 py-3 px-2 outline-none focus:border-primary transition-colors text-center placeholder:text-muted-foreground/50"
             />
             <Button variant="ghost" className="uppercase tracking-widest hover:text-primary hover:bg-transparent">
               Subscribe
             </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
