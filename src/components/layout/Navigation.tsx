import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  User, 
  Bot, 
  Building2, 
  BookOpen, 
  Menu, 
  X, 
  GraduationCap,
  Users,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    {
      title: "Student Dashboard",
      icon: User,
      path: "/student",
      description: "Manage profile & find internships"
    },
    {
      title: "AI Mentor",
      icon: Bot,
      path: "/mentor",
      description: "Interview practice & resume help"
    },
    {
      title: "Industry Panel",
      icon: Building2,
      path: "/industry",
      description: "Post & manage internships"
    },
    {
      title: "Faculty Panel",
      icon: GraduationCap,
      path: "/faculty",
      description: "Supervise student progress"
    },
    {
      title: "Smart Logbook",
      icon: BookOpen,
      path: "/logbook",
      description: "AI-powered progress tracking"
    }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 animate-slide-in-left">
              <div className="w-10 h-10 gradient-hero rounded-xl flex items-center justify-center shadow-glow">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">InternGuru</h1>
                <p className="text-xs text-muted-foreground">AI-Powered Internship Platform</p>
              </div>
            </Link>

            {/* Navigation Items */}
            <div className="flex items-center space-x-1">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive(item.path)
                      ? "bg-primary text-primary-foreground shadow-glow"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <item.icon className="w-4 h-4" />
                    <span className="font-medium">{item.title}</span>
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-foreground text-background text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                    {item.description}
                  </div>
                </Link>
              ))}
            </div>

            {/* Profile & Settings */}
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Mobile Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-hero rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">InternGuru</span>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-surface/95 backdrop-blur-lg border-b border-border animate-slide-up">
            <div className="container mx-auto px-4 py-6">
              <div className="grid gap-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 p-4 rounded-lg transition-all duration-200 ${
                      isActive(item.path)
                        ? "bg-primary text-primary-foreground shadow-soft"
                        : "bg-secondary/50 text-foreground hover:bg-secondary"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm opacity-80">{item.description}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer for fixed navigation */}
      <div className="h-20 lg:h-24" />
    </>
  );
};

export default Navigation;