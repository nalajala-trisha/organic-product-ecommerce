import { Link, useLocation } from "wouter";
import { ShoppingBasket, Menu, Leaf, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { itemCount } = useCart();
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "Our Story" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-border/50 py-3 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-[#F9F7F2]">
              <div className="flex flex-col gap-8 mt-10">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <span
                      className="text-2xl font-serif text-primary cursor-pointer"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-primary text-white p-1.5 rounded-full group-hover:scale-105 transition-transform">
              <Leaf className="h-5 w-5" />
            </div>
            <span className={`font-serif font-bold text-xl md:text-2xl tracking-tight ${isScrolled ? 'text-primary' : 'text-primary md:text-primary'}`}>
              Green Valley
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`text-sm font-medium tracking-wide uppercase hover:text-accent transition-colors cursor-pointer relative group ${
                  location === link.href ? "text-accent" : "text-foreground"
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
              </span>
            </Link>
          ))}
        </div>

        {/* Cart */}
        <Link href="/cart">
          <Button variant="ghost" size="icon" className="relative hover:bg-primary/10">
            <ShoppingBasket className="h-6 w-6 text-primary" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </Link>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-accent" />
              <span className="font-serif font-bold text-2xl">Green Valley</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Bringing the freshest organic produce from our sustainable valley straight to your family's table.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-accent">Shop</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-white transition-colors">Vegetables</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fruits</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dairy & Eggs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bakery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-accent">Company</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-accent">Newsletter</h4>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Subscribe for seasonal updates and recipes.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 border-none text-white placeholder:text-white/50 text-sm px-3 py-2 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-white">
                Join
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Green Valley Organics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
