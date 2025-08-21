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
  ArrowRight,
  CheckCircle,
  Award,
  Users,
  Zap
} from "lucide-react";

const SEOOptimization = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const features = [
    {
      icon: Search,
      title: "Keyword Research & Analysis",
      description: "Comprehensive keyword research to identify high-value opportunities and search intent."
    },
    {
      icon: Target,
      title: "On-Page SEO Optimization",
      description: "Optimize your website's content, meta tags, and structure for better search rankings."
    },
    {
      icon: BarChart,
      title: "Technical SEO Audit",
      description: "Complete technical analysis and optimization for crawlability and site performance."
    },
    {
      icon: TrendingUp,
      title: "Link Building Strategy",
      description: "High-quality backlink acquisition from authoritative and relevant websites."
    }
  ];

  const packages = [
    {
      name: "Starter SEO",
      price: "₹25,000/month",
      features: [
        "Keyword Research (up to 20 keywords)",
        "On-Page SEO (up to 10 pages)",
        "Technical SEO Audit",
        "Monthly Performance Report",
        "Google Analytics Setup"
      ],
      recommended: false
    },
    {
      name: "Professional SEO",
      price: "₹50,000/month",
      features: [
        "Keyword Research (up to 50 keywords)",
        "On-Page SEO (up to 25 pages)",
        "Technical SEO Optimization",
        "Link Building (5 quality links/month)",
        "Competitor Analysis",
        "Monthly Strategy Sessions",
        "Detailed Analytics Reports"
      ],
      recommended: true
    },
    {
      name: "Enterprise SEO",
      price: "₹100,000/month",
      features: [
        "Unlimited Keyword Research",
        "Complete Site SEO Optimization",
        "Advanced Technical SEO",
        "Aggressive Link Building Campaign",
        "Content Strategy & Creation",
        "Weekly Performance Reviews",
        "Dedicated Account Manager",
        "Custom SEO Tools & Dashboards"
      ],
      recommended: false
    }
  ];

  const process = [
    {
      step: "01",
      title: "SEO Audit & Analysis",
      description: "Comprehensive analysis of your current SEO performance and competitive landscape."
    },
    {
      step: "02", 
      title: "Strategy Development",
      description: "Create a custom SEO strategy tailored to your business goals and target audience."
    },
    {
      step: "03",
      title: "Implementation",
      description: "Execute on-page, technical, and off-page SEO optimizations systematically."
    },
    {
      step: "04",
      title: "Monitoring & Reporting",
      description: "Continuous monitoring and detailed reporting on rankings, traffic, and conversions."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header onContactClick={handleContactClick} />
      
      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-brand-orange/10 rounded-full mb-6 animate-fade-in">
              <Search className="w-5 h-5 text-brand-orange mr-2" />
              <span className="text-brand-orange font-semibold">SEO Optimization</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              Dominate Search Results with{" "}
              <span className="gradient-text">Expert SEO</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Boost your organic visibility, drive qualified traffic, and increase conversions with our 
              data-driven SEO strategies that deliver measurable results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in" style={{ animationDelay: '0.4s' }}>
              <Button 
                variant="hero" 
                size="lg" 
                onClick={handleContactClick}
                className="group pulse-glow"
              >
                Get SEO Audit
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                View Case Studies
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Comprehensive{" "}
                <span className="gradient-text">SEO Services</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to improve your search engine rankings and drive organic growth.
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
                      <div className="w-16 h-16 bg-gradient-to-br from-brand-orange to-brand-orange-light rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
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
                Choose Your{" "}
                <span className="gradient-text">SEO Package</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Flexible SEO packages designed to meet businesses of all sizes and budgets.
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
                      Recommended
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
                Our SEO{" "}
                <span className="gradient-text">Process</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A proven methodology that delivers consistent SEO results for our clients.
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
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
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
                { icon: TrendingUp, number: "300%", label: "Average Traffic Increase" },
                { icon: Award, number: "95%", label: "Client Retention Rate" },
                { icon: Users, number: "200+", label: "Successful SEO Projects" },
                { icon: Zap, number: "90", label: "Days Average to Page 1" },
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
              Ready to Dominate Search Results?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's create an SEO strategy that drives organic growth and increases your revenue.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Your SEO Journey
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

export default SEOOptimization;