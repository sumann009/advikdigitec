import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ContactModal from "@/components/sections/ContactModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Video, 
  Camera, 
  Film, 
  Image,
  Play,
  Award,
  ArrowRight,
  CheckCircle,
  Star
} from "lucide-react";
import productionHero from "@/assets/production-hero.jpg";

const Production = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const services = [
    {
      title: "Concept Shoot",
      description: "Creative concept photography and videography that tells your brand story effectively.",
      features: ["Creative Direction", "Professional Lighting", "Post-Production", "Multiple Concepts"],
      price: "Starting at ₹25,000/project"
    },
    {
      title: "Logo Reveal Videos",
      description: "Animated logo reveals that make a lasting impression and enhance brand recognition.",
      features: ["Custom Animation", "Sound Design", "Multiple Formats", "Brand Integration"],
      price: "Starting at ₹15,000/project"
    },
    {
      title: "Digital Films",
      description: "High-quality digital films and commercials that engage audiences and drive action.",
      features: ["Script Writing", "Professional Filming", "Post-Production", "Multiple Versions"],
      price: "Starting at ₹80,000/project"
    },
    {
      title: "Product Explainer Videos",
      description: "Clear and engaging explainer videos that showcase your products and their benefits.",
      features: ["Script Development", "Animation", "Voiceover", "Call-to-Action"],
      price: "Starting at ₹30,000/project"
    },
    {
      title: "Ecommerce Photography",
      description: "Professional product photography optimized for e-commerce platforms and online sales.",
      features: ["Product Photography", "Lifestyle Shots", "360° Views", "Image Optimization"],
      price: "Starting at ₹5,000/product"
    },
    {
      title: "2D Animation Videos",
      description: "Engaging 2D animated videos that simplify complex concepts and entertain audiences.",
      features: ["Character Design", "Storyboarding", "Animation", "Sound Integration"],
      price: "Starting at ₹40,000/project"
    },
    {
      title: "Corporate Videos",
      description: "Professional corporate videos for training, presentations, and company communications.",
      features: ["Corporate Messaging", "Professional Editing", "Multi-Language", "Distribution Ready"],
      price: "Starting at ₹50,000/project"
    },
    {
      title: "Social Media Content",
      description: "Creative video and photo content optimized for social media platforms and engagement.",
      features: ["Platform Optimization", "Trending Formats", "Consistent Branding", "Engagement Focus"],
      price: "Starting at ₹12,000/month"
    }
  ];

  const benefits = [
    {
      icon: Camera,
      title: "Professional Quality",
      description: "High-end equipment and experienced production team"
    },
    {
      icon: Film,
      title: "Creative Excellence",
      description: "Award-winning creative direction and storytelling"
    },
    {
      icon: Play,
      title: "Fast Turnaround",
      description: "Efficient production process with quick delivery"
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Content that drives engagement and conversions"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header onContactClick={handleContactClick} />
      
      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 bg-brand-orange/10 rounded-full mb-6">
                  <Video className="w-5 h-5 text-brand-orange mr-2" />
                  <span className="text-brand-orange font-semibold">Production Services</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  Tell Your Story with{" "}
                  <span className="gradient-text">Premium Production</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  High-quality video production, photography, and creative content that captures attention, 
                  engages audiences, and drives meaningful results for your brand.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="hero" 
                    size="lg" 
                    onClick={handleContactClick}
                    className="group pulse-glow"
                  >
                    Start Production
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline" size="lg">
                    View Our Work
                  </Button>
                </div>
              </div>
              
              <div className="relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <img
                  src={productionHero}
                  alt="Video production team filming and editing creative content"
                  className="w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 via-transparent to-brand-violet/20 rounded-3xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <Card 
                    key={index} 
                    className="text-center bg-card hover:bg-card-hover card-hover animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-brand-orange to-brand-orange-light rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-bold mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-24 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our Production{" "}
                <span className="gradient-text">Services</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Professional video production, photography, and creative content services that bring your vision to life.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card 
                  key={index} 
                  className="group relative overflow-hidden bg-card/80 backdrop-blur-sm hover:bg-card card-hover animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-success mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="text-lg font-bold text-primary mb-4">
                      {service.price}
                    </div>

                    <Button 
                      variant="hero" 
                      onClick={handleContactClick}
                      className="w-full group/btn"
                    >
                      Get Quote
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Create Compelling Content?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's produce high-quality content that tells your story and engages your audience.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Your Production
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      </main>

      <Footer onContactClick={handleContactClick} />
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={handleCloseContactModal} 
      />
    </div>
  );
};

export default Production;