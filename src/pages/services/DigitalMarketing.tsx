import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ContactModal from "@/components/sections/ContactModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Search, 
  TrendingUp, 
  Target, 
  BarChart,
  Users,
  Globe,
  ArrowRight,
  CheckCircle,
  Star
} from "lucide-react";
import digitalMarketingHero from "@/assets/digital-marketing-hero.jpg";

const DigitalMarketing = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const services = [
    {
      title: "SEO Optimization",
      description: "Boost your search engine rankings and drive organic traffic with our comprehensive SEO strategies.",
      features: ["Keyword Research", "On-Page SEO", "Technical SEO", "Link Building"],
      price: "Starting at ₹25,000/month"
    },
    {
      title: "Social Media Marketing",
      description: "Engage your audience and build brand awareness across all major social media platforms.",
      features: ["Content Strategy", "Social Media Management", "Paid Advertising", "Community Building"],
      price: "Starting at ₹20,000/month"
    },
    {
      title: "Digital Media Planning",
      description: "Strategic media planning and buying to maximize your advertising ROI across digital channels.",
      features: ["Media Strategy", "Campaign Planning", "Budget Optimization", "Performance Tracking"],
      price: "Starting at ₹30,000/month"
    },
    {
      title: "Influencer & Celebrity Campaigns",
      description: "Leverage the power of influencers and celebrities to amplify your brand message.",
      features: ["Influencer Identification", "Campaign Management", "Contract Negotiation", "ROI Tracking"],
      price: "Starting at ₹50,000/campaign"
    },
    {
      title: "Enhanced Brand Content (A+ Content)",
      description: "Create compelling A+ content for Amazon and other e-commerce platforms to boost conversions.",
      features: ["A+ Content Creation", "Enhanced Brand Pages", "Comparison Charts", "Lifestyle Images"],
      price: "Starting at ₹15,000/project"
    },
    {
      title: "Ecommerce & Quick Commerce Solutions",
      description: "Complete e-commerce marketing solutions to drive sales and customer acquisition.",
      features: ["Marketplace Management", "Product Listing Optimization", "Advertising", "Analytics"],
      price: "Starting at ₹35,000/month"
    },
    {
      title: "Digital Strategy Consulting",
      description: "Comprehensive digital strategy consulting to align your marketing efforts with business goals.",
      features: ["Strategy Development", "Competitive Analysis", "Market Research", "Action Plans"],
      price: "Starting at ₹40,000/project"
    },
    {
      title: "Google Analytics & Reporting",
      description: "Data-driven insights and comprehensive reporting to measure and optimize your digital performance.",
      features: ["Analytics Setup", "Custom Dashboards", "Performance Reports", "Insights & Recommendations"],
      price: "Starting at ₹12,000/month"
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Increased ROI",
      description: "Average 300% improvement in return on investment"
    },
    {
      icon: Target,
      title: "Targeted Reach",
      description: "Precise audience targeting for maximum impact"
    },
    {
      icon: BarChart,
      title: "Data-Driven Results",
      description: "Comprehensive analytics and performance tracking"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Certified digital marketing professionals"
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
                  <Search className="w-5 h-5 text-brand-orange mr-2" />
                  <span className="text-brand-orange font-semibold">Digital Marketing</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  Drive Growth with{" "}
                  <span className="gradient-text">Digital Marketing</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Comprehensive digital marketing solutions designed to boost your online presence, 
                  engage your target audience, and drive measurable business growth.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="hero" 
                    size="lg" 
                    onClick={handleContactClick}
                    className="group pulse-glow"
                  >
                    Get Started Today
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline" size="lg">
                    View Case Studies
                  </Button>
                </div>
              </div>
              
              <div className="relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <img
                  src={digitalMarketingHero}
                  alt="Digital marketing team working on SEO and analytics"
                  className="w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 via-transparent to-brand-teal/20 rounded-3xl"></div>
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
                Our Digital Marketing{" "}
                <span className="gradient-text">Services</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive digital marketing solutions tailored to your business needs and goals.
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
              Ready to Accelerate Your Digital Growth?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's create a customized digital marketing strategy that drives real results for your business.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Your Digital Journey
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

export default DigitalMarketing;