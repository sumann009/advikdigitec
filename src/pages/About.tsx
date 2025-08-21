import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ContactModal from "@/components/sections/ContactModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Users, 
  Target, 
  Award, 
  MapPin,
  ArrowRight,
  Lightbulb,
  Heart,
  Zap
} from "lucide-react";
import analyticsImage from "@/assets/analytics-presentation.jpg";

const About = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We stay ahead of digital trends and leverage cutting-edge technologies to deliver innovative solutions."
    },
    {
      icon: Heart,
      title: "Client-Centric",
      description: "Your success is our priority. We build lasting partnerships through exceptional service and results."
    },
    {
      icon: Award,
      title: "Excellence", 
      description: "We maintain the highest standards in everything we do, from strategy to execution."
    },
    {
      icon: Zap,
      title: "Agility",
      description: "We adapt quickly to market changes and deliver solutions with speed and precision."
    }
  ];

  const locations = [
    { city: "Delhi", description: "Our headquarters and strategic center" },
    { city: "Mumbai", description: "Financial hub operations" },
    { city: "Noida", description: "Technology and development center" },
    { city: "Hyderabad", description: "South India operations" },
    { city: "Bangalore", description: "Innovation and startup focus" },
    { city: "Patna", description: "Eastern region coverage" },
    { city: "Ranchi", description: "Emerging markets specialist" }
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
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  About{" "}
                  <span className="gradient-text">AdvikDigitech</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  We are a full-service digital marketing agency passionate about helping businesses 
                  grow through creative strategies, innovative technology, and data-driven results.
                </p>
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">500+</div>
                    <div className="text-sm text-muted-foreground">Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">150+</div>
                    <div className="text-sm text-muted-foreground">Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">7</div>
                    <div className="text-sm text-muted-foreground">Cities</div>
                  </div>
                </div>
                <Button 
                  variant="hero" 
                  size="lg" 
                  onClick={handleContactClick}
                  className="group"
                >
                  Work With Us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              
              <div className="relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <img
                  src={analyticsImage}
                  alt="AdvikDigitech team presenting analytics and strategies"
                  className="w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 via-transparent to-brand-teal/20 rounded-3xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 border-brand-orange/20 animate-slide-up">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-orange to-brand-orange-light rounded-2xl flex items-center justify-center mb-6">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower businesses of all sizes with innovative digital marketing solutions 
                    that drive sustainable growth, enhance brand visibility, and create meaningful 
                    connections with their target audiences.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-brand-teal/10 to-brand-teal/5 border-brand-teal/20 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-teal-light rounded-2xl flex items-center justify-center mb-6">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To become India's most trusted digital marketing partner, known for our 
                    creativity, innovation, and ability to transform businesses through 
                    strategic digital solutions and exceptional service delivery.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our{" "}
                <span className="gradient-text">Core Values</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The principles that guide everything we do and define our commitment to excellence.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <Card 
                    key={index} 
                    className="text-center bg-card/50 backdrop-blur-sm hover:bg-card card-hover animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Locations */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our{" "}
                <span className="gradient-text">Locations</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Strategically positioned across India to serve you better with local expertise and global standards.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {locations.map((location, index) => (
                <Card 
                  key={index} 
                  className="group hover:bg-card-hover card-hover animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-violet to-brand-violet-light rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                      {location.city}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {location.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Digital Journey?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's work together to transform your business and achieve remarkable growth.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Get In Touch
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

export default About;