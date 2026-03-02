import { motion } from "framer-motion"; // Changed to standard framer-motion for better compatibility
import { Link } from "react-router-dom";
import { 
  Camera, Cpu, ShoppingBag, Hash, 
  Sticker, Megaphone, ArrowRight, ArrowLeft 
} from "lucide-react";

const services = [
  { id: "cinematography", title: "Video", desc: "High-quality video and editing for your brand.", icon: Camera, color: "text-blue-600" },
  { id: "tech-products", title: "Tech & AI", desc: "Smart tools and gadgets to boost efficiency.", icon: Cpu, color: "text-indigo-600" },
  { id: "marketplace", title: "Marketplace", desc: "A global hub to buy and sell premium items.", icon: ShoppingBag, color: "text-emerald-600" },
  { id: "social-media", title: "Socials", desc: "Expert management to grow your online fans.", icon: Hash, color: "text-pink-600" },
  { id: "merch", title: "Merch", desc: "Custom stickers and branded gear for you.", icon: Sticker, color: "text-orange-600" },
  { id: "advertisement", title: "Ads", desc: "Winning campaigns that find more customers.", icon: Megaphone, color: "text-red-600" },
];

export const Services = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-24 pb-20 px-6 max-w-6xl mx-auto"
      >
        {/* Header - Simple & Bold */}
        <div className="mb-16">
          <h1 className="text-5xl font-black text-neutral-900 mb-4 tracking-tighter">
            Our <span className="text-blue-600">Services.</span>
          </h1>
          <p className="text-lg text-neutral-500 font-medium">
            We use physics and logic to build better digital systems for you.
          </p>
        </div>

        {/* Simplified Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <Link 
              key={service.id}
              to={`/services/${service.id}`}
              className="group p-8 bg-neutral-50 rounded-[2.5rem] border border-transparent hover:border-blue-200 transition-all duration-300"
            >
              <div className={`${service.color} mb-6`}>
                <service.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">{service.title}</h3>
              <p className="text-neutral-500 mb-6 text-sm leading-relaxed">{service.desc}</p>
              <div className="flex items-center gap-2 text-blue-600 text-xs font-black uppercase tracking-widest">
                View More <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-16 border-t border-neutral-100 pt-8">
          <Link to="/" className="inline-flex items-center gap-2 text-neutral-400 font-bold text-sm hover:text-blue-600">
            <ArrowLeft size={16} /> Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};