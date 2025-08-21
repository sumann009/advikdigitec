import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ContactModal from "@/components/sections/ContactModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Code, 
  Smartphone, 
  Zap, 
  Shield,
  ArrowRight,
  CheckCircle,
  Award,
  Users,
  Globe
} from "lucide-react";

const WebsiteDevelopment = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const features = [
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Websites that look and work perfectly on all devices and screen sizes."
    },
    {
      icon: Zap,
      title: "Fast Performance",
      description: "Optimized for speed with fast loading times and smooth user experience."
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Built with security best practices and reliable hosting solutions."
    },
    {
      icon: Code,
      title: "Modern Technology",
      description: "Latest frameworks and technologies for scalable, maintainable code."
    }
  ];

  const packages = [
    {
      name: "Basic Website",
      price: "₹50,000",
      features: [
        "Up to 5 Pages",
        "Responsive Design",
        "Contact Form",
        "Basic SEO Setup",
        "Social Media Integration",
        "1 Month Support"
      ],
      recommended: false
    },
    {
      name: "Professional Website",
      price: "₹100,000",
      features: [
        "Up to 15 Pages",
        "Custom Design",
        "CMS Integration",
        "Advanced SEO",
        "Analytics Setup",
        "Performance Optimization",
        "3 Months Support"
      ],
      recommended: true
    },
    {
      name: "Enterprise Website",
      price: "₹200,000",
      features: [
        "Unlimited Pages",
        "Custom Development",
        "Advanced Features",
        "E-commerce Ready",
        "Multi-language Support",
        "Custom Integrations",
        "6 Months Support",
        "Dedicated Manager"
      ],
      recommended: false
    }
  ];

  const technologies = [
    "React", "Next.js", "Node.js", "WordPress", "Shopify", "PHP", "JavaScript", "TypeScript"
  ];

  const process = [
    {
      step: "01",
      title: "Planning & Strategy",
      description: "Understanding requirements, goals, and creating detailed project roadmap."
    },
    {
      step: "02", 
      title: "Design & Prototyping",
      description: "Creating wireframes, mockups, and interactive prototypes for approval."
    },
    {
      step: "03",
      title: "Development",
      description: "Building the website with clean, scalable code and modern technologies."
    },
    {
      step: "04",
      title: "Testing & Launch",
      description: "Comprehensive testing, optimization, and smooth deployment to production."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header onContactClick={handleContactClick} />
      
      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-brand-violet/10 rounded-full mb-6 animate-fade-in">
              <Code className="w-5 h-5 text-brand-violet mr-2" />
              <span className="text-brand-violet font-semibold">Website Development</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              Build Powerful{" "}
              <span className="gradient-text">Web Experiences</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Custom websites built with modern technologies that deliver exceptional performance, 
              security, and user experiences that drive business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in" style={{ animationDelay: '0.4s' }}>
              <Button 
                variant="hero" 
                size="lg" 
                onClick={handleContactClick}
                className="group pulse-glow"
              >
                Start Your Project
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
                Modern Website{" "}
                <span className="gradient-text">Features</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Every website we build includes these essential features for success in today's digital world.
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
                      <div className="w-16 h-16 bg-gradient-to-br from-brand-violet to-brand-violet-light rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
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

        {/* Technologies */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold mb-8">Technologies We Use</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {technologies.map((tech, index) => (
                <div 
                  key={index} 
                  className="px-6 py-3 bg-card/80 backdrop-blur-sm rounded-full border border-border/50 hover:border-primary/50 transition-colors animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="font-semibold text-foreground">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Website Development{" "}
                <span className="gradient-text">Packages</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose the perfect package for your website needs and budget.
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
        <section className="py-24 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Development{" "}
                <span className="gradient-text">Process</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A structured approach that ensures quality, timely delivery, and exceptional results.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <Card 
                  key={index} 
                  className="text-center bg-card/80 backdrop-blur-sm hover:bg-card card-hover animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-violet to-brand-orange rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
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
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { icon: Globe, number: "200+", label: "Websites Delivered" },
                { icon: Users, number: "100%", label: "Client Satisfaction" },
                { icon: Award, number: "99.9%", label: "Uptime Guarantee" },
                { icon: Zap, number: "<3s", label: "Average Load Time" },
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
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Build Your Website?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's create a website that represents your brand and drives business growth.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Development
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

export default WebsiteDevelopment;