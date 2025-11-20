import { useState } from "react";
import { 
  User, 
  Briefcase, 
  Target, 
  Star, 
  MapPin, 
  Clock, 
  DollarSign,
  ArrowRight,
  Upload,
  Edit,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const studentProfile = {
    name: "Alex Chen",
    email: "alex.chen@university.edu",
    skills: ["React", "Python", "Machine Learning", "UI/UX Design"],
    interests: ["AI/ML", "Web Development", "Data Science"],
    careerGoals: "Full-stack Developer specializing in AI applications",
    resumeUploaded: true
  };

  const internshipRecommendations = [
    {
      id: 1,
      company: "TechCorp AI",
      title: "Frontend Developer Intern",
      location: "San Francisco, CA",
      duration: "3 months",
      stipend: "$2000/month",
      mode: "Hybrid",
      skills: ["React", "TypeScript", "UI/UX"],
      matchScore: 95,
      status: "recommended"
    },
    {
      id: 2,
      company: "DataFlow Inc",
      title: "ML Engineering Intern",
      location: "Remote",
      duration: "4 months", 
      stipend: "$2500/month",
      mode: "Remote",
      skills: ["Python", "Machine Learning", "TensorFlow"],
      matchScore: 88,
      status: "recommended"
    },
    {
      id: 3,
      company: "StartupX",
      title: "Full-Stack Developer Intern",
      location: "New York, NY",
      duration: "6 months",
      stipend: "$1800/month",
      mode: "On-site",
      skills: ["React", "Node.js", "MongoDB"],
      matchScore: 82,
      status: "applied"
    }
  ];

  const applications = [
    { id: 1, company: "StartupX", position: "Full-Stack Developer", status: "Applied", date: "2024-01-15" },
    { id: 2, company: "TechFlow", position: "UI/UX Intern", status: "Shortlisted", date: "2024-01-10" },
    { id: 3, company: "AI Solutions", position: "Data Analyst", status: "Completed", date: "2023-12-20" }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "applied": return "status-pending";
      case "shortlisted": return "status-warning";
      case "completed": return "status-success";
      default: return "status-pending";
    }
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-bold text-foreground mb-2">Student Dashboard</h1>
          <p className="text-muted-foreground">Manage your profile and discover perfect internship opportunities</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-secondary p-1 rounded-lg w-fit">
            {[
              { id: "profile", label: "Profile", icon: User },
              { id: "internships", label: "Discover", icon: Briefcase },
              { id: "applications", label: "Applications", icon: Target }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-in-left">
            {/* Profile Card */}
            <div className="lg:col-span-2">
              <div className="card-elevated">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Profile Information</h2>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                      <Input value={studentProfile.name} className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Email</label>
                      <Input value={studentProfile.email} className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Skills</label>
                    <div className="flex flex-wrap gap-2">
                      {studentProfile.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="px-3 py-1">
                          {skill}
                        </Badge>
                      ))}
                      <Button variant="outline" size="sm" className="h-7">
                        <Plus className="w-3 h-3 mr-1" />
                        Add Skill
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Interests</label>
                    <div className="flex flex-wrap gap-2">
                      {studentProfile.interests.map((interest) => (
                        <Badge key={interest} variant="outline" className="px-3 py-1">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Career Goals</label>
                    <Input value={studentProfile.careerGoals} className="mt-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Upload */}
            <div className="space-y-6">
              <div className="card-elevated">
                <h3 className="text-lg font-semibold mb-4">Resume</h3>
                {studentProfile.resumeUploaded ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-sm text-success font-medium">Resume uploaded successfully</p>
                    <Button variant="outline" size="sm" className="mt-3">
                      <Upload className="w-4 h-4 mr-2" />
                      Update Resume
                    </Button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground mb-4">Upload your resume</p>
                    <Button size="sm">Choose File</Button>
                  </div>
                )}
              </div>

              <div className="card-elevated">
                <h3 className="text-lg font-semibold mb-4">Profile Completion</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Profile Strength</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-gradient-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                  <p className="text-xs text-muted-foreground">Add 2 more skills to reach 100%</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Internships Tab */}
        {activeTab === "internships" && (
          <div className="animate-slide-in-left">
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-4">AI-Powered Recommendations</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <Input placeholder="Search internships..." className="flex-1" />
                <Button className="btn-primary">
                  <Target className="w-4 h-4 mr-2" />
                  Find Matches
                </Button>
              </div>
            </div>

            <div className="grid gap-6">
              {internshipRecommendations.map((internship) => (
                <div key={internship.id} className="card-interactive">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{internship.title}</h3>
                        <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                          <Star className="w-3 h-3 fill-current" />
                          {internship.matchScore}% Match
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground font-medium mb-3">{internship.company}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {internship.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {internship.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {internship.stipend}
                        </div>
                        <Badge variant="outline">{internship.mode}</Badge>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {internship.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button variant="outline">
                        Learn More
                      </Button>
                      <Button className={internship.status === "applied" ? "btn-secondary" : "btn-primary"}>
                        {internship.status === "applied" ? "Applied" : "Apply Now"}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === "applications" && (
          <div className="animate-slide-in-left">
            <h2 className="text-xl font-semibold mb-6">Application Tracking</h2>
            
            <div className="grid gap-4">
              {applications.map((app) => (
                <div key={app.id} className="card-elevated">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{app.position}</h3>
                      <p className="text-muted-foreground">{app.company}</p>
                      <p className="text-sm text-muted-foreground">Applied on {app.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;