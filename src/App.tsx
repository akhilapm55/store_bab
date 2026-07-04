import React, { useState, useEffect, useRef } from "react";
import { 
  ShoppingBag, 
  Search, 
  User, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Check, 
  Instagram, 
  Facebook, 
  Info, 
  MapPin, 
  SlidersHorizontal, 
  ArrowRight, 
  ChevronDown, 
  Download, 
  Copy, 
  Settings, 
  Code,
  Sparkles,
  Eye,
  Heart,
  Undo2
} from "lucide-react";
import { SHOPIFY_THEME_CODE } from "./shopifyThemeCode";

// Interactive Logo Component replicating the uploaded logo exactly
interface BrandLogoProps {
  showTagline?: boolean;
  height?: number;
  className?: string;
  taglineText?: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ 
  showTagline = true, 
  height = 36, 
  className = "", 
  taglineText = "An Answer For You" 
}) => {
  return (
    <div className={`flex items-center space-x-3 select-none ${className}`}>
      {/* Fingerprint SVG Logo */}
      <svg width={height * 0.9} height={height} viewBox="0 0 100 110" className="flex-shrink-0">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        {/* Outer fingerprint concentric arcs */}
        <path d="M15 45 C 15 20, 85 20, 85 45" fill="none" stroke="url(#logoGrad)" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 3 12 4" />
        <path d="M22 40 C 22 18, 78 18, 78 40" fill="none" stroke="url(#logoGrad)" strokeWidth="3" strokeLinecap="round" strokeDasharray="16 4 8 4" />
        <path d="M29 35 C 29 17, 71 17, 71 35" fill="none" stroke="url(#logoGrad)" strokeWidth="3" strokeLinecap="round" />
        <path d="M36 31 C 36 17, 64 17, 64 31" fill="none" stroke="url(#logoGrad)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="14 4" />
        <path d="M43 28 C 43 18, 57 18, 57 28" fill="none" stroke="url(#logoGrad)" strokeWidth="4" strokeLinecap="round" />

        {/* Center BAB customized letters integrated into fingerprint arches */}
        {/* B on Left */}
        <path d="M20 50 Q 20 65, 23 80" fill="none" stroke="url(#logoGrad)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M23 50 C 33 50, 33 62, 23 62" fill="none" stroke="url(#logoGrad)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M23 62 C 34 62, 34 76, 23 76" fill="none" stroke="url(#logoGrad)" strokeWidth="4.5" strokeLinecap="round" />

        {/* A in Middle */}
        <path d="M50 42 L 40 76" fill="none" stroke="url(#logoGrad)" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 42 L 60 76" fill="none" stroke="url(#logoGrad)" strokeWidth="5" strokeLinecap="round" />
        <path d="M44 64 L 56 64" fill="none" stroke="url(#logoGrad)" strokeWidth="4" strokeLinecap="round" />

        {/* B on Right */}
        <path d="M77 50 Q 77 65, 74 80" fill="none" stroke="url(#logoGrad)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M74 50 C 65 50, 65 62, 74 62" fill="none" stroke="url(#logoGrad)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M74 62 C 64 62, 64 76, 74 76" fill="none" stroke="url(#logoGrad)" strokeWidth="4.5" strokeLinecap="round" />

        {/* Bottom loops */}
        <path d="M12 55 Q 12 90, 50 100 Q 88 90, 88 55" fill="none" stroke="url(#logoGrad)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="18 5 12 4" />
        <path d="M22 83 Q 50 93, 78 83" fill="none" stroke="url(#logoGrad)" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 4" />
        <path d="M32 89 Q 50 95, 68 89" fill="none" stroke="url(#logoGrad)" strokeWidth="3" strokeLinecap="round" />
      </svg>

      {/* Brand text on the right */}
      <div className="flex flex-col items-start leading-none text-left">
        <span className="text-xl md:text-2xl font-black italic tracking-wide bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 bg-clip-text text-transparent font-sans">
          BE A BRAND
        </span>
        {showTagline && (
          <span className="text-[9px] md:text-[10px] font-semibold italic tracking-[0.18em] text-neutral-500 mt-0.5 uppercase font-serif">
            {taglineText}
          </span>
        )}
      </div>
    </div>
  );
};

// Color hex to name helper
const getColorName = (hex: string) => {
  const hexLower = hex.toLowerCase();
  if (hexLower === "#6b1724") return "Burgundy Maroon";
  if (hexLower === "#e8dcc4") return "Alabaster Beige";
  if (hexLower === "#1a1a1a" || hexLower === "#000000" || hexLower === "#2d2d2d") return "Slate Charcoal";
  if (hexLower === "#faf9f6") return "Off White";
  if (hexLower === "#5c5446") return "British Khaki";
  if (hexLower === "#ddd3be") return "Golden Amber";
  return hex;
};

// Mock Products Database
interface Product {
  id: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  featuredImage: string;
  secondaryImage: string;
  collection: "men" | "women" | "accessories";
  description: string;
  badge?: string;
  colors: string[];
  sizes: string[];
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-waffle-polo",
    title: "PREMIUM WAFFLE-KNIT POLO - MAROON",
    price: 10900,
    compareAtPrice: 12900,
    featuredImage: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
    collection: "men",
    description: "Masterfully knitted from 100% premium combed cotton, this heavy-weight (250-260 GSM) waffle-textured polo is a signature of modern quiet luxury. Designed with a custom-milled brass half-zipper collar, structured rib cuffs, and a flexible rib-knit waistband, it holds an impeccable architectural shape while remaining highly breathable. Pre-shrunk for premium tactile longevity.",
    badge: "NEW ARRIVAL",
    colors: ["#6B1724", "#1a1a1a", "#FAF9F6"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: "prod-trench",
    title: "L'ART DE VIVRE SILK TRENCH",
    price: 42500,
    compareAtPrice: 55000,
    featuredImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
    collection: "women",
    description: "Crafted from fluid lightweight Italian satin-finish silk. This unstructured silhouette features an elegant drape, custom double-breasted beige horn buttons, and functional side welt pockets. Designed for fluid movement.",
    badge: "SEASON EXCLUSIVE",
    colors: ["#E8DCC4", "#1a1a1a", "#FAF9F6"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "prod-wool-suit",
    title: "STRUCTURED DOUBLE WOOL BLAZER",
    price: 68000,
    featuredImage: "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    collection: "men",
    description: "Tailored to perfection from heavy double-woven British wool. Sharp architectural padded shoulders, peak lapels, and a bespoke canvas inner-lining that forms to your body with wear. Quiet strength redefined.",
    badge: "HERITAGE SPEC",
    colors: ["#2d2d2d", "#5C5446", "#1a1a1a"],
    sizes: ["48", "50", "52", "54"]
  },
  {
    id: "prod-silk-shirt",
    title: "GEOMETRIC COLLAR SILK BLOUSE",
    price: 28500,
    featuredImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    collection: "women",
    description: "A luxury minimal silk-crepe blouse detailed with an elongated geometric pointed collar and concealed button placket. Elegant French cuffs and subtle back box pleating for a fluid drape.",
    colors: ["#FAF9F6", "#E8DCC4", "#1a1a1a"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "prod-cashmere-crew",
    title: "COMPACT LORO CASHMERE CREW",
    price: 36000,
    featuredImage: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800&auto=format&fit=crop",
    collection: "men",
    description: "Finely spun 12-gauge Italian cashmere. Exceptionally soft, lightweight yet thermally insulating. Finished with delicate hand-linked shoulder seams and minimalist ribbed hems.",
    badge: "BESTSELLER",
    colors: ["#E8DCC4", "#5C5446", "#000000"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "prod-leather-bag",
    title: "BESPOKE CALFSKIN TOTE BAG",
    price: 84000,
    featuredImage: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800&auto=format&fit=crop",
    collection: "accessories",
    description: "Handcrafted in Florence from full-grain vegetable-tanned calfskin. Features a raw suede interior, solid brass solid hardware, and an embossed inner serial number. Fits up to a 16-inch workspace laptop.",
    colors: ["#5C5446", "#1a1a1a"],
    sizes: ["ONESIZE"]
  },
  {
    id: "prod-amber-perfume",
    title: "AMBRE ET SOIE PRIVATE EXTRACT",
    price: 18500,
    featuredImage: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
    collection: "accessories",
    description: "A rich olfactory signature of Baltic golden amber, luxurious fluid silk accord, raw patchouli, and clean white cedarwood. Produced in a limited concentration of only 300 hand-numbered flacons.",
    colors: ["#DDD3BE"],
    sizes: ["50ML"]
  }
];

interface CartItem {
  product: Product;
  quantity: number;
  color: string;
  size: string;
}

export default function App() {
  // Navigation & Page routing simulation
  const [activePage, setActivePage] = useState<"home" | "shop" | "product" | "story" | "journal" | "contact" | "account">("home");
  const [selectedProduct, setSelectedProduct] = useState<Product>(MOCK_PRODUCTS[0]);
  
  // Customizer State
  const [announcementText, setAnnouncementText] = useState("Complimentary Shipping on Orders above ₹2,000 | Worldwide Premium Delivery");
  const [announcementBg, setAnnouncementBg] = useState("#000000");
  const [announcementTextCol, setAnnouncementTextCol] = useState("#ffffff");
  const [heroHeading, setHeroHeading] = useState("BE YOUR OWN BRAND");
  const [heroSubtitle, setHeroSubtitle] = useState("PREMIUM AUTUMN / WINTER '26");
  const [brandText, setBrandText] = useState("BAB");
  const [accentBeige, setAccentBeige] = useState("#FAF9F6");
  const [customBorderRadius, setCustomBorderRadius] = useState(6);
  
  // Brand Logo & Dynamic Image Customizer States
  const [logoStyle, setLogoStyle] = useState<"graphic" | "text">("graphic");
  const [logoTagline, setLogoTagline] = useState("An Answer For You");
  const [activeDetailImg, setActiveDetailImg] = useState<string>("");
  
  // App UI Interactive State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  
  // Selected product details customization in view
  const [activeDetailColor, setActiveDetailColor] = useState("");
  const [activeDetailSize, setActiveDetailSize] = useState("");
  const [activeDetailQty, setActiveDetailQty] = useState(1);
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>("description");
  
  // Customizer sidebar toggle vs Code explorer toggle
  const [panelOpen, setPanelOpen] = useState(true);
  const [panelTab, setPanelTab] = useState<"customizer" | "code">("customizer");
  const [selectedCodeFile, setSelectedCodeFile] = useState<string>("theme_liquid");

  // Filter & Sort state on Shop Collection page
  const [shopFilterCollection, setShopFilterCollection] = useState<string>("all");
  const [shopSort, setShopSort] = useState<string>("default");

  // Account form sub-state
  const [isRegisterForm, setIsRegisterForm] = useState(false);

  // Auto-scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev === 0 ? 1 : 0));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Update default selected product swatches when selectedProduct changes
  useEffect(() => {
    setActiveDetailColor(selectedProduct.colors[0]);
    setActiveDetailSize(selectedProduct.sizes[0]);
    setActiveDetailQty(1);
    setActiveDetailImg(selectedProduct.featuredImage);
  }, [selectedProduct]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  const handleAddToCart = (product: Product, size: string, color: string, qty: number) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.product.id === product.id && item.color === color && item.size === size
    );
    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += qty;
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { product, quantity: qty, color, size }]);
    }
    setIsCartOpen(true);
    showToast(`Added ${qty} × ${product.title} to your Shopping Bag.`);
  };

  const handleUpdateCartQty = (index: number, change: number) => {
    const updated = [...cartItems];
    const newQty = updated[index].quantity + change;
    if (newQty <= 0) {
      updated.splice(index, 1);
    } else {
      updated[index].quantity = newQty;
    }
    setCartItems(updated);
  };

  const handleRemoveCartItem = (index: number) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
    showToast("Removed piece from Shopping Bag.");
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Search filter
  const filteredSearchProducts = MOCK_PRODUCTS.filter((prod) =>
    prod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prod.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Shop page filters
  const displayedShopProducts = MOCK_PRODUCTS.filter((prod) => {
    if (shopFilterCollection === "all") return true;
    return prod.collection === shopFilterCollection;
  }).sort((a, b) => {
    if (shopSort === "price-asc") return a.price - b.price;
    if (shopSort === "price-desc") return b.price - a.price;
    return 0; // Default Unsorted
  });

  const handleDownloadFile = (fileName: string, content: string) => {
    const element = document.createElement("a");
    const file = new Blob([content], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = fileName;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast(`Successfully downloaded ${fileName}`);
  };

  const handleCopyCode = (content: string) => {
    navigator.clipboard.writeText(content);
    showToast("Copied Shopify Code to Clipboard.");
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F5F2EB] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      
      {/* Visual Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 text-white text-xs tracking-widest uppercase py-3 px-6 rounded-md shadow-lg border border-neutral-800 flex items-center space-x-3 transition-all duration-300 animate-bounce">
          <Sparkles size={14} className="text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* LEFT SIDE: PRE-RENDERING SHOP SITE VISUALS */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-hidden bg-white shadow-2xl transition-all duration-300">
        
        {/* Toggle Customizer Drawer Pill */}
        <button 
          onClick={() => setPanelOpen(!panelOpen)}
          className="fixed bottom-6 right-6 lg:right-auto lg:left-6 z-40 bg-neutral-900 hover:bg-neutral-800 text-white text-[11px] tracking-widest font-medium uppercase py-3 px-5 rounded-full shadow-2xl flex items-center space-x-2 border border-neutral-700 transition-all cursor-pointer"
          style={{ borderRadius: `${customBorderRadius}px` }}
        >
          {panelOpen ? <Eye size={13} /> : <Settings size={13} className="animate-spin" />}
          <span>{panelOpen ? "Full Web View" : "Shopify Editor & Code"}</span>
        </button>

        {/* 1. Announcement Bar */}
        <div 
          className="w-full text-center py-2.5 px-4 text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 relative z-30 flex items-center justify-center space-x-4 border-b border-black/5"
          style={{ backgroundColor: announcementBg, color: announcementTextCol }}
        >
          <span>{announcementText}</span>
        </div>

        {/* 2. Main Navigation Header */}
        <header className={`w-full z-20 transition-all duration-300 border-b border-neutral-100 ${
          activePage === "home" ? "absolute top-[40px] left-0 bg-transparent" : "relative bg-white"
        }`}>
          <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
            
            {/* Logo area */}
            <div className="flex-1 md:flex-initial">
              <button 
                onClick={() => setActivePage("home")} 
                className="hover:opacity-80 transition-all text-neutral-900"
              >
                {logoStyle === "graphic" ? (
                  <BrandLogo taglineText={logoTagline} />
                ) : (
                  <span className="font-serif text-2xl tracking-[0.25em] font-medium uppercase text-neutral-900">
                    {brandText}
                  </span>
                )}
              </button>
            </div>

            {/* Desktop Center Navigation Links */}
            <nav className="hidden md:flex flex-1 justify-center">
              <ul className="flex space-x-10 items-center">
                <li>
                  <button 
                    onClick={() => setActivePage("home")} 
                    className={`text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 relative pb-1 ${
                      activePage === "home" ? "text-neutral-900 font-bold border-b border-neutral-900" : "text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      setShopFilterCollection("all");
                      setActivePage("shop");
                    }} 
                    className={`text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 relative pb-1 ${
                      activePage === "shop" ? "text-neutral-900 font-bold border-b border-neutral-900" : "text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    Shop
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActivePage("story")} 
                    className={`text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 relative pb-1 ${
                      activePage === "story" ? "text-neutral-900 font-bold border-b border-neutral-900" : "text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActivePage("journal")} 
                    className={`text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 relative pb-1 ${
                      activePage === "journal" ? "text-neutral-900 font-bold border-b border-neutral-900" : "text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    Journal
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActivePage("contact")} 
                    className={`text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 relative pb-1 ${
                      activePage === "contact" ? "text-neutral-900 font-bold border-b border-neutral-900" : "text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </nav>

            {/* Utility Icons Bar */}
            <div className="flex items-center space-x-6 text-neutral-800">
              <button onClick={() => setIsSearchOpen(true)} className="hover:scale-105 transition-transform" aria-label="Search">
                <Search size={18} />
              </button>
              
              <button onClick={() => setActivePage("account")} className="hover:scale-105 transition-transform" aria-label="User account">
                <User size={18} />
              </button>

              <button 
                onClick={() => setIsCartOpen(true)} 
                className="relative hover:scale-105 transition-transform flex items-center" 
                aria-label="Cart"
              >
                <ShoppingBag size={18} />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                    {totalCartCount}
                  </span>
                )}
              </button>

              {/* Mobile hamburger menu toggle */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className="md:hidden block hover:scale-105 transition-transform"
                aria-label="Hamburger menu"
              >
                <Menu size={20} />
              </button>
            </div>

          </div>
        </header>

        {/* 3. Sliding Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 md:hidden flex justify-end">
            <div className="w-[300px] h-full bg-white p-8 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-12">
                  {logoStyle === "graphic" ? (
                    <BrandLogo taglineText={logoTagline} height={30} />
                  ) : (
                    <span className="font-serif text-xl tracking-widest uppercase font-semibold text-neutral-800">{brandText}</span>
                  )}
                  <button onClick={() => setIsMobileMenuOpen(false)}>
                    <X size={20} />
                  </button>
                </div>
                <ul className="space-y-6 text-left">
                  <li>
                    <button 
                      onClick={() => { setActivePage("home"); setIsMobileMenuOpen(false); }}
                      className="font-serif text-xl uppercase tracking-wider text-neutral-800 hover:text-black block w-full text-left"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => { setShopFilterCollection("all"); setActivePage("shop"); setIsMobileMenuOpen(false); }}
                      className="font-serif text-xl uppercase tracking-wider text-neutral-800 hover:text-black block w-full text-left"
                    >
                      Shop Collection
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => { setActivePage("story"); setIsMobileMenuOpen(false); }}
                      className="font-serif text-xl uppercase tracking-wider text-neutral-800 hover:text-black block w-full text-left"
                    >
                      Our Story
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => { setActivePage("journal"); setIsMobileMenuOpen(false); }}
                      className="font-serif text-xl uppercase tracking-wider text-neutral-800 hover:text-black block w-full text-left"
                    >
                      Journal Articles
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => { setActivePage("contact"); setIsMobileMenuOpen(false); }}
                      className="font-serif text-xl uppercase tracking-wider text-neutral-800 hover:text-black block w-full text-left"
                    >
                      Contact Boutique
                    </button>
                  </li>
                </ul>
              </div>

              <div className="border-t border-neutral-100 pt-8">
                <p className="text-[10px] tracking-widest text-neutral-400 uppercase mb-4">Quiet luxury standards</p>
                <div className="flex space-x-4 text-neutral-500">
                  <Instagram size={18} />
                  <Facebook size={18} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. Sliding Cart Drawer (Right Side) */}
        {isCartOpen && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex justify-end">
            <div className="absolute inset-0" onClick={() => setIsCartOpen(false)}></div>
            <div className="w-full max-w-[460px] h-full bg-white z-10 flex flex-col shadow-2xl relative">
              
              <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                <h3 className="font-serif text-lg tracking-widest uppercase font-medium text-neutral-900">
                  Shopping Bag ({totalCartCount})
                </h3>
                <button onClick={() => setIsCartOpen(false)} className="p-1 hover:scale-105 transition-transform">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center h-full space-y-4 py-20">
                    <ShoppingBag size={48} className="text-neutral-300 stroke-[1]" />
                    <h4 className="font-serif text-sm tracking-wider uppercase text-neutral-800">Your bag is empty</h4>
                    <p className="text-xs text-neutral-500 font-light max-w-[260px] leading-relaxed">
                      Tailor your authority. Explore our minimalist garments and curate your custom capsule.
                    </p>
                    <button 
                      onClick={() => { setIsCartOpen(false); setActivePage("shop"); }}
                      className="bg-neutral-900 text-white text-[11px] tracking-widest uppercase font-semibold py-3 px-6 hover:bg-neutral-800 transition-all"
                      style={{ borderRadius: `${customBorderRadius}px` }}
                    >
                      Browse Suiting
                    </button>
                  </div>
                ) : (
                  cartItems.map((item, idx) => (
                    <div key={idx} className="flex space-x-4 border-b border-neutral-100 pb-6">
                      <div className="w-20 aspect-[3/4] bg-neutral-100 rounded overflow-hidden flex-shrink-0">
                        <img src={item.product.featuredImage} alt={item.product.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-sans font-medium text-[11px] tracking-wider uppercase text-neutral-900 max-w-[180px]">
                              {item.product.title}
                            </h4>
                            <button onClick={() => handleRemoveCartItem(idx)} className="text-neutral-400 hover:text-black">
                              <X size={14} />
                            </button>
                          </div>
                          <span className="text-[9px] tracking-widest text-neutral-400 uppercase mt-1 block">
                            Size: {item.size} / Color: 
                            <span className="inline-block w-2.5 h-2.5 rounded-full border border-neutral-300 ml-1.5 align-middle" style={{ backgroundColor: item.color }}></span>
                          </span>
                        </div>
                        <div className="flex justify-between items-center mt-3">
                          <div className="flex items-center border border-neutral-200 rounded">
                            <button onClick={() => handleUpdateCartQty(idx, -1)} className="px-2.5 py-1 text-neutral-500 hover:text-black">-</button>
                            <span className="text-xs px-2">{item.quantity}</span>
                            <button onClick={() => handleUpdateCartQty(idx, 1)} className="px-2.5 py-1 text-neutral-500 hover:text-black">+</button>
                          </div>
                          <span className="font-sans text-xs font-semibold text-neutral-900">
                            ₹{(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="p-6 border-t border-neutral-100 bg-neutral-50">
                  <div className="flex justify-between mb-4">
                    <span className="text-xs uppercase tracking-widest font-medium text-neutral-500">Subtotal</span>
                    <span className="text-base font-semibold text-neutral-900">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 font-light leading-relaxed mb-6">
                    Duties, taxes, and complimentary luxury shipping calculated at secure checkout.
                  </p>
                  <div className="space-y-3">
                    <button 
                      onClick={() => showToast("Proceeding to Shopify secure checkout simulation...")}
                      className="w-full bg-neutral-900 hover:bg-neutral-800 text-white text-[11px] tracking-widest uppercase font-semibold py-4 hover:opacity-90 transition-all text-center"
                      style={{ borderRadius: `${customBorderRadius}px` }}
                    >
                      PROCEED TO SECURE CHECKOUT
                    </button>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="w-full border border-neutral-200 bg-white text-neutral-900 text-[11px] tracking-widest uppercase font-semibold py-4 hover:bg-neutral-50 transition-all"
                      style={{ borderRadius: `${customBorderRadius}px` }}
                    >
                      CONTINUE SHOPPING
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* 5. Predictive Search Overlay Modal */}
        {isSearchOpen && (
          <div className="fixed inset-0 bg-white z-50 flex flex-col">
            <div className="p-6 border-b border-neutral-100 flex justify-between items-center">
              <span className="font-serif text-[11px] tracking-widest text-neutral-400 uppercase">BAB - PREDICTIVE DISCOVERY</span>
              <button onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }} className="p-3 text-black">
                <X size={20} />
              </button>
            </div>
            
            <div className="py-12 border-b border-neutral-100">
              <div className="max-w-4xl mx-auto px-6 w-full">
                <div className="flex items-center border-b border-neutral-900 pb-4">
                  <Search size={22} className="text-neutral-400 mr-4" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search silk trench, suit, cashmere, tote..."
                    className="w-full bg-transparent border-none text-xl md:text-3xl font-serif text-black focus:outline-none placeholder-neutral-300 uppercase tracking-wide"
                    autoFocus
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-12 bg-[#FAF9F6]">
              <div className="max-w-4xl mx-auto px-6 w-full">
                {searchQuery ? (
                  <div>
                    <h3 className="text-[10px] tracking-widest uppercase text-neutral-400 mb-6">Search Results for "{searchQuery}" ({filteredSearchProducts.length})</h3>
                    {filteredSearchProducts.length === 0 ? (
                      <p className="text-sm font-light text-neutral-500">No items found matching your suiting criteria.</p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filteredSearchProducts.map((prod) => (
                          <div 
                            key={prod.id} 
                            onClick={() => { setSelectedProduct(prod); setActivePage("product"); setIsSearchOpen(false); }}
                            className="flex space-x-4 p-4 bg-white border border-neutral-100 rounded-md cursor-pointer hover:border-neutral-400 transition-all"
                            style={{ borderRadius: `${customBorderRadius}px` }}
                          >
                            <img src={prod.featuredImage} alt={prod.title} className="w-16 h-20 object-cover rounded" />
                            <div>
                              <h4 className="font-serif text-sm uppercase tracking-wide text-black mb-1">{prod.title}</h4>
                              <p className="text-xs text-neutral-500 line-clamp-1 font-light">{prod.description}</p>
                              <span className="text-xs font-semibold text-neutral-900 mt-2 block">₹{prod.price.toLocaleString()}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                      <h3 className="text-[10px] tracking-widest uppercase text-neutral-400 mb-6">Suggested Discoveries</h3>
                      <ul className="space-y-4 font-serif text-lg text-black">
                        <li>
                          <button onClick={() => setSearchQuery("trench")} className="hover:underline hover:text-neutral-500">L'ART DE VIVRE SILK TRENCH</button>
                        </li>
                        <li>
                          <button onClick={() => setSearchQuery("suit")} className="hover:underline hover:text-neutral-500">STRUCTURED DOUBLE WOOL BLAZER</button>
                        </li>
                        <li>
                          <button onClick={() => setSearchQuery("silk")} className="hover:underline hover:text-neutral-500">GEOMETRIC COLLAR SILK BLOUSE</button>
                        </li>
                        <li>
                          <button onClick={() => setSearchQuery("cashmere")} className="hover:underline hover:text-neutral-500">COMPACT LORO CASHMERE CREW</button>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-[10px] tracking-widest uppercase text-neutral-400 mb-6">Popular Collections</h3>
                      <div className="grid grid-cols-3 gap-3">
                        <div onClick={() => { setShopFilterCollection("men"); setActivePage("shop"); setIsSearchOpen(false); }} className="text-center cursor-pointer group">
                          <div className="aspect-[3/4] bg-neutral-100 rounded overflow-hidden mb-2">
                            <img src="https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=150" alt="Men" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          </div>
                          <span className="text-[9px] tracking-widest font-medium uppercase text-neutral-800">Mens</span>
                        </div>
                        <div onClick={() => { setShopFilterCollection("women"); setActivePage("shop"); setIsSearchOpen(false); }} className="text-center cursor-pointer group">
                          <div className="aspect-[3/4] bg-neutral-100 rounded overflow-hidden mb-2">
                            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150" alt="Women" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          </div>
                          <span className="text-[9px] tracking-widest font-medium uppercase text-neutral-800">Womens</span>
                        </div>
                        <div onClick={() => { setShopFilterCollection("accessories"); setActivePage("shop"); setIsSearchOpen(false); }} className="text-center cursor-pointer group">
                          <div className="aspect-[3/4] bg-neutral-100 rounded overflow-hidden mb-2">
                            <img src="https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=150" alt="Accessories" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          </div>
                          <span className="text-[9px] tracking-widest font-medium uppercase text-neutral-800">Accs</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 6. MAIN RENDERED BODY PAGES */}
        <div className="flex-1">
          
          {/* A. HOME PAGE */}
          {activePage === "home" && (
            <div>
              {/* SECTION 1: Editorial Split Screen Hero */}
              <section className="min-h-screen flex items-center pt-24 pb-12 relative overflow-hidden" style={{ backgroundColor: accentBeige }}>
                <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
                  
                  {/* Left Column Text */}
                  <div className="lg:col-span-7 text-left space-y-6">
                    <span className="text-[10px] tracking-[0.25em] font-bold text-[#5C5446] uppercase block animate-pulse">
                      {heroSubtitle}
                    </span>
                    <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl font-light text-neutral-900 leading-[1.05] tracking-wide uppercase">
                      {heroHeading}
                    </h1>
                    <p className="font-sans text-neutral-600 font-light text-sm md:text-base leading-relaxed max-w-xl">
                      A curated collection of modern suiting, wool outerwear, and fluid silk garments. 
                      Designed with uncompromising standards for those who represent quiet authority.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-2">
                      <button 
                        onClick={() => setActivePage("shop")}
                        className="bg-neutral-900 text-white text-[11px] tracking-widest uppercase font-semibold py-4 px-8 hover:bg-[#DDD3BE] hover:text-black transition-all"
                        style={{ borderRadius: `${customBorderRadius}px` }}
                      >
                        Explore Pieces
                      </button>
                      <button 
                        onClick={() => setActivePage("story")}
                        className="border border-neutral-900 bg-transparent text-neutral-900 text-[11px] tracking-widest uppercase font-semibold py-4 px-8 hover:bg-neutral-900 hover:text-white transition-all"
                        style={{ borderRadius: `${customBorderRadius}px` }}
                      >
                        Our Story
                      </button>
                    </div>
                  </div>

                  {/* Right Column Portrait */}
                  <div className="lg:col-span-5 relative w-full aspect-[4/5] rounded-md overflow-hidden group shadow-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
                      alt="BAB Premium Fashion Model" 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                  </div>

                </div>
              </section>

              {/* SECTION 2: Brand Promises (4 Pillar Cards) */}
              <section className="py-24 bg-white border-b border-neutral-100 text-center">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                  <div className="max-w-2xl mx-auto mb-16">
                    <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-black">THE BRAND STANDARDS</h2>
                    <p className="font-sans text-xs text-neutral-500 uppercase tracking-widest mt-2">Quiet Luxury, Uncompromising Value</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                      {
                        title: "PREMIUM QUALITY",
                        desc: "Meticulously crafted from Italian silks and luxury long-staple Egyptian cottons. Designed to maintain elegance.",
                        icon: "quality"
                      },
                      {
                        title: "ACCESSIBLE PRICE",
                        desc: "By cutting intermediate retail markups, we offer raw, authentic luxury fabric sourcing at transparent costs.",
                        icon: "price"
                      },
                      {
                        title: "TIMELESS DESIGN",
                        desc: "Monochrome palettes and structural silhouettes designed to outlast fast-paced fashion trends.",
                        icon: "design"
                      },
                      {
                        title: "BUILT TO LAST",
                        desc: "Reinforced seam margins, heavy fabric weaves, and exquisite finishing tailored to be heirloom assets.",
                        icon: "longevity"
                      }
                    ].map((promise, index) => (
                      <div key={index} className="flex flex-col items-center p-6 border border-neutral-100 rounded-md hover:border-neutral-900 group transition-all duration-500" style={{ borderRadius: `${customBorderRadius}px` }}>
                        <div className="w-14 h-14 bg-neutral-50 group-hover:bg-neutral-900 group-hover:text-white rounded-full flex items-center justify-center text-neutral-800 mb-6 transition-all duration-300">
                          {promise.icon === "quality" && <Sparkles size={20} />}
                          {promise.icon === "price" && <ShoppingBag size={20} />}
                          {promise.icon === "design" && <SlidersHorizontal size={20} />}
                          {promise.icon === "longevity" && <Info size={20} />}
                        </div>
                        <h3 className="font-sans font-medium text-xs tracking-widest uppercase text-black mb-3">{promise.title}</h3>
                        <p className="text-neutral-500 text-xs leading-relaxed max-w-xs font-light">{promise.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION 3: Featured Product */}
              <section className="py-24 bg-white border-b border-neutral-100">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    
                    {/* Left image gallery mock */}
                    <div 
                      onClick={() => { setSelectedProduct(MOCK_PRODUCTS[0]); setActivePage("product"); }}
                      className="relative rounded-md overflow-hidden aspect-[4/5] shadow-sm cursor-pointer group"
                      style={{ borderRadius: `${customBorderRadius}px` }}
                    >
                      <img 
                        src={MOCK_PRODUCTS[0].featuredImage} 
                        alt="Featured luxury item" 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
                      />
                      <span className="absolute top-4 left-4 bg-black text-white text-[9px] tracking-widest uppercase py-1.5 px-3 rounded">
                        FEATURED DESIGN
                      </span>
                    </div>

                    {/* Right details */}
                    <div className="space-y-6 text-left">
                      <span className="text-[10px] tracking-widest text-neutral-400 font-bold uppercase">SEASON EXCLUSIVE</span>
                      <h2 className="font-serif text-3xl md:text-5xl tracking-wide uppercase text-black leading-tight">
                        {MOCK_PRODUCTS[0].title}
                      </h2>
                      <div className="text-lg font-light text-neutral-800 border-b border-neutral-100 pb-4">
                        ₹{MOCK_PRODUCTS[0].price.toLocaleString()}
                        <span className="text-sm text-neutral-400 line-through ml-3 font-light">
                          ₹{MOCK_PRODUCTS[0].compareAtPrice?.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-neutral-600 text-sm leading-relaxed font-light">
                        {MOCK_PRODUCTS[0].description}
                      </p>

                      {/* Swatch variants simulation */}
                      <div className="space-y-4 pt-2">
                        <div>
                          <span className="text-[10px] tracking-widest font-bold uppercase text-black block mb-2">Color Swatch</span>
                          <div className="flex space-x-3">
                            {MOCK_PRODUCTS[0].colors.map((col, cIdx) => (
                              <button 
                                key={cIdx}
                                className={`w-6 h-6 rounded-full border flex items-center justify-center hover:scale-110 transition-transform ${
                                  cIdx === 0 ? "border-black scale-110" : "border-transparent"
                                }`}
                              >
                                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: col }}></span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] tracking-widest font-bold uppercase text-black block mb-2">Select Size</span>
                          <div className="flex space-x-2">
                            {MOCK_PRODUCTS[0].sizes.map((sz, sIdx) => (
                              <button 
                                key={sIdx}
                                className={`border text-xs px-3 py-1.5 rounded transition-all ${
                                  sIdx === 0 ? "border-black bg-black text-white" : "border-neutral-200 text-neutral-500 hover:border-black hover:text-black"
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Checkout Action Button */}
                      <div className="pt-4 flex space-x-4">
                        <button 
                          onClick={() => handleAddToCart(MOCK_PRODUCTS[0], MOCK_PRODUCTS[0].sizes[0], MOCK_PRODUCTS[0].colors[0], 1)}
                          className="flex-1 bg-neutral-900 hover:bg-neutral-800 text-white text-[11px] tracking-widest uppercase font-semibold py-4"
                          style={{ borderRadius: `${customBorderRadius}px` }}
                        >
                          ADD TO CART
                        </button>
                        <button 
                          onClick={() => { setSelectedProduct(MOCK_PRODUCTS[0]); setActivePage("product"); }}
                          className="border border-neutral-900 text-neutral-900 text-[11px] tracking-widest uppercase font-semibold py-4 px-6 hover:bg-neutral-900 hover:text-white transition-all"
                          style={{ borderRadius: `${customBorderRadius}px` }}
                        >
                          Full Details
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              </section>

              {/* SECTION 4: Our Story (Editorial split) */}
              <section className="py-24 bg-[#FAF9F6] border-b border-neutral-100">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
                    
                    {/* Image Left */}
                    <div className="lg:col-span-5 relative aspect-[3/4] rounded-md overflow-hidden group shadow-sm">
                      <img 
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop" 
                        alt="Tailoring Heritage story image" 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
                      />
                    </div>

                    {/* Text Right */}
                    <div className="lg:col-span-7 space-y-6 text-left">
                      <span className="text-[10px] tracking-widest text-neutral-400 font-bold uppercase">HERITAGE & CRAFT</span>
                      <h2 className="font-serif text-3xl md:text-5xl tracking-wide uppercase text-black leading-tight">
                        THE ARCHITECTURE OF QUIET LUXURY
                      </h2>
                      <p className="text-neutral-600 text-sm md:text-base leading-relaxed font-light">
                        BAB is founded upon the principle of self-actualization. We believe you should not wear a brand to define your identity — you should be your own brand. Our garments feature zero loud logos, letting our master-crafted Italian fabrics, precise geometric lines, and bespoke fits assert your authority. We design for the quiet creators of the modern world.
                      </p>
                      <button 
                        onClick={() => setActivePage("story")}
                        className="border-b border-black text-black text-[11px] tracking-widest uppercase font-semibold pb-1.5 hover:text-neutral-500 hover:border-neutral-300 transition-all"
                      >
                        Read Our Manifesto
                      </button>
                    </div>

                  </div>
                </div>
              </section>

              {/* SECTION 5: Collections Trio */}
              <section className="py-24 bg-white border-b border-neutral-100">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                  <div className="max-w-2xl mx-auto mb-16 text-center">
                    <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-black">CURATED CATEGORIES</h2>
                    <p className="font-sans text-xs text-neutral-500 uppercase tracking-widest mt-2">Precision-Crafted Wardrobes</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      {
                        title: "MEN",
                        image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1000&auto=format&fit=crop",
                        tag: "men"
                      },
                      {
                        title: "WOMEN",
                        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
                        tag: "women"
                      },
                      {
                        title: "ACCESSORIES",
                        image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=1000&auto=format&fit=crop",
                        tag: "accessories"
                      }
                    ].map((col, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => {
                          setShopFilterCollection(col.tag);
                          setActivePage("shop");
                        }}
                        className="relative rounded-md overflow-hidden aspect-[3/4] group cursor-pointer shadow-md"
                        style={{ borderRadius: `${customBorderRadius}px` }}
                      >
                        <img 
                          src={col.image} 
                          alt={col.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
                        <div className="absolute bottom-6 left-6 text-white text-left">
                          <h3 className="font-serif text-2xl tracking-widest uppercase font-light mb-1">{col.title}</h3>
                          <span className="text-[10px] tracking-widest uppercase font-medium text-neutral-300 flex items-center space-x-1 hover:text-white transition-colors">
                            <span>Shop Pieces</span>
                            <ChevronRight size={12} />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION 6: Lifestyle Lookbook Bento Spread */}
              <section className="py-24 bg-[#FAF9F6]">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                  <div className="max-w-2xl mx-auto mb-16 text-center">
                    <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-black">THE EDITORIAL SERIES</h2>
                    <p className="font-sans text-xs text-neutral-500 uppercase tracking-widest mt-2">In-situ details from Lookbook III</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="aspect-[4/5] rounded-md overflow-hidden group shadow-sm relative">
                      <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" alt="lookbook-1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white text-left">
                        <h4 className="font-serif text-lg tracking-wide uppercase mb-1">THE WOOL DRAWER</h4>
                        <span className="text-[10px] tracking-widest uppercase">Detail AW26</span>
                      </div>
                    </div>
                    <div className="aspect-[4/5] rounded-md overflow-hidden group shadow-sm relative">
                      <img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=800&auto=format&fit=crop" alt="lookbook-2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white text-left">
                        <h4 className="font-serif text-lg tracking-wide uppercase mb-1">UNIFIED SILHOUETTES</h4>
                        <span className="text-[10px] tracking-widest uppercase">Detail AW26</span>
                      </div>
                    </div>
                    <div className="md:col-span-2 aspect-[16/9] rounded-md overflow-hidden group shadow-sm relative">
                      <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop" alt="lookbook-3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white text-left">
                        <h4 className="font-serif text-xl tracking-wide uppercase mb-1">CONTEMPORARY HERITAGE WORKROOMS</h4>
                        <span className="text-[10px] tracking-widest uppercase">Studio view</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION 7: Testimonials quote carousel slider */}
              <section className="py-24 bg-white border-b border-neutral-100 text-center">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                  <div className="max-w-2xl mx-auto mb-12">
                    <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-black">THE EXPERIENCES</h2>
                    <p className="font-sans text-xs text-neutral-500 uppercase tracking-widest mt-2">Shared Authority in Our Craft</p>
                  </div>
                  
                  <div className="max-w-3xl mx-auto min-h-[180px] flex flex-col items-center justify-center">
                    {activeTestimonial === 0 ? (
                      <div className="space-y-6 transition-all duration-500 animate-fadeIn">
                        <div className="flex justify-center space-x-1 text-amber-500">
                          <Star size={14} fill="currentColor" />
                          <Star size={14} fill="currentColor" />
                          <Star size={14} fill="currentColor" />
                          <Star size={14} fill="currentColor" />
                          <Star size={14} fill="currentColor" />
                        </div>
                        <p className="font-serif italic text-lg sm:text-2xl text-black leading-relaxed">
                          "The quality of the Structured Blazer surpasses any designer label I have owned in the last ten years. Meticulous linings, clean borders, and heavy fabrics that make you feel truly expensive."
                        </p>
                        <div className="flex items-center justify-center space-x-2 text-xs">
                          <span className="font-sans font-medium uppercase tracking-widest">ALEXANDER V.</span>
                          <span className="text-neutral-400">/ Verified Purchase</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6 transition-all duration-500 animate-fadeIn">
                        <div className="flex justify-center space-x-1 text-amber-500">
                          <Star size={14} fill="currentColor" />
                          <Star size={14} fill="currentColor" />
                          <Star size={14} fill="currentColor" />
                          <Star size={14} fill="currentColor" />
                          <Star size={14} fill="currentColor" />
                        </div>
                        <p className="font-serif italic text-lg sm:text-2xl text-black leading-relaxed">
                          "Stunning drapes on the silk trenches! It is beautiful, quiet, heavy, and lets me feel like I am my own brand. Zero loud labeling is exactly what the luxury industry was missing."
                        </p>
                        <div className="flex items-center justify-center space-x-2 text-xs">
                          <span className="font-sans font-medium uppercase tracking-widest">DIANA M.</span>
                          <span className="text-neutral-400">/ Verified Purchase</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Manual pagination dots */}
                  <div className="flex justify-center space-x-3 mt-10">
                    <button 
                      onClick={() => setActiveTestimonial(0)} 
                      className={`w-2 h-2 rounded-full transition-all ${activeTestimonial === 0 ? "bg-black w-4" : "bg-neutral-300"}`}
                      aria-label="Testimonial 1"
                    />
                    <button 
                      onClick={() => setActiveTestimonial(1)} 
                      className={`w-2 h-2 rounded-full transition-all ${activeTestimonial === 1 ? "bg-black w-4" : "bg-neutral-300"}`}
                      aria-label="Testimonial 2"
                    />
                  </div>

                </div>
              </section>

              {/* SECTION 9: Luxury newsletter subscription form */}
              <section className="py-24 bg-[#FAF9F6]">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                  <div className="max-w-4xl mx-auto bg-white border border-neutral-100 rounded-md p-8 md:p-16 text-center space-y-6" style={{ borderRadius: `${customBorderRadius}px` }}>
                    <span className="text-[10px] tracking-[0.2em] font-semibold text-neutral-400 uppercase">MEMBER PRIVILEGES</span>
                    <h2 className="font-serif text-3xl md:text-5xl tracking-wide uppercase text-black">JOIN THE JOURNAL</h2>
                    <p className="text-neutral-500 text-xs md:text-sm font-light max-w-xl mx-auto leading-relaxed">
                      Receive early private access to bespoke capsule collections, invitation-only boutique launches, and journal articles on contemporary art and quiet tailoring.
                    </p>
                    
                    {newsletterSubscribed ? (
                      <div className="text-emerald-600 text-xs tracking-widest uppercase font-semibold py-4">
                        ✓ THANK YOU. YOU HAVE BEEN ADDED TO THE PRIVATE LIST.
                      </div>
                    ) : (
                      <form 
                        onSubmit={(e) => { e.preventDefault(); setNewsletterSubscribed(true); showToast("Added to private suiting list."); }}
                        className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3 pt-4"
                      >
                        <input 
                          type="email"
                          required
                          placeholder="YOUR EMAIL ADDRESS"
                          className="flex-1 bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black"
                        />
                        <button 
                          type="submit"
                          className="bg-neutral-900 text-white text-[10px] tracking-widest uppercase font-bold py-4 px-8 hover:bg-[#DDD3BE] hover:text-black transition-all"
                          style={{ borderRadius: `${customBorderRadius}px` }}
                        >
                          SUBSCRIBE
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </section>

            </div>
          )}

          {/* B. SHOP / COLLECTION GRID PAGE */}
          {activePage === "shop" && (
            <div className="py-16 bg-white">
              <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                
                {/* Header title */}
                <div className="text-left border-b border-neutral-100 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <h1 className="font-serif text-4xl uppercase tracking-wider text-black">
                      {shopFilterCollection === "all" ? "EXPLORE THE COLLECTION" : `${shopFilterCollection.toUpperCase()} CAPSULES`}
                    </h1>
                    <p className="text-neutral-400 text-xs uppercase tracking-widest mt-2">Precision garments designed to be your own brand</p>
                  </div>
                  
                  {/* Category Filter tabs */}
                  <div className="flex flex-wrap gap-2 text-xs">
                    <button 
                      onClick={() => setShopFilterCollection("all")}
                      className={`px-4 py-2 rounded-full tracking-widest uppercase transition-all ${
                        shopFilterCollection === "all" ? "bg-black text-white" : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                      }`}
                    >
                      All
                    </button>
                    <button 
                      onClick={() => setShopFilterCollection("men")}
                      className={`px-4 py-2 rounded-full tracking-widest uppercase transition-all ${
                        shopFilterCollection === "men" ? "bg-black text-white" : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                      }`}
                    >
                      Menswear
                    </button>
                    <button 
                      onClick={() => setShopFilterCollection("women")}
                      className={`px-4 py-2 rounded-full tracking-widest uppercase transition-all ${
                        shopFilterCollection === "women" ? "bg-black text-white" : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                      }`}
                    >
                      Womenswear
                    </button>
                    <button 
                      onClick={() => setShopFilterCollection("accessories")}
                      className={`px-4 py-2 rounded-full tracking-widest uppercase transition-all ${
                        shopFilterCollection === "accessories" ? "bg-black text-white" : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                      }`}
                    >
                      Accessories
                    </button>
                  </div>
                </div>

                {/* Filter and Sorting Header */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-[#FAF9F6] p-4 rounded-md mb-8 text-xs text-neutral-600 gap-4">
                  <div className="flex items-center space-x-2">
                    <SlidersHorizontal size={14} />
                    <span className="uppercase tracking-wider">Showing {displayedShopProducts.length} Premium Pieces</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="uppercase tracking-wider text-neutral-400">Sort by:</span>
                    <select 
                      value={shopSort}
                      onChange={(e) => setShopSort(e.target.value)}
                      className="bg-transparent border-none focus:outline-none uppercase tracking-widest font-semibold text-neutral-900 cursor-pointer"
                    >
                      <option value="default">Default Order</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                </div>

                {/* Collection Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {displayedShopProducts.map((prod) => (
                    <div 
                      key={prod.id}
                      className="group flex flex-col text-left"
                    >
                      {/* Image Frame */}
                      <div 
                        onClick={() => { setSelectedProduct(prod); setActivePage("product"); }}
                        className="relative aspect-[3/4] rounded-md overflow-hidden bg-neutral-50 shadow-sm cursor-pointer mb-4"
                        style={{ borderRadius: `${customBorderRadius}px` }}
                      >
                        {/* Featured Image */}
                        <img 
                          src={prod.featuredImage} 
                          alt={prod.title} 
                          className="w-full h-full object-cover object-center group-hover:opacity-0 transition-opacity duration-700 absolute inset-0 z-0"
                        />
                        {/* Hover Secondary Outfit Image */}
                        <img 
                          src={prod.secondaryImage} 
                          alt={`${prod.title} Alt`} 
                          className="w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 absolute inset-0 z-10"
                        />
                        
                        {prod.badge && (
                          <span className="absolute top-3 left-3 bg-black text-white text-[8px] tracking-widest uppercase py-1 px-2.5 rounded z-20">
                            {prod.badge}
                          </span>
                        )}

                        {/* Quick add overlays */}
                        <div className="absolute bottom-4 left-4 right-4 z-20 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(prod, prod.sizes[0], prod.colors[0], 1);
                            }}
                            className="w-full bg-white hover:bg-neutral-900 hover:text-white text-black text-[10px] tracking-widest uppercase font-bold py-3.5 shadow-md flex items-center justify-center space-x-1"
                            style={{ borderRadius: `${customBorderRadius}px` }}
                          >
                            <span>Quick Add (Size {prod.sizes[0]})</span>
                          </button>
                        </div>
                      </div>

                      {/* Product copy details */}
                      <div className="flex justify-between items-start">
                        <div 
                          onClick={() => { setSelectedProduct(prod); setActivePage("product"); }}
                          className="cursor-pointer flex-1 pr-4"
                        >
                          <h3 className="font-serif text-[13px] tracking-widest uppercase text-neutral-900 group-hover:opacity-80 transition-opacity">
                            {prod.title}
                          </h3>
                          <span className="text-[10px] text-neutral-400 font-light mt-1 block uppercase">
                            {prod.collection} capsule
                          </span>
                        </div>
                        <span className="font-sans text-xs font-semibold text-neutral-800">
                          ₹{prod.price.toLocaleString()}
                        </span>
                      </div>

                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center space-x-4 mt-20 border-t border-neutral-100 pt-8 text-xs text-neutral-400 uppercase tracking-widest font-semibold">
                  <button className="text-neutral-300 cursor-not-allowed">Prev</button>
                  <span className="text-black">1 of 1</span>
                  <button className="text-neutral-300 cursor-not-allowed">Next</button>
                </div>

              </div>
            </div>
          )}

          {/* C. PRODUCT PAGE DETAIL VIEW */}
          {activePage === "product" && (
            <div className="py-16 bg-white text-left">
              <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                
                {/* Back button */}
                <button 
                  onClick={() => setActivePage("shop")}
                  className="flex items-center space-x-2 text-[10px] tracking-widest text-neutral-400 hover:text-black uppercase font-bold mb-12"
                >
                  <Undo2 size={12} />
                  <span>Back to Collection</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                  
                  {/* Left: Interactive Image and thumbnails layout */}
                  <div className="lg:col-span-7 grid grid-cols-12 gap-4">
                    
                    {/* Vertically aligned thumbnail strip */}
                    <div className="col-span-2 space-y-3">
                      <button 
                        onClick={() => setActiveDetailImg(selectedProduct.featuredImage)}
                        className={`w-full text-left border rounded overflow-hidden aspect-[3/4] bg-neutral-50 cursor-pointer transition-all ${
                          (activeDetailImg === selectedProduct.featuredImage || !activeDetailImg) ? "border-neutral-950 scale-102" : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img src={selectedProduct.featuredImage} alt="Thumb 1" className="w-full h-full object-cover" />
                      </button>
                      <button 
                        onClick={() => setActiveDetailImg(selectedProduct.secondaryImage)}
                        className={`w-full text-left border rounded overflow-hidden aspect-[3/4] bg-neutral-50 cursor-pointer transition-all ${
                          activeDetailImg === selectedProduct.secondaryImage ? "border-neutral-950 scale-102" : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img src={selectedProduct.secondaryImage} alt="Thumb 2" className="w-full h-full object-cover" />
                      </button>
                    </div>

                    {/* Main model frame with zoom on hover effect */}
                    <div className="col-span-10 aspect-[3/4] rounded-md overflow-hidden bg-neutral-50 shadow-sm relative group" style={{ borderRadius: `${customBorderRadius}px` }}>
                      <img 
                        src={activeDetailImg || selectedProduct.featuredImage} 
                        alt={selectedProduct.title} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                      />
                    </div>

                  </div>

                  {/* Right Details selection column */}
                  <div className="lg:col-span-5 space-y-6">
                    {selectedProduct.badge && (
                      <span className="bg-black text-white text-[9px] tracking-widest uppercase py-1 px-3 rounded">
                        {selectedProduct.badge}
                      </span>
                    )}
                    
                    <h1 className="font-serif text-3xl md:text-5xl tracking-wide uppercase text-neutral-900 leading-tight">
                      {selectedProduct.title}
                    </h1>

                    <div className="text-xl font-light text-neutral-800 border-b border-neutral-100 pb-4 flex justify-between items-center">
                      <span>₹{selectedProduct.price.toLocaleString()}</span>
                      {selectedProduct.compareAtPrice && (
                        <span className="text-xs text-neutral-400 line-through">₹{selectedProduct.compareAtPrice.toLocaleString()}</span>
                      )}
                    </div>

                    <p className="text-neutral-500 text-sm leading-relaxed font-light">
                      {selectedProduct.description}
                    </p>

                    {/* Dynamic swatches binding */}
                    <div className="space-y-6 pt-4 border-t border-b border-neutral-100 py-6">
                      
                      {/* Color swatch selection */}
                      <div>
                        <span className="text-[10px] tracking-widest font-bold uppercase text-black block mb-3">
                          Select Color: <span className="text-neutral-500 uppercase">{getColorName(activeDetailColor)}</span>
                        </span>
                        <div className="flex space-x-3">
                          {selectedProduct.colors.map((col, idx) => (
                            <button 
                              key={idx}
                              onClick={() => setActiveDetailColor(col)}
                              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all hover:scale-110 ${
                                activeDetailColor === col ? "border-black scale-110" : "border-neutral-200"
                              }`}
                            >
                              <span className="w-5 h-5 rounded-full" style={{ backgroundColor: col }}></span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Size Selector */}
                      <div>
                        <span className="text-[10px] tracking-widest font-bold uppercase text-black block mb-3">
                          Select Size: <span className="text-neutral-500">{activeDetailSize}</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.sizes.map((sz) => (
                            <button 
                              key={sz}
                              onClick={() => setActiveDetailSize(sz)}
                              className={`border text-xs px-4 py-2.5 rounded font-semibold tracking-widest uppercase transition-all ${
                                activeDetailSize === sz ? "border-black bg-black text-white" : "border-neutral-200 text-neutral-500 hover:border-black hover:text-black"
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Quantity Selector */}
                      <div>
                        <span className="text-[10px] tracking-widest font-bold uppercase text-black block mb-3">Quantity</span>
                        <div className="flex items-center border border-neutral-200 rounded w-28 bg-white">
                          <button onClick={() => setActiveDetailQty(Math.max(1, activeDetailQty - 1))} className="px-3.5 py-2 text-neutral-500 hover:text-black font-light text-sm">-</button>
                          <span className="text-xs font-semibold text-center flex-1">{activeDetailQty}</span>
                          <button onClick={() => setActiveDetailQty(activeDetailQty + 1)} className="px-3.5 py-2 text-neutral-500 hover:text-black font-light text-sm">+</button>
                        </div>
                      </div>

                    </div>

                    {/* Add to Cart Actions */}
                    <div className="space-y-3 pt-2">
                      <button 
                        onClick={() => handleAddToCart(selectedProduct, activeDetailSize, activeDetailColor, activeDetailQty)}
                        className="w-full bg-neutral-900 hover:bg-neutral-800 text-white text-[11px] tracking-widest uppercase font-semibold py-4"
                        style={{ borderRadius: `${customBorderRadius}px` }}
                      >
                        ADD TO BAG
                      </button>
                      <button 
                        onClick={() => {
                          handleAddToCart(selectedProduct, activeDetailSize, activeDetailColor, activeDetailQty);
                          setIsCartOpen(true);
                        }}
                        className="w-full border border-neutral-900 bg-white text-neutral-900 text-[11px] tracking-widest uppercase font-semibold py-4 hover:bg-neutral-900 hover:text-white transition-all"
                        style={{ borderRadius: `${customBorderRadius}px` }}
                      >
                        BUY IT NOW (DIRECT CHECKOUT)
                      </button>
                    </div>

                    {/* Accordions information blocks */}
                    <div className="border-t border-neutral-100 mt-8 pt-4">
                      {[
                        {
                          id: "description",
                          title: "FIT & FABRIC DETAILS",
                          content: selectedProduct.id === "prod-waffle-polo" 
                            ? "Premium 100% combed cotton waffle knit fabric with 250-260 GSM heavy tactile weave. Features a custom milled half-zipper collar, rib cuffs, and a rib knit waistband for structured, breathable warmth. Treated pre-shrunk."
                            : "Bespoke tailoring, designed for fluid movement with structured drop shoulder cuts. Fabrics sourced ethically from family-run mills in Biella, Italy."
                        },
                        {
                          id: "shipping",
                          title: "PREMIUM GLOBAL SHIPPING",
                          content: "Complimentary priority DHL express shipping. Packed individually in signature rigid BAB recycled craft gift boxes with protective dust covers."
                        },
                        {
                          id: "returns",
                          title: "QUIET LUXURY WARRANTY & RETURNS",
                          content: "Hassle-free complimentary returns and suiting exchanges within 14 days of delivery. Tailor consultation bookings available."
                        }
                      ].map((accordion) => (
                        <div key={accordion.id} className="border-b border-neutral-100 py-4 text-xs">
                          <button 
                            onClick={() => setExpandedAccordion(expandedAccordion === accordion.id ? null : accordion.id)}
                            className="w-full flex justify-between items-center text-left font-sans font-bold uppercase tracking-widest text-neutral-900 focus:outline-none"
                          >
                            <span>{accordion.title}</span>
                            <ChevronDown size={14} className={`transform transition-transform duration-300 ${expandedAccordion === accordion.id ? "rotate-180" : ""}`} />
                          </button>
                          {expandedAccordion === accordion.id && (
                            <p className="mt-3 text-neutral-500 leading-relaxed font-light font-sans text-xs">
                              {accordion.content}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                  </div>

                </div>

                {/* Product spec block & customer reviews row - Inspired by User's exact reference images */}
                <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-b border-neutral-100 py-16">
                  {/* Left Column: Material & Care */}
                  <div className="space-y-4 text-left">
                    <h3 className="font-sans font-bold text-xs tracking-widest text-neutral-900 uppercase border-b border-neutral-100 pb-2">
                      MATERIAL &amp; CARE SPECS
                    </h3>
                    <ul className="space-y-3.5 text-xs text-neutral-600 font-light">
                      <li className="flex items-center space-x-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-900"></span>
                        <span><strong>Premium Fabric:</strong> 100% Combed Cotton Waffle Knit</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-900"></span>
                        <span><strong>Weight &amp; Density:</strong> 250-260 GSM (Medium-heavy structural drape)</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-900"></span>
                        <span><strong>Pre-Shrunk:</strong> Treated wash to maintain shape and everlasting fit</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-900"></span>
                        <span><strong>Washing:</strong> Machine Wash Cold, Gentle Cycle with like colors</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-900"></span>
                        <span><strong>Drying:</strong> Lay flat to dry to preserve knitted texture</span>
                      </li>
                    </ul>
                  </div>

                  {/* Right Column: Customer Reviews */}
                  <div className="space-y-4 text-left">
                    <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                      <h3 className="font-sans font-bold text-xs tracking-widest text-neutral-900 uppercase">
                        CUSTOMER REVIEWS
                      </h3>
                      <div className="flex items-center space-x-1">
                        <div className="flex text-amber-500">
                          <Star size={10} fill="currentColor" />
                          <Star size={10} fill="currentColor" />
                          <Star size={10} fill="currentColor" />
                          <Star size={10} fill="currentColor" />
                          <Star size={10} fill="currentColor" />
                        </div>
                        <span className="text-[11px] font-bold text-neutral-800">4.8 stars</span>
                        <span className="text-[10px] text-neutral-400 font-light">(112 reviews)</span>
                      </div>
                    </div>

                    <div className="space-y-4 divide-y divide-neutral-50">
                      {[
                        {
                          author: "John D.",
                          text: "Absolutely love the texture and fit! It feels extremely premium and holds its shape perfectly throughout the day.",
                          rating: 5
                        },
                        {
                          author: "Sarah K.",
                          text: "Great quality, and the burgundy/maroon color is exactly as pictured. Super fast delivery and the packaging felt like opening a high-end gift.",
                          rating: 5
                        },
                        {
                          author: "David L.",
                          text: "Best polo I've ever owned. Worth every single penny. The 250-260 GSM waffle knit is surprisingly breathable yet has a nice masculine weight.",
                          rating: 5
                        }
                      ].map((rev, rIdx) => (
                        <div key={rIdx} className={`${rIdx > 0 ? "pt-4" : ""} text-xs space-y-1.5`}>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-neutral-900">{rev.author}</span>
                            <div className="flex text-amber-500">
                              {Array.from({ length: rev.rating }).map((_, s) => (
                                <Star key={s} size={8} fill="currentColor" className="text-amber-500" />
                              ))}
                            </div>
                          </div>
                          <p className="text-neutral-500 italic font-light leading-relaxed">
                            "{rev.text}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Related products */}
                <div className="mt-24 border-t border-neutral-100 pt-16">
                  <h3 className="font-serif text-xl uppercase tracking-wider text-black text-center mb-12">YOU MAY ALSO DISCOVER</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {MOCK_PRODUCTS.slice(1, 5).map((prod) => (
                      <div 
                        key={prod.id} 
                        onClick={() => { setSelectedProduct(prod); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="group cursor-pointer flex flex-col text-left"
                      >
                        <div className="aspect-[3/4] rounded-md overflow-hidden bg-neutral-50 mb-3" style={{ borderRadius: `${customBorderRadius}px` }}>
                          <img src={prod.featuredImage} alt={prod.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <h4 className="font-serif text-[11px] uppercase tracking-wider text-neutral-900">{prod.title}</h4>
                        <span className="text-xs text-neutral-500 font-light mt-1">₹{prod.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* D. OUR STORY / MANIFESTO PAGE */}
          {activePage === "story" && (
            <div className="py-16 bg-white text-left">
              <div className="max-w-4xl mx-auto px-6">
                
                <span className="text-[10px] tracking-[0.25em] font-bold text-[#5C5446] uppercase block text-center mb-4">THE MANIFESTO</span>
                <h1 className="font-serif text-4xl sm:text-6xl text-center uppercase tracking-wider text-black mb-12">BE YOUR OWN BRAND</h1>
                
                <div className="aspect-[16/9] rounded-md overflow-hidden mb-12 bg-neutral-100" style={{ borderRadius: `${customBorderRadius}px` }}>
                  <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop" alt="Tailoring craft closeup" className="w-full h-full object-cover" />
                </div>

                <div className="space-y-8 font-sans text-neutral-600 leading-relaxed font-light text-sm md:text-base">
                  <p>
                    The modern luxury industry has become obsessed with coordinates, status indicators, and large logo prints. Garments are no longer purchased for their tactile weight, the precision of their stitching, or their geometry. They are purchased to flash a badge.
                  </p>
                  
                  <blockquote className="font-serif italic text-xl md:text-2xl text-neutral-900 border-l-2 border-neutral-900 pl-6 my-8 font-light">
                    "We do not design logos. We design the physical structures of authority. Your credentials speak for themselves; your clothing should do the same."
                  </blockquote>

                  <p>
                    At BAB - BE A BRAND, we construct zero-logo suiting and outerwear from families of multi-generational wool, linen, and silk weavers in Northern Italy. Every buttonhole is individually bound; every canvas lining is made from organic horsehair that yields to your specific posture.
                  </p>

                  <h3 className="font-serif text-2xl uppercase tracking-wider text-neutral-900 pt-4">THE TIMELINE</h3>
                  
                  <div className="border-l border-neutral-200 pl-6 space-y-8 mt-6">
                    {[
                      { year: "2016", title: "THE DISCOVERY", desc: "Our founder travels to Biella, Italy, discovering the raw, silent majesty of fine suiting fabrics sourced without heavy retail markup overlays." },
                      { year: "2019", title: "THE MONOGRAM LAB", desc: "Setting up our bespoke tailored private atelier, catering exclusively to creative leaders, designers, and directors." },
                      { year: "2023", title: "THE READY-TO-WEAR SPREAD", desc: "Launching Online Store 2.0 theme capabilities to compliment quiet-luxury capsules globally under the BAB standard." }
                    ].map((step, idx) => (
                      <div key={idx} className="relative">
                        <span className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-neutral-900 border-2 border-white" />
                        <span className="text-xs font-bold text-neutral-400 font-mono">{step.year}</span>
                        <h4 className="font-serif text-sm uppercase tracking-wider text-black mt-1 mb-2">{step.title}</h4>
                        <p className="text-xs text-neutral-500 font-light max-w-lg leading-relaxed">{step.desc}</p>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* E. JOURNAL / BLOG PAGE */}
          {activePage === "journal" && (
            <div className="py-16 bg-white text-left">
              <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                
                <div className="text-center mb-16">
                  <span className="text-[10px] tracking-[0.25em] font-bold text-neutral-400 uppercase">THE ARCHIVES</span>
                  <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-black mt-2">THE BAB JOURNAL</h1>
                  <p className="text-neutral-500 text-xs uppercase tracking-widest mt-2 font-light">Thoughts on tailoring, minimal architecture, and geometry</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {[
                    {
                      title: "THE GEOMETRY OF FLUID SATIN SILKS",
                      desc: "Why contemporary tailored collars require precise mathematical geometry to drape flawlessly on unstructured silk fabrics.",
                      date: "JULY 02, 2026",
                      img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500"
                    },
                    {
                      title: "TAILORING FOR QUIET IDENTITY",
                      desc: "An exploration into why creative leaders and structural artists are ditching loud logo branding for high-contrast bespoke monochrome cuts.",
                      date: "JUNE 18, 2026",
                      img: "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=500"
                    },
                    {
                      title: "BIELLA WEAVING WORKSHOP ANALYSIS",
                      desc: "Inside our multi-generational Italian suiting weave mills. Exploring standard weights, raw long-staple cottons, and organic loom patterns.",
                      date: "MAY 30, 2026",
                      img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=500"
                    }
                  ].map((post, idx) => (
                    <div key={idx} className="group cursor-pointer">
                      <div className="aspect-[16/10] rounded-md overflow-hidden bg-neutral-100 mb-4" style={{ borderRadius: `${customBorderRadius}px` }}>
                        <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      </div>
                      <span className="text-[10px] font-mono text-neutral-400 font-bold tracking-widest block mb-2">{post.date}</span>
                      <h3 className="font-serif text-lg tracking-wide uppercase text-black group-hover:text-neutral-500 transition-colors mb-3">
                        {post.title}
                      </h3>
                      <p className="text-neutral-500 text-xs leading-relaxed font-light">{post.desc}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {/* F. CONTACT PAGE */}
          {activePage === "contact" && (
            <div className="py-16 bg-white text-left">
              <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                  
                  {/* Form */}
                  <div className="space-y-8">
                    <div>
                      <span className="text-[10px] tracking-[0.2em] font-bold text-neutral-400 uppercase">INQUIRIES</span>
                      <h1 className="font-serif text-3xl sm:text-5xl uppercase tracking-wider text-black mt-2">CONTACT BOUTIQUE</h1>
                      <p className="text-neutral-500 text-xs uppercase tracking-widest mt-2 font-light">Custom tailoring appointments & client suiting care</p>
                    </div>

                    <form 
                      onSubmit={(e) => { e.preventDefault(); showToast("Boutique inquiry sent. We will contact you within 24 hours."); }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input type="text" required placeholder="NAME" className="w-full bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black" />
                        <input type="email" required placeholder="EMAIL" className="w-full bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black" />
                      </div>
                      <input type="text" placeholder="SUBJECT (OPTIONAL)" className="w-full bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black" />
                      <textarea rows={5} required placeholder="MESSAGE" className="w-full bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black"></textarea>
                      <button 
                        type="submit"
                        className="bg-neutral-900 text-white text-[10px] tracking-widest uppercase font-bold py-4 px-8 hover:bg-[#DDD3BE] hover:text-black transition-all"
                        style={{ borderRadius: `${customBorderRadius}px` }}
                      >
                        SEND MESSAGE
                      </button>
                    </form>
                  </div>

                  {/* FAQ & Map Mock */}
                  <div className="space-y-8 lg:pl-10">
                    
                    {/* Map Placeholder */}
                    <div className="p-6 bg-[#FAF9F6] rounded-md border border-neutral-100 text-center space-y-4" style={{ borderRadius: `${customBorderRadius}px` }}>
                      <div className="flex justify-center text-neutral-800">
                        <MapPin size={28} />
                      </div>
                      <h3 className="font-serif text-lg uppercase tracking-wide text-neutral-950">MUMBAI COUTURE STUDIO</h3>
                      <p className="text-neutral-500 text-xs font-light max-w-sm mx-auto leading-relaxed">
                        Colaba Causeway Chambers, Suite 402, Mumbai, MH, 400005.<br />
                        Visits by private boutique reservation only.
                      </p>
                      <button 
                        onClick={() => showToast("Booking couture studio appointment calendar...")}
                        className="text-[10px] tracking-widest uppercase font-bold border-b border-black pb-1 hover:text-neutral-500"
                      >
                        Reserve Private Appointment
                      </button>
                    </div>

                    {/* FAQ */}
                    <div className="space-y-4">
                      <h3 className="font-serif text-lg uppercase tracking-wider text-neutral-950">FREQUENT QUESTIONS</h3>
                      {[
                        { q: "CAN I CHOOSE CUSTOM BUTTONS?", a: "Yes, our suiting options allow custom hand-carved natural beige horn or mother of pearl bindings during studio bookings." },
                        { q: "WHAT IS THE DISPATCH TIMELINE?", a: "Each custom garment is crafted individually and dispatched with complimentary DHL Priority shipping within 3-5 days." }
                      ].map((faq, idx) => (
                        <div key={idx} className="border-b border-neutral-100 pb-3 text-xs">
                          <h4 className="font-sans font-bold uppercase tracking-wider text-black mb-1">{faq.q}</h4>
                          <p className="text-neutral-500 leading-relaxed font-light">{faq.a}</p>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>

              </div>
            </div>
          )}

          {/* G. ACCOUNT LOGIN / REGISTER / WISHLIST PAGE */}
          {activePage === "account" && (
            <div className="py-20 bg-white text-center">
              <div className="max-w-md mx-auto px-6">
                
                <div className="space-y-6 mb-12">
                  <span className="text-[10px] tracking-[0.2em] font-bold text-neutral-400 uppercase">MEMBERSHIP</span>
                  <h1 className="font-serif text-3xl sm:text-4xl uppercase tracking-wider text-black">
                    {isRegisterForm ? "CREATE AN ACCOUNT" : "CUSTOMER PORTAL"}
                  </h1>
                </div>

                <form 
                  onSubmit={(e) => { e.preventDefault(); showToast(isRegisterForm ? "Registration mock successful." : "Login simulation complete."); }}
                  className="space-y-4 text-left"
                >
                  {isRegisterForm && (
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" required placeholder="FIRST NAME" className="w-full bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black" />
                      <input type="text" required placeholder="LAST NAME" className="w-full bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black" />
                    </div>
                  )}
                  <input type="email" required placeholder="EMAIL ADDRESS" className="w-full bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black" />
                  <input type="password" required placeholder="PASSWORD" className="w-full bg-transparent border border-neutral-200 text-xs uppercase tracking-widest font-semibold p-4 rounded focus:outline-none focus:border-black" />
                  
                  <button 
                    type="submit"
                    className="w-full bg-neutral-900 text-white text-[10px] tracking-widest uppercase font-bold py-4 hover:bg-[#DDD3BE] hover:text-black transition-all"
                    style={{ borderRadius: `${customBorderRadius}px` }}
                  >
                    {isRegisterForm ? "REGISTER" : "SIGN IN"}
                  </button>
                </form>

                <div className="mt-6 text-xs text-neutral-400 font-sans">
                  {isRegisterForm ? (
                    <p>
                      Already a member?{" "}
                      <button onClick={() => setIsRegisterForm(false)} className="text-black font-semibold underline uppercase tracking-wider ml-1">
                        Sign In
                      </button>
                    </p>
                  ) : (
                    <p>
                      New to BAB?{" "}
                      <button onClick={() => setIsRegisterForm(true)} className="text-black font-semibold underline uppercase tracking-wider ml-1">
                        Create Account
                      </button>
                    </p>
                  )}
                </div>

                {/* Wishlist item mock panel */}
                <div className="mt-16 pt-12 border-t border-neutral-100 text-left">
                  <h3 className="font-serif text-lg uppercase tracking-wider text-neutral-950 mb-6">YOUR SAVED WISHLIST (PLACEHOLDER)</h3>
                  <div className="flex space-x-4 p-4 bg-neutral-50 rounded border border-neutral-100" style={{ borderRadius: `${customBorderRadius}px` }}>
                    <Heart size={18} className="text-red-500 fill-current mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-black">NO CURRENT PIECES RESERVED</h4>
                      <p className="text-[10px] text-neutral-500 leading-relaxed mt-1 font-light">
                        Click the heart icon on any product page capsule during your session to save pieces here.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* 7. PRESET LITERALLY STYLED FOOTER */}
        <footer className="bg-black text-white py-16 text-left relative z-10">
          <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-neutral-900 pb-12 mb-12">
            
            <div className="space-y-4">
              {logoStyle === "graphic" ? (
                <BrandLogo taglineText={logoTagline} height={32} />
              ) : (
                <span className="font-serif text-2xl uppercase tracking-widest text-white block">{brandText}</span>
              )}
              <p className="text-xs text-neutral-400 leading-relaxed font-light max-w-xs">
                Designing tailored, quiet-luxury contemporary garments that empower you to represent yourself. Be your own brand.
              </p>
              <div className="flex space-x-4 text-neutral-400">
                <Instagram size={18} className="hover:text-white transition-colors" />
                <Facebook size={18} className="hover:text-white transition-colors" />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] tracking-widest font-bold uppercase text-white">QUICK NAVIGATE</h4>
              <ul className="space-y-2 text-xs text-neutral-400 font-light">
                <li><button onClick={() => { setShopFilterCollection("all"); setActivePage("shop"); }} className="hover:text-white">Shop All Collections</button></li>
                <li><button onClick={() => { setShopFilterCollection("men"); setActivePage("shop"); }} className="hover:text-white">Menswear Tailoring</button></li>
                <li><button onClick={() => { setShopFilterCollection("women"); setActivePage("shop"); }} className="hover:text-white">Womenswear Fluid Trench</button></li>
                <li><button onClick={() => setActivePage("journal")} className="hover:text-white">Bespoke Editorial Journal</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] tracking-widest font-bold uppercase text-white">CUSTOMER SERVICE</h4>
              <ul className="space-y-2 text-xs text-neutral-400 font-light">
                <li><button onClick={() => setActivePage("contact")} className="hover:text-white">Boutique Appointments</button></li>
                <li><button onClick={() => setActivePage("story")} className="hover:text-white">Manifesto Sizing Guides</button></li>
                <li><button onClick={() => showToast("Free returns shipping panel mock.")} className="hover:text-white">Exchanges & Returns Policy</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] tracking-widest font-bold uppercase text-white">GET EXCLUSIVE UPDATES</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">Sign up to get early alerts for bespoke capsule drops.</p>
              <form onSubmit={(e) => { e.preventDefault(); showToast("Subscribed!"); }} className="flex">
                <input type="email" placeholder="YOUR EMAIL" required className="bg-neutral-900 border border-neutral-800 text-xs p-2 px-3 rounded-l w-full text-white focus:outline-none focus:border-neutral-500 uppercase tracking-widest font-semibold" />
                <button type="submit" className="bg-white text-black px-4 rounded-r text-xs uppercase tracking-widest font-bold hover:bg-neutral-200 transition-all">Join</button>
              </form>
            </div>

          </div>

          <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-neutral-500 text-[9px] tracking-widest uppercase">
            <span>&copy; 2026, {logoStyle === "graphic" ? "BE A BRAND" : brandText} LUXURY LTD. ALL RIGHTS RESERVED.</span>
            <div className="flex space-x-3 mt-4 md:mt-0 opacity-40">
              <svg width="24" height="16" viewBox="0 0 24 16" fill="currentColor"><rect width="24" height="16" rx="2" fill="white"></rect><path d="M4 11l1-6h1.5l-1 6H4zm4-6h1.5l.8 3.5L11.5 5h1.5l-1 6h-1.5L9.5 7.5 8.7 11H7.2L8 5z" fill="#000000"></path></svg>
              <svg width="24" height="16" viewBox="0 0 24 16" fill="currentColor"><rect width="24" height="16" rx="2" fill="white"></rect><circle cx="9" cy="8" r="5" fill="#EB001B"></circle><circle cx="15" cy="8" r="5" fill="#F79E1B" fillOpacity="0.7"></circle></svg>
            </div>
          </div>
        </footer>

      </div>

      {/* RIGHT SIDE: INTERACTIVE SHOPIFY THEME EDITOR & CODE VIEW PANEL */}
      {panelOpen && (
        <div className="w-full lg:w-[480px] bg-neutral-900 border-l border-neutral-800 flex flex-col shadow-2xl relative text-left z-30">
          
          {/* Header */}
          <div className="p-6 border-b border-neutral-800 bg-neutral-950 flex items-center justify-between text-white">
            <div className="flex items-center space-x-2.5">
              <Settings size={18} className="text-[#DDD3BE]" />
              <h2 className="font-sans font-bold text-xs uppercase tracking-widest">Shopify Theme Console</h2>
            </div>
            <button 
              onClick={() => setPanelOpen(false)}
              className="text-neutral-400 hover:text-white p-1 hover:scale-105 transition-transform"
              aria-label="Hide panel"
            >
              <X size={16} />
            </button>
          </div>

          {/* Toggle Tabs */}
          <div className="flex border-b border-neutral-800 bg-neutral-950">
            <button 
              onClick={() => setPanelTab("customizer")}
              className={`flex-1 py-4 text-[10px] font-bold tracking-widest uppercase transition-all flex items-center justify-center space-x-2 ${
                panelTab === "customizer" ? "bg-neutral-900 text-[#DDD3BE] border-b-2 border-[#DDD3BE]" : "text-neutral-500 hover:text-white"
              }`}
            >
              <Settings size={12} />
              <span>Theme Customizer</span>
            </button>
            <button 
              onClick={() => setPanelTab("code")}
              className={`flex-1 py-4 text-[10px] font-bold tracking-widest uppercase transition-all flex items-center justify-center space-x-2 ${
                panelTab === "code" ? "bg-neutral-900 text-[#DDD3BE] border-b-2 border-[#DDD3BE]" : "text-neutral-500 hover:text-white"
              }`}
            >
              <Code size={12} />
              <span>Theme Code Explorer</span>
            </button>
          </div>

          {/* CONTENT ACCORDING TO TAB */}
          <div className="flex-1 overflow-y-auto p-6 text-white bg-neutral-900">
            
            {/* A. SHOPIFY CUSTOMIZER SECTION */}
            {panelTab === "customizer" && (
              <div className="space-y-6">
                
                <div className="bg-neutral-950 p-4 rounded border border-neutral-800">
                  <h4 className="text-[10px] font-bold tracking-widest text-[#DDD3BE] uppercase mb-1.5 flex items-center space-x-1.5">
                    <Sparkles size={11} className="text-amber-300" />
                    <span>Real-time Interactive Theme Editor</span>
                  </h4>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-light">
                    Adjust options below to simulate how the Online Store 2.0 theme's dynamic settings schemas render in the Shopify admin panel, updating the preview instantly.
                  </p>
                </div>

                {/* Announcement bar editor fields */}
                <div className="space-y-4 border-b border-neutral-800 pb-6">
                  <h3 className="text-xs font-bold tracking-widest uppercase text-neutral-300">ANNOUNCEMENT BAR SECTION</h3>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">TICKER ANNOUNCEMENT MESSAGE</label>
                    <input 
                      type="text" 
                      value={announcementText}
                      onChange={(e) => setAnnouncementText(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white p-3 rounded focus:outline-none focus:border-neutral-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold mb-1.5">BACKGROUND COLOR</label>
                      <div className="flex items-center space-x-2">
                        <input 
                          type="color" 
                          value={announcementBg}
                          onChange={(e) => setAnnouncementBg(e.target.value)}
                          className="bg-transparent border-none cursor-pointer w-8 h-8"
                        />
                        <span className="text-xs font-mono">{announcementBg}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold mb-1.5">TEXT COLOR</label>
                      <div className="flex items-center space-x-2">
                        <input 
                          type="color" 
                          value={announcementTextCol}
                          onChange={(e) => setAnnouncementTextCol(e.target.value)}
                          className="bg-transparent border-none cursor-pointer w-8 h-8"
                        />
                        <span className="text-xs font-mono">{announcementTextCol}</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Header section edits */}
                <div className="space-y-4 border-b border-neutral-800 pb-6">
                  <h3 className="text-xs font-bold tracking-widest uppercase text-neutral-300">HEADER LOGO SECTION</h3>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">LOGO STYLE</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => setLogoStyle("graphic")}
                        className={`text-[10px] py-2 font-semibold uppercase tracking-widest border transition-all ${
                          logoStyle === "graphic" ? "border-white bg-white text-black font-bold" : "border-neutral-800 text-neutral-400 hover:border-neutral-700"
                        }`}
                      >
                        Fingerprint Logo
                      </button>
                      <button 
                        onClick={() => setLogoStyle("text")}
                        className={`text-[10px] py-2 font-semibold uppercase tracking-widest border transition-all ${
                          logoStyle === "text" ? "border-white bg-white text-black font-bold" : "border-neutral-800 text-neutral-400 hover:border-neutral-700"
                        }`}
                      >
                        Text Monogram
                      </button>
                    </div>
                  </div>

                  {logoStyle === "graphic" && (
                    <div className="space-y-2">
                      <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">LOGO TAGLINE TEXT</label>
                      <input 
                        type="text" 
                        value={logoTagline}
                        onChange={(e) => setLogoTagline(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white p-3 rounded focus:outline-none focus:border-neutral-500 uppercase"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">BRAND MONOGRAM LOGO TEXT</label>
                    <input 
                      type="text" 
                      value={brandText}
                      onChange={(e) => setBrandText(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white p-3 rounded focus:outline-none focus:border-neutral-500"
                    />
                  </div>
                </div>

                {/* Hero section edits */}
                <div className="space-y-4 border-b border-neutral-800 pb-6">
                  <h3 className="text-xs font-bold tracking-widest uppercase text-neutral-300">HERO SPLIT SCREEN SECTION</h3>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">HERO EDITORIAL TITLE</label>
                    <textarea 
                      rows={2}
                      value={heroHeading}
                      onChange={(e) => setHeroHeading(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white p-3 rounded focus:outline-none focus:border-neutral-500 uppercase tracking-wider"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">HERO KICKER SUBTITLE</label>
                    <input 
                      type="text" 
                      value={heroSubtitle}
                      onChange={(e) => setHeroSubtitle(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white p-3 rounded focus:outline-none focus:border-neutral-500 uppercase tracking-widest"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase text-neutral-400 block font-semibold">SECTION BACKGROUND OVERLAY</label>
                    <div className="flex items-center space-x-3">
                      <input 
                        type="color" 
                        value={accentBeige}
                        onChange={(e) => setAccentBeige(e.target.value)}
                        className="bg-transparent border-none cursor-pointer w-8 h-8"
                      />
                      <span className="text-xs font-mono">{accentBeige}</span>
                    </div>
                  </div>
                </div>

                {/* Global Styling Rules */}
                <div className="space-y-4 pb-12">
                  <h3 className="text-xs font-bold tracking-widest uppercase text-neutral-300">GLOBAL STYLING SCHEMA</h3>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] tracking-widest uppercase text-neutral-400 font-semibold">
                      <span>GLOBAL BORDER RADIUS</span>
                      <span className="font-mono">{customBorderRadius}px</span>
                    </div>
                    <input 
                      type="range" 
                      min={0}
                      max={20}
                      step={2}
                      value={customBorderRadius}
                      onChange={(e) => setCustomBorderRadius(parseInt(e.target.value))}
                      className="w-full accent-[#DDD3BE]"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* B. SHOPIFY THEME LIQUID CODE EXPLORER */}
            {panelTab === "code" && (
              <div className="space-y-6">
                
                <div className="bg-neutral-950 p-4 rounded border border-neutral-800 space-y-3">
                  <h4 className="text-[10px] font-bold tracking-widest text-[#DDD3BE] uppercase flex items-center space-x-1.5">
                    <Code size={11} className="text-amber-300" />
                    <span>Shopify Theme Files (Online Store 2.0)</span>
                  </h4>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-light">
                    These are the exact production-ready Liquid sections, snippets, and config schemas saved in your container. Perfect for manual Shopify store installs!
                  </p>
                  
                  {/* Select Theme File dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] tracking-widest uppercase text-neutral-500 font-bold block">SELECT SOURCE FILE</label>
                    <select 
                      value={selectedCodeFile}
                      onChange={(e) => setSelectedCodeFile(e.target.value)}
                      className="w-full bg-neutral-900 text-white border border-neutral-700 text-xs p-3 rounded focus:outline-none focus:border-[#DDD3BE] uppercase tracking-wider font-semibold cursor-pointer"
                    >
                      {Object.keys(SHOPIFY_THEME_CODE).map((key) => (
                        <option key={key} value={key} className="bg-neutral-950">
                          {SHOPIFY_THEME_CODE[key].path}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Display Area for selected file */}
                {SHOPIFY_THEME_CODE[selectedCodeFile] && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] tracking-widest uppercase font-mono text-neutral-400">
                        {SHOPIFY_THEME_CODE[selectedCodeFile].path}
                      </span>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleCopyCode(SHOPIFY_THEME_CODE[selectedCodeFile].content)}
                          className="bg-neutral-800 hover:bg-neutral-700 text-white p-2 rounded text-xs flex items-center space-x-1.5 transition-all"
                          title="Copy file contents"
                        >
                          <Copy size={12} />
                          <span className="text-[9px] uppercase tracking-wider font-bold">Copy</span>
                        </button>
                        <button 
                          onClick={() => handleDownloadFile(
                            SHOPIFY_THEME_CODE[selectedCodeFile].path.split("/").pop() || "file.liquid", 
                            SHOPIFY_THEME_CODE[selectedCodeFile].content
                          )}
                          className="bg-[#DDD3BE] hover:bg-neutral-200 text-black p-2 rounded text-xs flex items-center space-x-1.5 transition-all"
                          title="Download asset"
                        >
                          <Download size={12} />
                          <span className="text-[9px] uppercase tracking-wider font-bold">Download</span>
                        </button>
                      </div>
                    </div>

                    {/* Styled Dark Code block */}
                    <div className="relative rounded-md border border-neutral-800 bg-neutral-950 p-4 overflow-x-auto text-[11px] font-mono leading-relaxed text-neutral-300 max-h-[500px] overflow-y-auto whitespace-pre">
                      <code>
                        {SHOPIFY_THEME_CODE[selectedCodeFile].content}
                      </code>
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>

          {/* Footer of the Sidebar */}
          <div className="p-4 border-t border-neutral-800 bg-neutral-950 text-center">
            <p className="text-[9px] text-neutral-500 tracking-widest uppercase">
              BAB - Quiet luxury suiting theme engine
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
