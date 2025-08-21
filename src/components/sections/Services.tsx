import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Search, 
  Palette, 
  Code, 
  Video,
  ArrowRight,
  Sparkles,
  Target,
  Zap
} from "lucide-react";

interface ServicesProps {
  onContactClick: () => void;
}

const Services = ({ onContactClick }: ServicesProps) => {
  const services = [
    {
      icon: Search,
      title: "Digital Marketing",
      description: "SEO, Social Media, Influencer Campaigns, and Digital Strategy to boost your online presence.",
      features: ["SEO Optimization", "Social Media Marketing", "Digital Strategy", "Analytics & Reporting"],
      color: "brand-orange",
      delay: "0s"
    },
    {
      icon: Palette,
      title: "Design",
      description: "User Experience Design, Brand Identity, and Creative Solutions that captivate your audience.",
      features: ["UX/UI Design", "Brand Identity", "Print Design", "Logo Design"],
      color: "brand-teal",
      delay: "0.2s"
    },
    {
      icon: Code,
      title: "Development",
      description: "Website Development, Mobile Apps, and CMS Solutions built with modern technologies.",
      features: ["Website Development", "Mobile Apps", "CMS Solutions", "Maintenance & Security"],
      color: "brand-violet",
      delay: "0.4s"
    },
    {
      icon: Video,
      title: "Production",
      description: "Video Production, Photography, and Creative Content that tells your brand story.",
      features: ["Video Production", "Photography", "2D Animation", "Logo Reveal Videos"],
      color: "brand-orange",
      delay: "0.6s"
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-primary mr-2" />
            <span className="text-primary font-semibold">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Complete Digital Solutions for Your{" "}
            <span className="gradient-text">Growing Business</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From strategy to execution, we provide end-to-end digital marketing and creative services
            that drive real results for your brand.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20 card-hover animate-slide-up transform-3d"
                style={{ animationDelay: service.delay }}
              >
                <CardContent className="p-8">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${service.color} to-${service.color}-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button 
                    variant="ghost" 
                    className="group/btn p-0 h-auto font-semibold text-primary hover:text-primary-glow"
                    asChild
                  >
                    <a href={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </CardContent>

                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 mb-8">
            <Target className="w-6 h-6 text-primary mr-3" />
            <span className="text-lg font-semibold">Ready to Transform Your Business?</span>
          </div>
          <Button 
            variant="hero" 
            size="lg" 
            onClick={onContactClick}
            className="group pulse-glow"
          >
            <Zap className="mr-2 w-5 h-5" />
            Start Your Project
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;