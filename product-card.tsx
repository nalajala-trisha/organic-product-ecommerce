import { motion } from "framer-motion";
import { Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product, useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group relative bg-white rounded-xl overflow-hidden border border-border/40 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
    >
      <div className="aspect-square overflow-hidden bg-muted/30 relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        
        <Button
          onClick={() => addToCart(product)}
          size="icon"
          className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg bg-white text-primary hover:bg-primary hover:text-white rounded-full h-10 w-10"
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>
      
      <div className="p-5">
        <p className="text-xs font-bold text-accent uppercase tracking-wider mb-1">{product.category}</p>
        <h3 className="font-serif font-bold text-lg text-primary mb-2">{product.name}</h3>
        <div className="flex items-center justify-between mt-4">
          <span className="font-medium text-foreground">${product.price.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground">Per unit</span>
        </div>
      </div>
    </motion.div>
  );
}
