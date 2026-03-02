import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MoreVertical, X, Home, Info, Briefcase, Mail, Search, ArrowLeft, History, Trash2, ArrowRight, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Logo } from "./Logo";

// Search Index for Scoping
const searchIndex = [
  { title: "Home", path: "/", content: "Think Global Build Limitless students creators Ghana" },
  { title: "Services", path: "/services", content: "Explore all our services cinematography tech products marketplace social media merch advertisement" },
  { title: "About", path: "/about", content: "Vision Global Reach Community First All-in-One Solution" },
  { title: "Contact", path: "/contact", content: "Talk Email Phone Visit Accra Ghana" },
  { title: "Cinematography", path: "/services/cinematography", content: "Professional visual content story music videos corporate 4K production" },
  { title: "Tech Products", path: "/services/tech-products", content: "Premium gadgets tools lifestyle quality guaranteed student discounts" },
  { title: "Marketplace", path: "/services/marketplace", content: "Hub buying selling verified sellers secure payments local delivery" },
  { title: "Social Media", path: "/services/social-media", content: "Expert management online presence content strategy analytics community" },
  { title: "Stickers & Merch", path: "/services/merch", content: "Custom branded merchandise stickers bulk orders premium quality" },
  { title: "Advertisement", path: "/services/advertisement", content: "Strategic campaigns reach audience targeted ads creative design ROI" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuSticky, setIsMenuSticky] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) setRecentSearches(JSON.parse(saved));

    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        closeSearch();
      }
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsMenuSticky(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuClick = () => {
    setIsOpen(!isOpen);
  };

  const saveSearch = (query: string) => {
    if (!query.trim()) return;
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 3);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  const removeSearch = (query: string) => {
    const updated = recentSearches.filter(s => s !== query);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchIndex.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleSearchSubmit = (query: string) => {
    saveSearch(query);
    if (filteredResults.length === 1) {
      navigate(filteredResults[0].path);
      closeSearch();
    } else {
      const result = searchIndex.find(item => item.title.toLowerCase() === query.toLowerCase());
      if (result) {
        navigate(result.path);
        closeSearch();
      }
    }
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const isHome = location.pathname === "/";

  const menuItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Services", path: "/services", icon: Briefcase },
    { name: "About", path: "/about", icon: Info },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white border border-neutral-200 rounded-full px-4 md:px-6 py-2 md:py-3 shadow-lg">
        <div className="flex items-center gap-2 md:gap-4">
          {!isHome && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
              title="Go Back"
            >
              <ArrowLeft size={20} />
            </motion.button>
          )}
          <Link to="/">
            <Logo className="text-lg md:text-xl" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Link 
            to="/signin" 
            className={`flex items-center gap-2 px-3 py-2 hover:bg-black/5 rounded-full transition-all group relative ${location.pathname === '/signin' ? 'text-blue-600' : ''}`}
          >
            <LogIn size={18} className="group-hover:text-blue-600 transition-colors" />
            <span className="text-sm font-bold uppercase tracking-widest hidden sm:block">Sign In</span>
            {location.pathname === '/signin' && (
              <motion.div 
                layoutId="nav-indicator"
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"
              />
            )}
          </Link>

          <Link 
            to="/" 
            className="p-2 hover:bg-black/5 rounded-full transition-all group relative"
            title="Home"
          >
            <Home size={20} className="group-hover:text-blue-600 transition-colors" />
            <motion.div 
              layoutId="nav-indicator"
              className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full ${isHome ? 'opacity-100' : 'opacity-0'}`}
            />
          </Link>

          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
            title="Search"
          >
            <Search size={20} />
          </button>
          
          <div 
            className="relative"
            ref={menuRef}
          >
            <button 
              onClick={handleMenuClick}
              className="p-2 hover:bg-black/5 rounded-full transition-colors relative group"
            >
              {isOpen ? (
                <motion.div
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  whileHover={{ rotate: 90, color: "#ef4444" }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={20} />
                </motion.div>
              ) : (
                <MoreVertical size={20} />
              )}
            </button>
            
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  className="absolute top-12 right-0 w-64 bg-white border border-neutral-200 rounded-3xl overflow-hidden p-2 shadow-2xl"
                >
                  {menuItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => {
                        setIsOpen(false);
                        setIsMenuSticky(false);
                      }}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 rounded-2xl transition-colors text-sm font-medium"
                    >
                      <item.icon size={18} className="text-blue-600" />
                      {item.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white/10 backdrop-blur-lg flex items-start justify-center pt-24 md:pt-32 px-4 md:px-6"
          >
            <motion.div 
              ref={searchRef}
              initial={{ y: -20, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              className="w-full max-w-lg"
            >
              <div className="relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                <input 
                  autoFocus
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-14 pr-24 py-4 bg-white border border-neutral-200 rounded-[2rem] text-lg focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-2xl transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit(searchQuery)}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {searchQuery && (
                    <button 
                      onClick={() => handleSearchSubmit(searchQuery)}
                      className="p-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-lg"
                    >
                      <ArrowRight size={18} />
                    </button>
                  )}
                  <button 
                    onClick={closeSearch}
                    className="p-2.5 hover:bg-red-50 hover:text-red-600 rounded-full transition-all duration-300 hover:rotate-90"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              
              <div className="mt-8 space-y-6">
                {/* Recent Searches */}
                {recentSearches.length > 0 && !searchQuery && (
                  <div className="p-6 bg-white border border-neutral-200 rounded-[2.5rem] shadow-2xl">
                    <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">Recent Searches</p>
                    <div className="space-y-2">
                      {recentSearches.map((s) => (
                        <div key={s} className="flex items-center justify-between group">
                          <button 
                            onClick={() => setSearchQuery(s)}
                            className="flex items-center gap-3 text-neutral-600 hover:text-blue-600 transition-colors"
                          >
                            <History size={16} />
                            <span className="font-medium">{s}</span>
                          </button>
                          <button 
                            onClick={() => removeSearch(s)}
                            className="p-2 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Results */}
                {searchQuery && (
                  <div className="p-6 bg-white border border-neutral-200 rounded-[2.5rem] max-h-[60vh] overflow-y-auto shadow-2xl">
                    <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">
                      {filteredResults.length} Results Found
                    </p>
                    {filteredResults.length > 0 ? (
                      <div className="space-y-2">
                        {filteredResults.map(item => (
                          <Link 
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                              saveSearch(searchQuery);
                              closeSearch();
                            }}
                            className="block p-4 hover:bg-blue-50/50 rounded-2xl transition-colors group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-lg group-hover:text-blue-600 transition-colors">{item.title}</span>
                              <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-all text-blue-600" />
                            </div>
                            <p className="text-sm text-neutral-500 line-clamp-1">{item.content}</p>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 text-center">
                        <p className="text-xl font-medium text-neutral-400">No search results</p>
                        <p className="text-sm text-neutral-500 mt-2">Try searching for "Cinematography" or "Marketplace"</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
