import { Card, CardContent } from "@/components/ui/card";
import { 
  Award, 
  Users, 
  Globe, 
  TrendingUp,
  Clock,
  Shield,
  Lightbulb,
  HeartHandshake
} from "lucide-react";
import brainstormingImage from "@/assets/brainstorming.jpg";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Award,
      title: "Proven Excellence",
      description: "500+ successful projects with 98% client satisfaction rate",
      stat: "98%",
      color: "brand-orange"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "50+ certified professionals across all digital disciplines",
      stat: "50+",
      color: "brand-teal"
    },
    {
      icon: Globe,
      title: "Multi-City Presence",
      description: "7 strategic locations across India for local expertise",
      stat: "7",
      color: "brand-violet"
    },
    {
      icon: TrendingUp,
      title: "Growth Results",
      description: "Average 300% ROI improvement for our clients",
      stat: "300%",
      color: "brand-orange"
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Quick turnaround times without compromising quality",
      stat: "24h",
      color: "brand-teal"
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security and 99.9% uptime guarantee",
      stat: "99.9%",
      color: "brand-violet"
    },
    {
      icon: Lightbulb,
      title: "Innovative Solutions",
      description: "Cutting-edge strategies using latest technology trends",
      stat: "100+",
      color: "brand-orange"
    },
    {
      icon: HeartHandshake,
      title: "Personal Touch",
      description: "Dedicated account managers for personalized service",
      stat: "1:1",
      color: "brand-teal"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Award className="w-5 h-5 text-primary mr-2" />
              <span className="text-primary font-semibold">Why Choose Us</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Your Success is Our{" "}
              <span className="gradient-text">Top Priority</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We combine creative excellence with data-driven strategies to deliver 
              exceptional results that drive your business forward.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card 
                    key={index} 
                    className="group relative overflow-hidden bg-card hover:bg-card-hover card-hover transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-${feature.color} to-${feature.color}-light flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {feature.description}
                      </p>
                      <div className="text-2xl font-bold gradient-text">
                        {feature.stat}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <img
                src={brainstormingImage}
                alt="AdvikDigitech team brainstorming creative solutions"
                className="w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-violet/20 via-transparent to-brand-teal/20 rounded-3xl"></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -top-8 -right-8 bg-card/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl animate-float">
              <div className="text-3xl font-bold gradient-text mb-1">150+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            
            <div className="absolute -bottom-8 -left-8 bg-card/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl animate-float" style={{ animationDelay: '2s' }}>
              <div className="text-3xl font-bold gradient-text mb-1">5★</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;