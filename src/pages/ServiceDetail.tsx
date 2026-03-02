import { motion } from "motion/react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  Camera, 
  Cpu, 
  ShoppingBag, 
  Hash, 
  Sticker, 
  Megaphone, 
  ArrowLeft,
  Home as HomeIcon,
  CheckCircle2,
  Package,
  AlertCircle
} from "lucide-react";

const serviceData: Record<string, any> = {
  "cinematography": {
    title: "Cinematography",
    icon: Camera,
    color: "text-blue-500",
    bg: "bg-blue-50",
    desc: "We bring your vision to life with professional-grade visual storytelling. From music videos to corporate documentaries, our team uses the latest gear to ensure your content stands out globally.",
    features: ["4K Production", "Professional Editing", "Color Grading", "Storyboarding"],
    inStock: true,
    type: "service"
  },
  "tech-products": {
    title: "Tech Products",
    icon: Cpu,
    color: "text-purple-500",
    bg: "bg-purple-50",
    desc: "Curated tech gadgets and tools designed for the modern lifestyle. We source high-quality products that help students and professionals stay ahead of the curve.",
    features: ["Quality Guaranteed", "Global Shipping", "Student Discounts", "Tech Support"],
    inStock: true,
    type: "product"
  },
  "marketplace": {
    title: "Marketplace",
    icon: ShoppingBag,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
    desc: "A secure and intuitive platform for buying and selling. Whether you're decluttering or starting a small business, our marketplace connects you with verified buyers and sellers.",
    features: ["Verified Sellers", "Secure Payments", "Easy Listing", "Local Delivery"],
    inStock: true,
    type: "platform"
  },
  "social-media": {
    title: "Social Media Management",
    icon: Hash,
    color: "text-pink-500",
    bg: "bg-pink-50",
    desc: "Grow your online presence with data-driven strategies. We handle everything from content creation to community management, ensuring your brand stays relevant and engaging.",
    features: ["Content Strategy", "Analytics Reporting", "Community Engagement", "Ad Management"],
    inStock: true,
    type: "service"
  },
  "merch": {
    title: "Stickers & Merch",
    icon: Sticker,
    color: "text-orange-500",
    bg: "bg-orange-50",
    desc: "Express your brand with custom stickers and high-quality merchandise. Perfect for schools, businesses, and personal branding projects.",
    features: ["Custom Designs", "Bulk Orders", "Premium Quality", "Fast Turnaround"],
    inStock: false,
    type: "product"
  },
  "advertisement": {
    title: "Advertisement Services",
    icon: Megaphone,
    color: "text-red-500",
    bg: "bg-red-50",
    desc: "Reach your target audience effectively. We design and execute advertising campaigns that drive sales and increase brand awareness across multiple platforms.",
    features: ["Targeted Ads", "Creative Design", "ROI Tracking", "Multi-platform"],
    inStock: true,
    type: "service"
  }
};

export const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = id ? serviceData[id] : null;

  if (!service) {
    return (
      <div className="pt-32 px-6 text-center">
        <h1 className="text-2xl font-bold">Service not found</h1>
        <Link to="/" className="text-blue-600 mt-4 block">Go Home</Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-20 px-6 max-w-4xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="p-3 glass rounded-full hover:bg-black/5 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <Link 
          to="/"
          className="p-3 glass rounded-full hover:bg-black/5 transition-colors"
        >
          <HomeIcon size={20} />
        </Link>
      </div>

      <div className={`p-12 rounded-[3rem] ${service.bg} mb-12`}>
        <div className={`w-20 h-20 rounded-3xl glass flex items-center justify-center ${service.color} mb-8 shadow-xl`}>
          <service.icon size={40} />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">{service.title}</h1>
        
        {service.type === "product" && (
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${service.inStock ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
            {service.inStock ? <Package size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm font-bold uppercase tracking-wider">
              {service.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        )}

        <p className="text-xl text-neutral-700 leading-relaxed mb-10">
          {service.desc}
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          {service.features.map((feature: string, index: number) => (
            <motion.div 
              key={feature} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center gap-3 p-4 glass rounded-2xl"
            >
              <CheckCircle2 className={service.color} size={20} />
              <span className="font-medium">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="text-center">
        <motion.div
          whileHover={{ scale: 1.05, borderRadius: "2rem" }}
          whileTap={{ scale: 0.95 }}
          className="inline-block"
        >
          <Link 
            to="/contact"
            className="px-10 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform inline-block"
          >
            Inquire About This Service
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};
