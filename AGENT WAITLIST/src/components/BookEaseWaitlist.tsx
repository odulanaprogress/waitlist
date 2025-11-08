import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { 
  Brain, 
  TrendingUp, 
  RefreshCw, 
  Box, 
  ArrowRight, 
  CheckCircle, 
  Users, 
  Star,
  Zap,
  Eye,
  ChevronRight,
  Mail,
  Timer,
  Sparkles
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CountdownState {
  spotsLeft: number;
  isAnimating: boolean;
}

const propertyTypes = [
  "Looking to Buy",
  "Looking to Rent", 
  "Looking to Lease",
  "Event Space Rental",
  "Vacation Rental",
  "Commercial Space"
];

const propertyImages = [
  {
    type: "Residential Properties",
    url: "https://images.unsplash.com/photo-1709630998478-7c310df16bc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3V0aXF1ZSUyMGhvdGVsJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU5NzQ4MTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Connect directly with homeowners"
  },
  {
    type: "Event Spaces",
    url: "https://images.unsplash.com/photo-1656838611814-3b0bd9c3f6dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBldmVudCUyMGNlbnRlciUyMHZlbnVlfGVufDF8fHx8MTc1OTc0ODExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Book venues without middlemen"
  },
  {
    type: "Commercial Properties",
    url: "https://images.unsplash.com/photo-1758630737900-a28682c5aa69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBzcGFjZSUyMG1vZGVybnxlbnwxfHx8fDE3NTk3NDgxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Lease directly from property owners"
  },
  {
    type: "Vacation Rentals",
    url: "https://images.unsplash.com/photo-1620735692151-26a7e0748429?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdmVudWUlMjBlbGVnYW50JTIwc3BhY2V8ZW58MXx8fHwxNzU5NzQ4MTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Stay directly with local hosts"
  },
  {
    type: "Meeting Spaces",
    url: "https://images.unsplash.com/photo-1557804500-7a58fbcd4d1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwcm9vbSUyMG1lZXRpbmclMjBzcGFjZXxlbnwxfHx8fDE3NTk3NDgxMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Reserve spaces at transparent rates"
  }
];

const features = [
  {
    icon: Users,
    title: "Zero Agent Fees",
    description: "Connect directly with property owners and save thousands in agent commissions on every transaction.",
    gradient: "from-cyan-400 to-blue-500"
  },
  {
    icon: Eye,
    title: "Complete Transparency", 
    description: "See real prices, negotiate directly, and know exactly what you're paying without hidden fees.",
    gradient: "from-emerald-400 to-teal-500"
  },
  {
    icon: Zap,
    title: "Instant Connection",
    description: "Skip the middlemen and connect instantly with verified property owners and hosts.",
    gradient: "from-purple-400 to-indigo-500"
  },
  {
    icon: CheckCircle,
    title: "Trusted Platform",
    description: "Our verification system ensures you're dealing with legitimate owners and secure transactions.",
    gradient: "from-orange-400 to-red-500"
  }
];

const perks = [
  "Zero commission fees for the first year",
  "Priority access to premium properties", 
  "Exclusive early adopter benefits and rewards"
];

const testimonials = [
  {
    quote: "I saved $15,000 in agent fees buying my apartment directly through AGENT. The owner and I negotiated a fair price without any middlemen.",
    author: "Sarah M.",
    role: "Property Buyer",
    badge: "Beta User"
  }
];

export default function AgentWaitlist() {
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [finalEmail, setFinalEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>({ spotsLeft: 147, isAnimating: false });
  
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const techRef = useRef(null);
  const ctaRef = useRef(null);
  
  const isHeroInView = useInView(heroRef, { once: true });
  const isFeaturesInView = useInView(featuresRef, { once: true });
  const isTechInView = useInView(techRef, { once: true });
  const isCtaInView = useInView(ctaRef, { once: true });
  
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // Animate countdown occasionally
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (Math.random() < 0.3 && prev.spotsLeft > 120) {
          return { spotsLeft: prev.spotsLeft - 1, isAnimating: true };
        }
        return { ...prev, isAnimating: false };
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent, isFinal = false) => {
    e.preventDefault();
    if (isFinal) {
      if (finalEmail) {
        setIsSubmitted(true);
        // Simulate position in queue
        setTimeout(() => {
          setCountdown(prev => ({ ...prev, spotsLeft: prev.spotsLeft - 1 }));
        }, 1000);
      }
    } else {
      if (email && propertyType) {
        // Scroll to final CTA
        ctaRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F1A2F] via-[#1a237e] to-[#0F1A2F] flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center text-white max-w-md mx-auto p-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-[#00F5FF] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-[#0F1A2F]" />
          </motion.div>
          <h2 className="text-2xl font-bold mb-4">You're In!</h2>
          <p className="text-gray-300 mb-6">
            You are <span className="text-[#00F5FF] font-bold">#{Math.floor(Math.random() * 50) + 150}</span> in the queue
          </p>
          <p className="text-sm text-gray-400">
            Watch your inbox for exclusive updates and early access.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F1A2F] text-white overflow-hidden">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 h-1 bg-[#00F5FF] z-50"
        style={{ width: progressWidth }}
      />

      {/* Floating Glassmorphic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            x: [0, 100, 0], 
            y: [0, -100, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-[#00F5FF]/10 to-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            x: [0, -150, 0], 
            y: [0, 100, 0],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-[#00F5FF]/10 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="min-h-screen flex items-center relative">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={isHeroInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={isHeroInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              <Badge className="bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]/30 mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Most Trusted Platform
              </Badge>
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Buy, Rent & List Properties.{' '}
                <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                  Without Agents.
                </span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                AGENT is revolutionizing real estate by connecting you directly with property owners. 
                Save thousands in fees, enjoy complete transparency, and negotiate on your terms.
              </p>
            </div>

            <motion.form
              onSubmit={handleSubmit}
              className="space-y-4 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10"
              initial={{ y: 50, opacity: 0 }}
              animate={isHeroInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-12"
                  required
                />
              </div>

              <Select value={propertyType} onValueChange={setPropertyType} required>
                <SelectTrigger className="bg-white/10 border-white/20 text-white h-12">
                  <SelectValue placeholder="What are you looking for?" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                type="submit"
                className="w-full h-12 bg-[#00F5FF] hover:bg-[#00F5FF]/90 text-[#0F1A2F] font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#00F5FF]/25 hover:scale-105"
              >
                Join the Revolution
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.form>
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={isHeroInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl relative overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1683148669219-f279673db7ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTk2MzU2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="AGENT Platform"
                  className="w-full rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A2F]/40 via-transparent to-transparent rounded-2xl" />
                
                {/* Platform Overlay UI Elements */}
                <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md rounded-lg px-4 py-2 border border-white/20">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white text-sm font-medium">Direct Connection</span>
                  </div>
                </div>
                
                <div className="absolute top-6 right-6 bg-[#00F5FF]/20 backdrop-blur-md rounded-lg px-4 py-2 border border-[#00F5FF]/30">
                  <span className="text-[#00F5FF] text-sm font-medium">0% Agent Fees</span>
                </div>
                
                <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md rounded-lg px-4 py-2 border border-white/20">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white text-sm">Verified Owners</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Property Showcase Section */}
      <section className="py-20 relative bg-gradient-to-br from-white/5 to-transparent">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={isFeaturesInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Every Property.{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                Zero Middlemen.
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Whether you're buying, renting, or booking spaces, connect directly with owners and save
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {propertyImages.slice(0, 5).map((property, index) => (
              <motion.div
                key={index}
                initial={{ y: 100, opacity: 0 }}
                animate={isFeaturesInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#00F5FF]/30 transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={property.url}
                      alt={property.type}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{property.type}</h3>
                    <p className="text-gray-200 text-sm">{property.description}</p>
                  </div>
                  <div className="absolute top-4 right-4 w-2 h-2 bg-[#00F5FF] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Power Features Section */}
      <section ref={featuresRef} className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={isFeaturesInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Why Pay More?{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                Go Direct.
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 100, opacity: 0 }}
                animate={isFeaturesInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all duration-300 group cursor-pointer h-full">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visionary Tech Section */}
      <section ref={techRef} className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={isTechInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              The Future of Real Estate is{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                Direct.
              </span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={isTechInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8 text-[#00F5FF]" />
                  <h3 className="text-2xl font-bold">Direct Owner Connection</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Skip traditional agents and connect instantly with verified property owners. 
                  Negotiate terms, pricing, and conditions directly - no middlemen involved.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Zap className="w-8 h-8 text-[#00F5FF]" />
                  <h3 className="text-2xl font-bold">Smart Market Insights</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Get real-time market data, fair pricing insights, and property analytics 
                  to make informed decisions without relying on agent opinions.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={isTechInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1OTc0ODEzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Smart Market Insights"
                  className="w-full rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00F5FF]/20 to-transparent rounded-2xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof & Countdown Section */}
      <section className="py-20 bg-white/5 backdrop-blur-md">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Trusted by Smart Buyers</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-center border border-white/10">
                    <div className="text-lg font-semibold">10,000+ Users</div>
                    <div className="text-sm text-gray-400">Saved on fees</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-center border border-white/10">
                    <div className="text-lg font-semibold">$50M+ Saved</div>
                    <div className="text-sm text-gray-400">In agent commissions</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#00F5FF] rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-[#0F1A2F]" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-gray-300 italic leading-relaxed">
                      "{testimonials[0].quote}"
                    </p>
                    <div className="flex items-center space-x-3">
                      <span className="font-semibold">{testimonials[0].author}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-400">{testimonials[0].role}</span>
                      <Badge className="bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]/30">
                        {testimonials[0].badge}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#00F5FF]/10 to-cyan-500/10 backdrop-blur-md rounded-3xl p-8 border border-[#00F5FF]/20">
              <div className="text-center space-y-6">
                <div className="flex items-center justify-center space-x-2">
                  <Timer className="w-6 h-6 text-[#00F5FF]" />
                  <h3 className="text-2xl font-bold">Limited Early Access</h3>
                </div>
                
                <p className="text-lg text-gray-300">The first <span className="font-bold text-white">200 early users</span> get:</p>
                
                <div className="space-y-3">
                  {perks.map((perk, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#00F5FF] flex-shrink-0" />
                      <span className="text-gray-300">{perk}</span>
                    </div>
                  ))}
                </div>

                <motion.div
                  animate={countdown.isAnimating ? { scale: [1, 1.1, 1] } : {}}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20"
                >
                  <div className="text-3xl font-bold text-[#00F5FF] mb-2">
                    {countdown.spotsLeft}/200
                  </div>
                  <div className="text-sm text-gray-400">spots claimed</div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section ref={ctaRef} className="py-20 bg-gradient-to-br from-[#0F1A2F] via-[#1a237e] to-[#0F1A2F] relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={isCtaInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-bold">
              Ready to Save{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                Thousands?
              </span>
            </h2>
            
            <p className="text-xl text-gray-300">
              Join the real estate revolution. Connect directly with property owners and eliminate agent fees forever.
            </p>

            <motion.form
              onSubmit={(e) => handleSubmit(e, true)}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={isCtaInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="email"
                  placeholder="Your email"
                  value={finalEmail}
                  onChange={(e) => setFinalEmail(e.target.value)}
                  className="pl-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-12"
                  required
                />
              </div>
              <Button
                type="submit"
                className="h-12 px-8 bg-[#00F5FF] hover:bg-[#00F5FF]/90 text-[#0F1A2F] font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#00F5FF]/25 hover:scale-105 whitespace-nowrap"
              >
                Join AGENT Now
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.form>

            <p className="text-sm text-gray-400">
              By joining, you agree to receive updates about AGENT. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}