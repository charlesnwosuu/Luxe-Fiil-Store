import Layout from "@/components/layout";
import ProductCard from "@/components/product-card";
import { products } from "@/lib/data";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Shop() {
  const [priceRange, setPriceRange] = useState([500]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = ["Diffuser Oil", "Reed Diffuser", "Room Spray", "Candle"];
  
  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
    // Simple price filter logic
    return matchesCategory; 
  });

  return (
    <Layout>
      <div className="pt-32 pb-20 container mx-auto px-6">
        <header className="mb-16 text-center">
          <h1 className="font-serif text-5xl mb-4">The Collection</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Discover our range of meticulously crafted fragrances designed to elevate your environment.
          </p>
        </header>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 space-y-10 flex-shrink-0">
            <div>
              <h3 className="font-serif text-lg mb-6 border-b border-white/10 pb-2">Category</h3>
              <div className="space-y-4">
                {categories.map((cat) => (
                  <div key={cat} className="flex items-center space-x-3">
                    <Checkbox 
                      id={cat} 
                      className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:text-black rounded-none"
                      checked={selectedCategories.includes(cat)}
                      onCheckedChange={() => toggleCategory(cat)}
                    />
                    <Label 
                      htmlFor={cat} 
                      className="text-sm font-light cursor-pointer hover:text-primary transition-colors"
                    >
                      {cat}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg mb-6 border-b border-white/10 pb-2">Intensity</h3>
              <div className="space-y-4">
                 {["Low", "Medium", "High"].map((level) => (
                    <div key={level} className="flex items-center space-x-3">
                      <Checkbox id={level} className="border-white/20 rounded-none data-[state=checked]:bg-primary data-[state=checked]:text-black" />
                      <Label htmlFor={level} className="text-sm font-light">{level}</Label>
                    </div>
                 ))}
              </div>
            </div>

            <div>
               <h3 className="font-serif text-lg mb-6 border-b border-white/10 pb-2">Price</h3>
               <Slider 
                 defaultValue={[200]} 
                 max={300} 
                 step={10} 
                 className="mb-4"
               />
               <div className="flex justify-between text-xs text-muted-foreground">
                 <span>$0</span>
                 <span>$300+</span>
               </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
               {filteredProducts.map((product) => (
                 <ProductCard key={product.id} {...product} />
               ))}
               {/* Duplicating products to fill grid for demo */}
               {filteredProducts.map((product) => (
                 <ProductCard key={`${product.id}-dup`} {...product} id={99 + product.id} />
               ))}
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
