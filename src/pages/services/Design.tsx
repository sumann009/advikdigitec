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
  Layout,
  Users,
  Award,
  ArrowRight,
  CheckCircle,
  Star
} from "lucide-react";
import designHero from "@/assets/design-hero.jpg";

const Design = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const services = [
    {
      title: "User Experience Design",
      description: "Create intuitive and engaging user experiences that convert visitors into customers.",
      features: ["User Research", "Wireframing", "Prototyping", "Usability Testing"],
      price: "Starting at ₹35,000/project"
    },
    {
      title: "Brand Identity",
      description: "Develop a cohesive brand identity that reflects your values and resonates with your audience.",
      features: ["Brand Strategy", "Visual Identity", "Brand Guidelines", "Logo Design"],
      price: "Starting at ₹45,000/project"
    },
    {
      title: "Print Design",
      description: "Professional print design solutions for brochures, flyers, business cards, and marketing materials.",
      features: ["Brochure Design", "Business Cards", "Flyers & Posters", "Marketing Collaterals"],
      price: "Starting at ₹8,000/project"
    },
    {
      title: "Digital Design",
      description: "Eye-catching digital designs for websites, social media, and online marketing campaigns.",
      features: ["Web Graphics", "Social Media Graphics", "Banner Ads", "Email Templates"],
      price: "Starting at ₹12,000/project"
    },
    {
      title: "Logo Designing",
      description: "Create memorable and impactful logos that represent your brand's essence and values.",
      features: ["Concept Development", "Multiple Variations", "Vector Files", "Brand Guidelines"],
      price: "Starting at ₹15,000/project"
    },
    {
      title: "Marketing Collaterals",
      description: "Comprehensive marketing materials that support your sales and marketing efforts.",
      features: ["Sales Presentations", "Product Catalogs", "Trade Show Materials", "Corporate Brochures"],
      price: "Starting at ₹20,000/project"
    },
    {
      title: "Packaging Design",
      description: "Innovative packaging designs that attract customers and enhance product appeal.",
      features: ["Package Structure", "Label Design", "Product Photography", "3D Mockups"],
      price: "Starting at ₹25,000/project"
    },
    {
      title: "Website UI/UX",
      description: "Modern and responsive website designs that provide exceptional user experiences.",
      features: ["Responsive Design", "User Interface", "Mobile Optimization", "Conversion Optimization"],
      price: "Starting at ₹40,000/project"
    }
  ];

  const benefits = [
    {
      icon: Eye,
      title: "Visual Impact",
      description: "Designs that capture attention and leave lasting impressions"
    },
    {
      icon: Brush,
      title: "Creative Excellence",
      description: "Award-winning creative team with proven design expertise"
    },
    {
      icon: Layout,
      title: "Strategic Design",
      description: "Design solutions aligned with your business objectives"
    },
    {
      icon: Users,
      title: "User-Centered",
      description: "Designs focused on user needs and behaviors"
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
                <div className="inline-flex items-center px-4 py-2 bg-brand-teal/10 rounded-full mb-6">
                  <Palette className="w-5 h-5 text-brand-teal mr-2" />
                  <span className="text-brand-teal font-semibold">Design Services</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  Create Impact with{" "}
                  <span className="gradient-text">Exceptional Design</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Transform your brand with our creative design solutions that captivate audiences, 
                  communicate your message effectively, and drive business growth.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="hero" 
                    size="lg" 
                    onClick={handleContactClick}
                    className="group pulse-glow"
                  >
                    Start Your Design Project
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline" size="lg">
                    View Portfolio
                  </Button>
                </div>
              </div>
              
              <div className="relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <img
                  src={designHero}
                  alt="Creative design team working on brand identity and UI/UX"
                  className="w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/20 via-transparent to-brand-violet/20 rounded-3xl"></div>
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
                      <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-teal-light rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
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
                Our Design{" "}
                <span className="gradient-text">Services</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive design solutions that bring your vision to life and create meaningful connections with your audience.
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
              Ready to Transform Your Brand with Great Design?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's create stunning designs that tell your story and captivate your audience.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Your Design Project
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

export default Design;