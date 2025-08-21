import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ContactModal from "@/components/sections/ContactModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Code, 
  Smartphone, 
  Globe, 
  Shield,
  Zap,
  Database,
  ArrowRight,
  CheckCircle,
  Star
} from "lucide-react";
import developmentHero from "@/assets/development-hero.jpg";

const Development = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const services = [
    {
      title: "Website & Microsite Development",
      description: "Custom websites and microsites built with modern technologies for optimal performance.",
      features: ["Responsive Design", "SEO Optimized", "Fast Loading", "CMS Integration"],
      price: "Starting at ₹50,000/project"
    },
    {
      title: "Mobile Apps & Websites",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      features: ["iOS & Android", "Cross-platform", "App Store Optimization", "Push Notifications"],
      price: "Starting at ₹80,000/project"
    },
    {
      title: "Content Management Systems (CMS)",
      description: "Custom CMS solutions that make content management simple and efficient.",
      features: ["WordPress", "Custom CMS", "User Management", "Content Workflows"],
      price: "Starting at ₹40,000/project"
    },
    {
      title: "Website Maintenance & Security",
      description: "Comprehensive website maintenance and security services to keep your site running smoothly.",
      features: ["Regular Updates", "Security Monitoring", "Backup Solutions", "Performance Optimization"],
      price: "Starting at ₹8,000/month"
    },
    {
      title: "E-commerce Development",
      description: "Full-featured e-commerce solutions that drive sales and provide seamless shopping experiences.",
      features: ["Online Store", "Payment Integration", "Inventory Management", "Order Processing"],
      price: "Starting at ₹75,000/project"
    },
    {
      title: "Custom Web Applications",
      description: "Tailored web applications built to meet your specific business requirements.",
      features: ["Custom Development", "Database Design", "API Integration", "Scalable Architecture"],
      price: "Starting at ₹100,000/project"
    },
    {
      title: "API Development",
      description: "Robust API solutions that enable seamless integration and data exchange.",
      features: ["RESTful APIs", "API Documentation", "Third-party Integration", "Authentication"],
      price: "Starting at ₹30,000/project"
    },
    {
      title: "Performance Optimization",
      description: "Optimize your website's speed, performance, and user experience for better conversions.",
      features: ["Speed Optimization", "Core Web Vitals", "Database Optimization", "CDN Setup"],
      price: "Starting at ₹20,000/project"
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized for speed and performance across all devices"
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security and 99.9% uptime guarantee"
    },
    {
      icon: Globe,
      title: "Scalable Solutions",
      description: "Built to grow with your business needs"
    },
    {
      icon: Database,
      title: "Modern Technology",
      description: "Latest frameworks and development practices"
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
                <div className="inline-flex items-center px-4 py-2 bg-brand-violet/10 rounded-full mb-6">
                  <Code className="w-5 h-5 text-brand-violet mr-2" />
                  <span className="text-brand-violet font-semibold">Development Services</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  Build the Future with{" "}
                  <span className="gradient-text">Modern Development</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Custom web and mobile development solutions built with cutting-edge technologies 
                  to deliver exceptional performance, security, and user experiences.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="hero" 
                    size="lg" 
                    onClick={handleContactClick}
                    className="group pulse-glow"
                  >
                    Start Development
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline" size="lg">
                    View Projects
                  </Button>
                </div>
              </div>
              
              <div className="relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <img
                  src={developmentHero}
                  alt="Development team coding websites and mobile applications"
                  className="w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-violet/20 via-transparent to-brand-orange/20 rounded-3xl"></div>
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
                      <div className="w-16 h-16 bg-gradient-to-br from-brand-violet to-brand-violet-light rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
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
                Our Development{" "}
                <span className="gradient-text">Services</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive development solutions using the latest technologies to build robust, scalable applications.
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
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's bring your ideas to life with cutting-edge development solutions.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Your Project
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

export default Development;