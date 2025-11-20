import { useState } from "react";
import { 
  Building2, 
  Plus, 
  Users, 
  Eye, 
  Edit, 
  Trash2,
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  Star,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const IndustryPanel = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isPostingJob, setIsPostingJob] = useState(false);

  const companyStats = {
    totalInternships: 12,
    activeInternships: 8,
    totalApplications: 156,
    shortlisted: 24
  };

  const postedInternships = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      department: "Engineering",
      location: "San Francisco, CA",
      mode: "Hybrid", 
      duration: "3 months",
      stipend: "$2000/month",
      applications: 45,
      shortlisted: 8,
      status: "active",
      postedDate: "2024-01-10",
      deadline: "2024-02-15"
    },
    {
      id: 2,
      title: "Marketing Analytics Intern",
      department: "Marketing",
      location: "Remote",
      mode: "Remote",
      duration: "4 months", 
      stipend: "$1500/month",
      applications: 32,
      shortlisted: 6,
      status: "active",
      postedDate: "2024-01-05",
      deadline: "2024-02-20"
    },
    {
      id: 3,
      title: "UX Research Intern",
      department: "Design",
      location: "New York, NY",
      mode: "On-site",
      duration: "6 months",
      stipend: "$1800/month", 
      applications: 28,
      shortlisted: 5,
      status: "closed",
      postedDate: "2023-12-15",
      deadline: "2024-01-30"
    }
  ];

  const applicants = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.j@university.edu",
      position: "Frontend Developer Intern",
      appliedDate: "2024-01-12",
      status: "shortlisted",
      score: 92,
      skills: ["React", "TypeScript", "Node.js"],
      university: "Stanford University",
      gpa: "3.8"
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "m.chen@college.edu", 
      position: "Frontend Developer Intern",
      appliedDate: "2024-01-11",
      status: "under_review",
      score: 87,
      skills: ["Vue.js", "Python", "MongoDB"],
      university: "UC Berkeley",
      gpa: "3.6"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily.r@university.edu",
      position: "Marketing Analytics Intern", 
      appliedDate: "2024-01-13",
      status: "shortlisted",
      score: 89,
      skills: ["Analytics", "SQL", "Tableau"],
      university: "MIT",
      gpa: "3.9"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "status-success";
      case "closed": return "status-pending";
      case "shortlisted": return "status-warning";
      case "under_review": return "status-pending";
      default: return "status-pending";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "under_review": return "Under Review";
      case "shortlisted": return "Shortlisted";
      default: return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Industry Panel</h1>
              <p className="text-muted-foreground">Manage internship postings and candidate applications</p>
            </div>
            
            <Dialog open={isPostingJob} onOpenChange={setIsPostingJob}>
              <DialogTrigger asChild>
                <Button className="btn-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Post New Internship
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Post New Internship</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Position Title</label>
                      <Input placeholder="e.g., Frontend Developer Intern" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Department</label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="engineering">Engineering</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                          <SelectItem value="design">Design</SelectItem>
                          <SelectItem value="hr">Human Resources</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium">Location</label>
                      <Input placeholder="City, State" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Work Mode</label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select mode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="remote">Remote</SelectItem>
                          <SelectItem value="onsite">On-site</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Duration</label>
                      <Input placeholder="e.g., 3 months" className="mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Stipend</label>
                      <Input placeholder="e.g., $2000/month" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Application Deadline</label>
                      <Input type="date" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Required Skills</label>
                    <Input placeholder="e.g., React, JavaScript, Node.js (comma separated)" className="mt-1" />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Job Description</label>
                    <Textarea 
                      placeholder="Describe the role, responsibilities, and requirements..."
                      className="mt-1 min-h-[120px]"
                    />
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <Button variant="outline" onClick={() => setIsPostingJob(false)}>
                      Cancel
                    </Button>
                    <Button className="btn-primary">
                      Post Internship
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-slide-in-left">
          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Internships</p>
                <p className="text-2xl font-bold text-foreground">{companyStats.totalInternships}</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Postings</p>
                <p className="text-2xl font-bold text-foreground">{companyStats.activeInternships}</p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Applications</p>
                <p className="text-2xl font-bold text-foreground">{companyStats.totalApplications}</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <Users className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Shortlisted</p>
                <p className="text-2xl font-bold text-foreground">{companyStats.shortlisted}</p>
              </div>
              <div className="p-3 bg-warning/10 rounded-lg">
                <Star className="w-6 h-6 text-warning" />
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-secondary p-1 rounded-lg w-fit">
            {[
              { id: "dashboard", label: "Dashboard" },
              { id: "internships", label: "Internships" },
              { id: "applicants", label: "Applicants" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-slide-in-left">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <div className="card-elevated">
                <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
                <div className="space-y-4">
                  {[
                    { action: "New application received", detail: "Frontend Developer Intern", time: "2 hours ago" },
                    { action: "Candidate shortlisted", detail: "Sarah Johnson", time: "4 hours ago" },
                    { action: "Internship posted", detail: "Marketing Analytics Intern", time: "1 day ago" },
                    { action: "Interview scheduled", detail: "Michael Chen", time: "2 days ago" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-secondary/50 rounded-lg">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.detail}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Performing Internships */}
              <div className="card-elevated">
                <h2 className="text-lg font-semibold mb-4">Top Performing Internships</h2>
                <div className="space-y-4">
                  {postedInternships.filter(i => i.status === "active").map((internship) => (
                    <div key={internship.id} className="p-3 bg-secondary/50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium">{internship.title}</h3>
                        <Badge className={getStatusColor(internship.status)}>
                          {getStatusLabel(internship.status)}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>{internship.applications} applications</span>
                        <span>{internship.shortlisted} shortlisted</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Internships Tab */}
        {activeTab === "internships" && (
          <div className="space-y-6 animate-slide-in-left">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Posted Internships</h2>
              <Input placeholder="Search internships..." className="w-64" />
            </div>

            <div className="grid gap-4">
              {postedInternships.map((internship) => (
                <div key={internship.id} className="card-elevated">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{internship.title}</h3>
                        <Badge className={getStatusColor(internship.status)}>
                          {getStatusLabel(internship.status)}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground mb-3">{internship.department} Department</p>
                      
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
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Deadline: {internship.deadline}
                        </div>
                      </div>

                      <div className="flex gap-4 text-sm">
                        <span className="text-accent font-medium">{internship.applications} Applications</span>
                        <span className="text-warning font-medium">{internship.shortlisted} Shortlisted</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Applications
                      </Button>
                      <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive hover:text-destructive-foreground">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Applicants Tab */}
        {activeTab === "applicants" && (
          <div className="space-y-6 animate-slide-in-left">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Applicant Management</h2>
              <div className="flex gap-3">
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by position" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Positions</SelectItem>
                    <SelectItem value="frontend">Frontend Developer</SelectItem>
                    <SelectItem value="marketing">Marketing Analytics</SelectItem>
                    <SelectItem value="ux">UX Research</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Search applicants..." className="w-64" />
              </div>
            </div>

            <div className="grid gap-4">
              {applicants.map((applicant) => (
                <div key={applicant.id} className="card-elevated">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-medium text-sm">
                            {applicant.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold">{applicant.name}</h3>
                          <p className="text-sm text-muted-foreground">{applicant.email}</p>
                        </div>
                        <Badge className={getStatusColor(applicant.status)}>
                          {getStatusLabel(applicant.status)}
                        </Badge>
                      </div>
                      
                      <div className="ml-13 space-y-2">
                        <p className="text-sm">
                          <span className="font-medium">Applied for:</span> {applicant.position}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">University:</span> {applicant.university} • GPA: {applicant.gpa}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">AI Match Score:</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-warning fill-current" />
                            <span className="text-sm font-medium">{applicant.score}%</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {applicant.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Resume
                      </Button>
                      <Button className="btn-primary" size="sm">
                        Schedule Interview
                      </Button>
                      <Button variant="outline" size="sm">
                        Shortlist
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

export default IndustryPanel;