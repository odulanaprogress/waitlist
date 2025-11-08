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
  Sparkles,
  Loader2,
  AlertCircle,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
  Youtube
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import agentLogo from 'figma:asset/3b72dc21b9f4e636d5147c7c189ad81b14061287.png';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner@2.0.3';
import AgentFooter from './AgentFooter';

interface CountdownState {
  spotsLeft: number;
  isAnimating: boolean;
}

const propertyTypes = [
  "Moving Within State",
  "Relocating to New State", 
  "Short-term Rental (1-6 months)",
  "Long-term Rental (6+ months)",
  "Corporate Relocation",
  "Student Housing"
];

const propertyImages = [
  {
    type: "Modern Apartments",
    url: "https://images.unsplash.com/photo-1709630998478-7c310df16bc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3V0aXF1ZSUyMGhvdGVsJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU5NzQ4MTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Search by State > LGA > Community"
  },
  {
    type: "Luxury Homes",
    url: "https://images.unsplash.com/photo-1656838611814-3b0bd9c3f6dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBldmVudCUyMGNlbnRlciUyMHZlbnVlfGVufDF8fHx8MTc1OTc0ODExNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Flexible lease terms from months to years"
  },
  {
    type: "Student Housing",
    url: "https://images.unsplash.com/photo-1758630737900-a28682c5aa69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBzcGFjZSUyMG1vZGVybnxlbnwxfHx8fDE3NTk3NDgxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Transparent pricing with no hidden fees"
  },
  {
    type: "Family Residences",
    url: "https://images.unsplash.com/photo-1620735692151-26a7e0748429?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdmVudWUlMjBlbGVnYW50JTIwc3BhY2V8ZW58MXx8fHwxNzU5NzQ4MTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Professional vetting for peace of mind"
  },
  {
    type: "Corporate Housing",
    url: "https://images.unsplash.com/photo-1557804500-7a58fbcd4d1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwcm9vbSUyMG1lZXRpbmclMjBzcGFjZXxlbnwxfHx8fDE3NTk3NDgxMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Seamless relocation support nationwide"
  }
];

const features = [
  {
    icon: Eye,
    title: "Precise Location Search",
    description: "Find your perfect home by filtering State → Local Government Area → Community. Pinpoint exactly where you want to live.",
    gradient: "from-cyan-400 to-blue-500"
  },
  {
    icon: CheckCircle,
    title: "100% Vetted Rentals", 
    description: "Every apartment is physically inspected with professional videos and 3D tours before listing. No surprises.",
    gradient: "from-emerald-400 to-teal-500"
  },
  {
    icon: Zap,
    title: "Flexible Lease Terms",
    description: "Choose your duration - from a few months to several years. Transparent monthly pricing with no hidden fees.",
    gradient: "from-purple-400 to-indigo-500"
  },
  {
    icon: Users,
    title: "Seamless Relocation",
    description: "Moving to a new state? Our detailed location filters and vetting make long-distance moves effortless.",
    gradient: "from-orange-400 to-red-500"
  }
];

const perks = [
  "Early access to our vetted property database",
  "Exclusive launch pricing and benefits", 
  "Priority customer support from our team"
];

const testimonials = [
  {
    quote: "Moving to a new state was stressful until I found AGENT. The location search helped me find the perfect community, and the 3D tours let me see everything remotely.",
    author: "Sarah M.",
    role: "Remote Renter",
    badge: "Beta User"
  }
];

export default function AgentWaitlist() {
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [finalEmail, setFinalEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [queuePosition, setQueuePosition] = useState<number | null>(null);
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

  // Fetch current waitlist count on mount
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-5fa32778/waitlist/count`,
          {
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`,
            },
          }
        );
        
        if (response.ok) {
          const data = await response.json();
          setCountdown({ spotsLeft: data.spotsLeft, isAnimating: false });
        }
      } catch (error) {
        console.log('Error fetching waitlist count:', error);
      }
    };

    fetchCount();
  }, []);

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

  const submitToWaitlist = async (emailToSubmit: string) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-5fa32778/waitlist`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            email: emailToSubmit,
            propertyType: propertyType || 'General Interest',
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (data.alreadyExists) {
          setError('This email is already on the waitlist!');
          toast.error('Email already registered');
        } else {
          setError(data.error || 'Failed to join waitlist');
          toast.error(data.error || 'Failed to join waitlist');
        }
        return false;
      }

      setQueuePosition(data.queuePosition);
      setIsSubmitted(true);
      toast.success('Successfully joined the waitlist!');
      
      // Update spots left
      setCountdown(prev => ({ ...prev, spotsLeft: Math.max(0, prev.spotsLeft - 1) }));
      
      return true;
    } catch (error) {
      console.log('Waitlist signup error:', error);
      setError('Network error. Please check your connection and try again.');
      toast.error('Network error. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent, isFinal = false) => {
    e.preventDefault();
    
    if (isFinal) {
      if (finalEmail) {
        await submitToWaitlist(finalEmail);
      }
    } else {
      if (email && propertyType) {
        const success = await submitToWaitlist(email);
        if (!success) {
          // If submission failed, scroll to final CTA for retry
          ctaRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F1A2F] via-[#1a237e] to-[#0F1A2F] flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center text-white max-w-md mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-[#00F5FF] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-[#0F1A2F]" />
          </motion.div>
          <h2 className="text-3xl font-bold mb-4">You're In!</h2>
          <p className="text-gray-300 mb-6">
            You are <span className="text-[#00F5FF] font-bold">#{queuePosition}</span> in the queue
          </p>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6">
            <h3 className="font-semibold mb-3">What happens next?</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-[#00F5FF] flex-shrink-0 mt-0.5" />
                <p className="text-left">Check your inbox for a confirmation email</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-[#00F5FF] flex-shrink-0 mt-0.5" />
                <p className="text-left">Get exclusive updates on our launch progress</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-[#00F5FF] flex-shrink-0 mt-0.5" />
                <p className="text-left">Be first to access vetted properties when we launch</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-400">
            See you soon at AGENT! 🏠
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

      {/* Hero Section - Simple Centered Waitlist */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Skyscraper Background */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1753097955679-592a3457b7c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwYmx1ZSUyMGdsYXNzJTIwc2t5c2NyYXBlciUyMG5pZ2h0JTIwY2l0eXxlbnwxfHx8fDE3NTk5MTMzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Modern Skyscraper"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-[#0F1A2F]/60 backdrop-blur-[1px]" />
          {/* Gradient overlay to blend with brand colors */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F1A2F]/40 via-transparent to-[#0F1A2F]/80" />
        </div>

        <div className="container mx-auto px-6 max-w-2xl text-center relative z-10">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={isHeroInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* AGENT Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isHeroInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex justify-center mb-8"
            >
              <div className="relative">
                {/* Logo backdrop for better blending */}
                <div className="absolute inset-0 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl" />
                <div className="relative p-8">
                  <img 
                    src={agentLogo} 
                    alt="AGENT" 
                    className="w-32 h-32 lg:w-40 lg:h-40 object-contain drop-shadow-lg"
                    style={{
                      filter: 'drop-shadow(0 0 20px rgba(0, 245, 255, 0.3))'
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Launch Badge */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={isHeroInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="flex justify-center"
            >
              <Badge className="bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]/30 px-6 py-2 text-sm">
                <Sparkles className="w-4 h-4 mr-2" />
                Launching in 3 Months
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={isHeroInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Find Your Perfect Home.{' '}
                <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                  Anywhere.
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
                The location-first rental platform with professional vetting, 3D tours, 
                and escrow protection. Search by State → LGA → Community.
              </p>
            </motion.div>

            {/* Waitlist Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-4 bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 max-w-md mx-auto shadow-2xl"
              initial={{ y: 50, opacity: 0 }}
              animate={isHeroInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              style={{
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder:text-gray-300 h-12 text-center focus:bg-white/25 focus:border-[#00F5FF]/50 transition-all duration-300"
                    required
                  />
                </div>

                <Select value={propertyType} onValueChange={setPropertyType} required>
                  <SelectTrigger className="bg-white/20 backdrop-blur-sm border-white/30 text-white h-12 focus:bg-white/25 focus:border-[#00F5FF]/50 transition-all duration-300">
                    <SelectValue placeholder="What's your rental situation?" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0F1A2F]/95 backdrop-blur-xl border-white/20">
                    {propertyTypes.map((type) => (
                      <SelectItem key={type} value={type} className="text-white hover:bg-white/10 focus:bg-white/10">
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {error && (
                  <div className="flex items-center space-x-2 text-red-400 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-[#00F5FF] hover:bg-[#00F5FF]/90 text-[#0F1A2F] font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#00F5FF]/25 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    <>
                      Join Waitlist
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </div>

              <p className="text-sm text-gray-300 text-center">
                Be the first to experience the future of apartment hunting
              </p>
            </motion.form>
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
              Every Community.{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                Every Apartment.
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Search precisely by location, see transparent pricing, and choose your perfect lease duration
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
              Why Search Anywhere Else?{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                We've Got Everything.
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
              The Future of Apartment Hunting is{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                Location-First.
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
                  <Eye className="w-8 h-8 text-[#00F5FF]" />
                  <h3 className="text-2xl font-bold">Granular Location Search</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Start with your preferred State, narrow down by Local Government Area, 
                  then pinpoint your exact Community. Find apartments exactly where you want to live.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Zap className="w-8 h-8 text-[#00F5FF]" />
                  <h3 className="text-2xl font-bold">Complete Transparency</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  See clear monthly costs, choose your lease duration, and enjoy flexible terms 
                  with no hidden fees. Every apartment is professionally vetted and documented.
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
                <h3 className="text-2xl font-bold">Trusted by Smart Renters</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-center border border-white/10">
                    <div className="text-lg font-semibold">500+ Communities</div>
                    <div className="text-sm text-gray-400">Across multiple states</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-center border border-white/10">
                    <div className="text-lg font-semibold">100% Vetted</div>
                    <div className="text-sm text-gray-400">Apartments with 3D tours</div>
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
              Ready to Find{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] to-cyan-300 bg-clip-text text-transparent">
                Your Perfect Home?
              </span>
            </h2>
            
            <p className="text-xl text-gray-300">
              Join the waitlist for AGENT. Precise location search, vetted apartments, and flexible lease terms await.
            </p>

            <motion.form
              onSubmit={(e) => handleSubmit(e, true)}
              className="space-y-4 max-w-md mx-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={isCtaInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              <div className="flex flex-col sm:flex-row gap-4">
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
                  disabled={isLoading}
                  className="h-12 px-8 bg-[#00F5FF] hover:bg-[#00F5FF]/90 text-[#0F1A2F] font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#00F5FF]/25 hover:scale-105 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    <>
                      Join AGENT Now
                      <ChevronRight className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </div>
              
              {error && (
                <div className="flex items-center space-x-2 text-red-400 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </motion.form>

            <p className="text-sm text-gray-400">
              By joining, you agree to receive updates about AGENT. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>

      <AgentFooter />
    </div>
  );
}