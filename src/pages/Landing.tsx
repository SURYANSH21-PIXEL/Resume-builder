import { Link } from "react-router-dom";
import { 
  User, 
  Bot, 
  Building2, 
  BookOpen, 
  GraduationCap,
  Users,
  ArrowRight,
  CheckCircle,
  Star,
  Zap,
  Brain,
  Shield,
  Trophy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Landing = () => {
  const features = [
    {
      title: "Student Dashboard",
      icon: User,
      description: "AI-powered profile builder with smart internship matching and application tracking",
      color: "primary",
      link: "/student"
    },
    {
      title: "AI Mentor Bot", 
      icon: Bot,
      description: "Interview practice, resume analysis, and personalized skill assessments",
      color: "accent",
      link: "/mentor"
    },
    {
      title: "Industry Panel",
      icon: Building2,
      description: "Post internships, manage applications, and find top talent efficiently",
      color: "success", 
      link: "/industry"
    },
    {
      title: "Faculty Panel",
      icon: GraduationCap,
      description: "Supervise students, review progress, and assign NEP-compliant credits",
      color: "warning",
      link: "/faculty"
    },
    {
      title: "Smart Logbook",
      icon: BookOpen,
      description: "AI-generated reports and automated NEP compliance documentation",
      color: "purple",
      link: "/logbook"
    }
  ];

  const stats = [
    { label: "Active Students", value: "10,000+", icon: Users },
    { label: "Partner Companies", value: "500+", icon: Building2 },
    { label: "Successful Internships", value: "25,000+", icon: Trophy },
    { label: "AI Accuracy", value: "95%", icon: Brain }
  ];

  const benefits = [
    "AI-powered internship matching with 95% accuracy",
    "Automated NEP-compliant documentation", 
    "Real-time progress tracking and supervision",
    "Industry-standard skill assessments",
    "Secure blockchain-verified certificates",
    "24/7 AI mentor support"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5"></div>
        <div className="container mx-auto px-6 relative">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 gradient-hero rounded-2xl flex items-center justify-center shadow-glow animate-pulse-glow">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              AI-Powered
              <span className="gradient-hero bg-clip-text text-transparent"> Internship </span>
              Platform
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Connect students with perfect internships using advanced AI matching, 
              mentor support, and automated NEP-compliant documentation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/student">
                <Button size="lg" className="btn-primary text-lg px-8 py-6">
                  Get Started as Student
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/industry">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  Post Internships
                  <Building2 className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 animate-slide-up">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-3">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface-variant/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-slide-up">
            <Badge variant="outline" className="mb-4">Platform Modules</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Complete Internship Ecosystem
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Four specialized panels designed for students, companies, faculty, and AI-powered automation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-in-left">
            {features.map((feature, index) => (
              <Link key={feature.title} to={feature.link}>
                <div className="card-interactive group h-full">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 bg-${feature.color}/10 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200`}>
                      <feature.icon className={`w-6 h-6 text-${feature.color}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  <div className="flex items-center text-primary group-hover:text-accent transition-colors duration-200">
                    <span className="text-sm font-medium">Explore Module</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <Badge variant="outline" className="mb-4">Why Choose InternGuru</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Revolutionizing Internship Management
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our AI-powered platform streamlines the entire internship lifecycle, 
                from discovery to completion, ensuring quality and compliance at every step.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-success/20 rounded-full flex items-center justify-center mt-0.5">
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                    <p className="text-muted-foreground">{benefit}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mt-8">
                <Link to="/mentor">
                  <Button className="btn-primary">
                    <Brain className="w-4 h-4 mr-2" />
                    Try AI Mentor
                  </Button>
                </Link>
                <Link to="/logbook">
                  <Button variant="outline">
                    <BookOpen className="w-4 h-4 mr-2" />
                    View Logbook
                  </Button>
                </Link>
              </div>
            </div>

            <div className="animate-slide-up">
              <div className="relative">
                <div className="absolute inset-0 gradient-primary rounded-2xl blur-3xl opacity-20"></div>
                <div className="relative bg-surface border border-border rounded-2xl p-8 shadow-large">
                  <div className="space-y-6">
                    {/* AI Demo Card */}
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <div className="flex items-center gap-3 mb-3">
                        <Zap className="w-5 h-5 text-primary" />
                        <span className="font-medium text-primary">AI Match Score</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-warning fill-current" />
                        <span className="text-2xl font-bold">95%</span>
                        <span className="text-sm text-muted-foreground">Perfect match found!</span>
                      </div>
                    </div>

                    {/* Progress Demo */}
                    <div className="bg-success/5 p-4 rounded-lg border border-success/20">
                      <div className="flex items-center gap-3 mb-3">
                        <Shield className="w-5 h-5 text-success" />
                        <span className="font-medium text-success">NEP Compliance</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-gradient-primary h-2 rounded-full" style={{ width: "100%" }}></div>
                      </div>
                      <span className="text-sm text-muted-foreground mt-2 block">Automatically verified</span>
                    </div>

                    {/* Mentor Demo */}
                    <div className="bg-accent/5 p-4 rounded-lg border border-accent/20">
                      <div className="flex items-center gap-3 mb-3">
                        <Bot className="w-5 h-5 text-accent" />
                        <span className="font-medium text-accent">AI Mentor Active</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        "Your interview responses show strong technical knowledge. 
                        Consider emphasizing soft skills more."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Internship Experience?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of students and companies already using InternGuru 
              for smarter, more efficient internship management.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/student">
                <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6">
                  Start as Student
                  <User className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/industry">
                <Button size="lg" className="bg-white/20 text-white hover:bg-white/30 border-white/20 text-lg px-8 py-6">
                  Join as Company
                  <Building2 className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/faculty">
                <Button size="lg" className="bg-white/20 text-white hover:bg-white/30 border-white/20 text-lg px-8 py-6">
                  Faculty Access
                  <GraduationCap className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground/5 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 gradient-hero rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-foreground">InternGuru</span>
                <p className="text-xs text-muted-foreground">AI-Powered Internship Platform</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>Built for the future of internships</span>
              <div className="flex items-center space-x-1">
                <span>Powered by</span>
                <Brain className="w-4 h-4 text-primary" />
                <span className="text-primary font-medium">AI</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;