import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ContactModal from "@/components/sections/ContactModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Palette, 
  Eye, 
  Brush, 
  Target,
  ArrowRight,
  CheckCircle,
  Award,
  Users,
  Heart
} from "lucide-react";

const BrandIdentity = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const features = [
    {
      icon: Eye,
      title: "Visual Identity System",
      description: "Complete visual identity including logo, colors, typography, and brand elements."
    },
    {
      icon: Brush,
      title: "Brand Guidelines",
      description: "Comprehensive brand guidelines to ensure consistent application across all touchpoints."
    },
    {
      icon: Target,
      title: "Brand Strategy",
      description: "Strategic brand positioning and messaging that resonates with your target audience."
    },
    {
      icon: Palette,
      title: "Brand Applications",
      description: "Practical applications across business cards, letterheads, and marketing materials."
    }
  ];

  const packages = [
    {
      name: "Startup Identity",
      price: "₹45,000",
      features: [
        "Logo Design (3 concepts)",
        "Color Palette",
        "Typography Selection",
        "Basic Brand Guidelines",
        "Business Card Design",
        "2 Revisions"
      ],
      recommended: false
    },
    {
      name: "Professional Identity",
      price: "₹85,000",
      features: [
        "Logo Design (5 concepts)",
        "Complete Visual Identity",
        "Comprehensive Brand Guidelines", 
        "Business Stationery Suite",
        "Brand Applications",
        "Social Media Templates",
        "Unlimited Revisions"
      ],
      recommended: true
    },
    {
      name: "Enterprise Identity",
      price: "₹150,000",
      features: [
        "Complete Brand Strategy",
        "Logo & Identity System",
        "Brand Guidelines Manual",
        "Full Stationery Suite",
        "Marketing Collaterals",
        "Digital Brand Assets",
        "Brand Workshop Session",
        "Ongoing Brand Support"
      ],
      recommended: false
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Research",
      description: "Understanding your business, audience, and competitive landscape."
    },
    {
      step: "02", 
      title: "Strategy Development",
      description: "Developing brand positioning, personality, and messaging strategy."
    },
    {
      step: "03",
      title: "Visual Identity Creation",
      description: "Designing logo, color palette, typography, and visual elements."
    },
    {
      step: "04",
      title: "Guidelines & Applications",
      description: "Creating brand guidelines and practical brand applications."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header onContactClick={handleContactClick} />
      
      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-brand-teal/10 rounded-full mb-6 animate-fade-in">
              <Palette className="w-5 h-5 text-brand-teal mr-2" />
              <span className="text-brand-teal font-semibold">Brand Identity Design</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              Create a Memorable{" "}
              <span className="gradient-text">Brand Identity</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Build a strong, cohesive brand identity that reflects your values, connects with your audience, 
              and sets you apart from the competition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in" style={{ animationDelay: '0.4s' }}>
              <Button 
                variant="hero" 
                size="lg" 
                onClick={handleContactClick}
                className="group pulse-glow"
              >
                Start Your Brand
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                View Portfolio
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Complete Brand Identity{" "}
                <span className="gradient-text">Solutions</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to build a strong, consistent brand presence across all channels.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card 
                    key={index} 
                    className="text-center bg-card hover:bg-card-hover card-hover animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-teal-light rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-bold mb-3">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="py-24 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Brand Identity{" "}
                <span className="gradient-text">Packages</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose the perfect package to establish your brand identity and make a lasting impression.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <Card 
                  key={index} 
                  className={`relative overflow-hidden ${pkg.recommended ? 'border-primary shadow-xl scale-105' : 'bg-card hover:bg-card-hover'} card-hover animate-slide-up`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {pkg.recommended && (
                    <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <div className="text-3xl font-bold text-primary mb-6">{pkg.price}</div>
                    
                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-success mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      variant={pkg.recommended ? "hero" : "outline"} 
                      onClick={handleContactClick}
                      className="w-full"
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Design{" "}
                <span className="gradient-text">Process</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A collaborative approach that ensures your brand identity truly represents your vision.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <Card 
                  key={index} 
                  className="text-center bg-card hover:bg-card-hover card-hover animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                      <span className="text-white font-bold text-lg">{step.step}</span>
                    </div>
                    <h3 className="font-bold mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { icon: Award, number: "150+", label: "Brand Identities Created" },
                { icon: Users, number: "98%", label: "Client Satisfaction" },
                { icon: Heart, number: "50+", label: "Award-Winning Designs" },
                { icon: Target, number: "100%", label: "Custom Solutions" },
              ].map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <IconComponent className="w-8 h-8 text-primary mx-auto mb-4" />
                    <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Build Your Brand Identity?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's create a brand identity that tells your story and connects with your audience.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Your Brand Project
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

export default BrandIdentity;