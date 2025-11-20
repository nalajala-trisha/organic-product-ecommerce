import { motion } from "framer-motion";
import { ArrowRight, Leaf, Truck, Award } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar, Footer } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import heroImage from "@assets/generated_images/lush_organic_farm_at_sunrise_with_rolling_hills.png";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Green Valley Farm" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background" />
        </div>

        <div className="container relative z-10 px-4 pt-20 text-center max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium tracking-wider mb-6"
          >
            EST. 1998 • FAMILY OWNED
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1] drop-shadow-lg"
          >
            Cultivating <br/> <span className="italic font-light text-accent-foreground">Nature's Best</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed font-light"
          >
            We bring the season's finest organic produce straight from our nutrient-rich valley soil to your family's table.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/shop">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-base font-bold shadow-xl shadow-accent/20">
                Shop Fresh Produce
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="bg-white/5 hover:bg-white/10 text-white border-white/30 rounded-full px-8 h-14 text-base backdrop-blur-sm">
                Our Story
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Leaf, title: "100% Organic", desc: "Certified organic farming with zero synthetic pesticides." },
              { icon: Truck, title: "Farm to Door", desc: "Harvested in the morning, delivered to you by afternoon." },
              { icon: Award, title: "Quality Guarantee", desc: "If it's not fresh, we'll replace it. No questions asked." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center space-y-4 p-6 rounded-2xl hover:bg-muted/30 transition-colors"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-accent font-bold tracking-wider text-sm uppercase">In Season Now</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mt-2">Fresh Harvest</h2>
            </div>
            <Link href="/shop">
              <Button variant="link" className="text-primary font-medium group hidden md:flex">
                View all products <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link href="/shop">
              <Button className="w-full" variant="outline">View all products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-20" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Join the Green Valley Family</h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Subscribe to our weekly harvest box and get 20% off your first order. 
            Experience the true taste of nature.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-white text-primary px-6 py-3 rounded-full flex-1 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
