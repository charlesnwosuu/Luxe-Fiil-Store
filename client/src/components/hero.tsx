import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroLuxury from "@/assets/hero-luxury.png";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with slow zoom effect */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
      >
        <img 
          src={heroLuxury} 
          alt="Luxury Diffuser" 
          className="w-full h-full object-cover object-center brightness-[0.6]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full container mx-auto px-6 flex flex-col justify-end pb-32 md:justify-center md:pb-0">
        <div className="max-w-2xl space-y-6">
          <motion.p 
            className="text-primary tracking-[0.3em] uppercase text-xs md:text-sm font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            The Art of Atmosphere
          </motion.p>
          
          <motion.h1 
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            Scent <br />
            <span className="italic font-light text-white/80">Sculpted.</span>
          </motion.h1>
          
          <motion.p 
            className="text-gray-300 text-lg md:text-xl font-light max-w-md leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            Transform your space into a sanctuary with our curated collection of premium diffuser oils and home fragrances.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="pt-8"
          >
            <Link href="/shop">
              <Button size="lg" className="rounded-none bg-white text-black hover:bg-primary hover:text-black px-8 py-6 text-sm tracking-widest uppercase transition-all duration-300">
                Explore Collection
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}
