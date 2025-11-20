import { useState } from "react";
import { Navbar, Footer } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Shop() {
  const [category, setCategory] = useState("All");
  
  const categories = ["All", "Vegetables", "Fruits", "Dairy & Eggs", "Bakery", "Pantry"];
  
  const filteredProducts = category === "All" 
    ? products 
    : products.filter(p => p.category === category);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Navbar />
      
      <div className="pt-32 pb-12 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary mb-4">Our Market</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our selection of organic, sustainably grown produce and artisanal goods.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? "default" : "outline"}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-6 ${
                category === cat 
                  ? "bg-primary text-white hover:bg-primary/90" 
                  : "bg-transparent border-primary/20 hover:bg-primary/5 hover:text-primary text-muted-foreground"
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-muted-foreground">No products found in this category.</p>
            <Button 
              variant="link" 
              onClick={() => setCategory("All")}
              className="mt-4"
            >
              View all products
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
