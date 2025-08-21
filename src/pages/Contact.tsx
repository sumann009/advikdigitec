import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ContactModal from "@/components/sections/ContactModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Mail, 
  Phone, 
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
  Calendar
} from "lucide-react";

const Contact = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseContactModal = () => {
    setIsContactModalOpen(false);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us an email anytime",
      contact: "advikdigitc@gmil.com",
      action: "Send Email"
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak with our team directly",
      contact: "+91 XXX XXX XXXX",
      action: "Call Now"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with us in real-time",
      contact: "Available 9 AM - 6 PM IST",
      action: "Start Chat"
    },
    {
      icon: Calendar,
      title: "Schedule Meeting",
      description: "Book a consultation call",
      contact: "Free 30-minute consultation",
      action: "Book Now"
    }
  ];

  const offices = [
    {
      city: "Delhi",
      address: "Connaught Place, New Delhi",
      phone: "+91 XXX XXX XXXX",
      email: "delhi@advikdigitech.com"
    },
    {
      city: "Mumbai", 
      address: "Bandra Kurla Complex, Mumbai",
      phone: "+91 XXX XXX XXXX",
      email: "mumbai@advikdigitech.com"
    },
    {
      city: "Noida",
      address: "Sector 62, Noida, UP",
      phone: "+91 XXX XXX XXXX", 
      email: "noida@advikdigitech.com"
    },
    {
      city: "Hyderabad",
      address: "HITEC City, Hyderabad",
      phone: "+91 XXX XXX XXXX",
      email: "hyderabad@advikdigitech.com"
    },
    {
      city: "Bangalore",
      address: "Koramangala, Bangalore",
      phone: "+91 XXX XXX XXXX",
      email: "bangalore@advikdigitech.com"
    },
    {
      city: "Patna",
      address: "Boring Road, Patna",
      phone: "+91 XXX XXX XXXX",
      email: "patna@advikdigitech.com"
    },
    {
      city: "Ranchi",
      address: "Main Road, Ranchi",
      phone: "+91 XXX XXX XXXX",
      email: "ranchi@advikdigitech.com"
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
              Get In{" "}
              <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Ready to transform your business? We'd love to hear about your project and 
              discuss how we can help you achieve your digital marketing goals.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow animate-bounce-in"
              style={{ animationDelay: '0.4s' }}
            >
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Choose Your Preferred{" "}
                <span className="gradient-text">Contact Method</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We're here to help! Reach out to us through any of these convenient methods.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactMethods.map((method, index) => {
                const IconComponent = method.icon;
                return (
                  <Card 
                    key={index} 
                    className="group text-center bg-card hover:bg-card-hover card-hover animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                        {method.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {method.description}
                      </p>
                      <div className="text-sm font-medium mb-4">
                        {method.contact}
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full group-hover:border-primary group-hover:text-primary"
                        onClick={handleContactClick}
                      >
                        {method.action}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Business Hours */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <div className="flex items-center mb-4">
                  <Clock className="w-8 h-8 text-primary mr-3" />
                  <h3 className="text-2xl font-bold">Business Hours</h3>
                </div>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex justify-between items-center">
                    <span>Monday - Friday:</span>
                    <span className="font-semibold">9:00 AM - 6:00 PM IST</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Saturday:</span>
                    <span className="font-semibold">10:00 AM - 4:00 PM IST</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Sunday:</span>
                    <span className="font-semibold">Closed</span>
                  </div>
                </div>
              </div>
              <div className="text-center md:text-right">
                <p className="text-muted-foreground mb-4">
                  Need urgent assistance outside business hours?
                </p>
                <Button variant="hero" onClick={handleContactClick}>
                  Emergency Contact
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our{" "}
                <span className="gradient-text">Office Locations</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Visit us at any of our convenient locations across India for in-person consultations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {offices.map((office, index) => (
                <Card 
                  key={index} 
                  className="group hover:bg-card-hover card-hover animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-violet to-brand-violet-light rounded-xl flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {office.city}
                      </h3>
                    </div>
                    
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div className="flex items-start">
                        <MapPin className="w-4 h-4 mt-0.5 mr-2 text-primary" />
                        <span>{office.address}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2 text-primary" />
                        <span>{office.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2 text-primary" />
                        <span>{office.email}</span>
                      </div>
                    </div>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full mt-4 group-hover:border-primary group-hover:text-primary"
                      onClick={handleContactClick}
                    >
                      Visit This Office
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Create Something Amazing Together
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Whether you have a specific project in mind or just want to explore possibilities, 
              we're here to turn your ideas into reality.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              onClick={handleContactClick}
              className="pulse-glow"
            >
              Start Your Project Now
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

export default Contact;