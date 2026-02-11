import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface ProductProps {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  mood?: string;
}

export default function ProductCard({ id, name, price, category, image, mood }: ProductProps) {
  return (
    <div className="group relative w-full cursor-pointer">
      <div className="aspect-[3/4] overflow-hidden bg-card relative">
        {mood && (
          <span className="absolute top-4 left-4 z-20 text-[10px] uppercase tracking-widest text-primary/80 bg-black/50 backdrop-blur-sm px-2 py-1">
            {mood}
          </span>
        )}
        
        <Link href={`/shop`}> {/* Ideally /product/${id} but keeping simple for now */}
          <motion.img 
            src={image} 
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            whileHover={{ scale: 1.05 }}
          />
        </Link>
        
        {/* Quick Add Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/90 to-transparent flex justify-center">
           <Button variant="outline" size="sm" className="w-full bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white hover:text-black uppercase tracking-wider text-xs rounded-none h-10">
            <Plus className="mr-2 h-3 w-3" /> Quick Add
          </Button>
        </div>
      </div>
      
      <div className="mt-4 space-y-1">
        <p className="text-xs text-muted-foreground uppercase tracking-widest">{category}</p>
        <div className="flex justify-between items-baseline">
          <h3 className="font-serif text-xl group-hover:text-primary transition-colors duration-300">{name}</h3>
          <span className="text-sm font-medium">${price}</span>
        </div>
      </div>
    </div>
  );
}
