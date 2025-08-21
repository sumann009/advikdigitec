import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ContactModal from "@/components/sections/ContactModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Search, 
  Palette, 
  Code, 
  Video,
  ArrowRight,
  CheckCircle,
  Star
} from "lucide-react";

const Services = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const mainServices = [
    {
      icon: Search,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing solutions to boost your online presence and drive growth.",
      services: [
        "SEO Optimization",
        "Social Media Marketing", 
        "Digital Media Planning",
        "Influencer & Celebrity Campaigns",
        "Enhanced Brand Content (A+ Content)",
        "Ecommerce & Quick Commerce Solutions",
        "Digital Strategy Consulting",
        "Google Analytics & Reporting"
      ],
      color: "brand-orange"
    },
    {
      icon: Palette,
      title: "Design",
      description: "Creative design solutions that captivate your audience and strengthen your brand identity.",
      services: [
        "User Experience Design",
        "Brand Identity",
        "Print Design", 
        "Digital Design",
        "Logo Designing",
        "Marketing Collaterals",
        "Packaging Design",
        "Website UI/UX"
      ],
      color: "brand-teal"
    },
    {
      icon: Code,
      title: "Development",
      description: "Modern web and mobile development solutions built with cutting-edge technologies.",
      services: [
        "Website & Microsite Development",
        "Mobile Apps & Websites",
        "Content Management Systems (CMS)",
        "Website Maintenance & Security",
        "E-commerce Development",
        "Custom Web Applications",
        "API Development",
        "Performance Optimization"
      ],
      color: "brand-violet"
    },
    {
      icon: Video,
      title: "Production",
      description: "High-quality video and photography services that tell your brand story effectively.",
      services: [
        "Concept Shoot",
        "Logo Reveal Videos",
        "Digital Films",
        "Product Explainer Videos", 
        "Ecommerce Photography",
        "2D Animation Videos",
        "Corporate Videos",
        "Social Media Content"
      ],
      color: "brand-orange"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header onContactClick={handleContactClick} />
      
      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Complete Digital Solutions for{" "}
              <span className="gradient-text">Every Business Need</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
              From strategy to execution, we provide comprehensive services across digital marketing, 
              design, development, and production to help your brand succeed in the digital world.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {mainServices.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <Card 
                    key={index} 
                    className="group relative overflow-hidden bg-card hover:bg-card-hover card-hover animate-slide-up"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <CardContent className="p-8">
                      {/* Header */}
                      <div className="flex items-center mb-6">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${service.color} to-${service.color}-light flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                            <span className="text-sm text-muted-foreground ml-2">(5.0)</span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Services List */}
                      <div className="grid grid-cols-2 gap-3 mb-8">
                        {service.services.map((subService, idx) => (
                          <div key={idx} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-success mr-2 flex-shrink-0" />
                            <span>{subService}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="flex space-x-4">
                        <Button 
                          variant="hero" 
                          onClick={handleContactClick}
                          className="flex-1 group/btn"
                        >
                          Get Started
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                asChild
              >
                <a href={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  Learn More
                </a>
              </Button>
                      </div>
                    </CardContent>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your project and create a customized solution that drives results.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Your Project Today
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

export default Services;