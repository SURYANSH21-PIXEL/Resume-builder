import { useState } from "react";
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Eye,
  Download,
  Award,
  Calendar,
  TrendingUp,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FacultyPanel = () => {
  const facultyStats = {
    studentsSupervised: 28,
    activeInternships: 22,
    pendingReports: 8,
    completedInternships: 45
  };

  const students = [
    {
      id: 1,
      name: "Alice Johnson",
      rollNumber: "CSE2021001",
      company: "TechCorp AI", 
      position: "Frontend Developer Intern",
      startDate: "2024-01-15",
      endDate: "2024-04-15",
      status: "active",
      progress: 75,
      weeklyReports: 8,
      lastReport: "2024-01-28",
      supervisor: "Dr. Sarah Wilson",
      credits: 6
    },
    {
      id: 2,
      name: "Bob Chen",
      rollNumber: "CSE2021002", 
      company: "DataFlow Inc",
      position: "ML Engineering Intern",
      startDate: "2024-01-10",
      endDate: "2024-05-10",
      status: "active",
      progress: 60,
      weeklyReports: 6,
      lastReport: "2024-01-25",
      supervisor: "Dr. Michael Brown",
      credits: 8
    },
    {
      id: 3,
      name: "Carol Davis",
      rollNumber: "CSE2020003",
      company: "StartupX",
      position: "Full-Stack Developer",
      startDate: "2023-12-01", 
      endDate: "2024-02-01",
      status: "pending_approval",
      progress: 95,
      weeklyReports: 12,
      lastReport: "2024-01-30",
      supervisor: "Dr. Sarah Wilson",
      credits: 6
    },
    {
      id: 4,
      name: "David Wilson",
      rollNumber: "CSE2021004",
      company: "AI Solutions",
      position: "Data Analyst Intern", 
      startDate: "2023-11-15",
      endDate: "2024-01-15",
      status: "completed",
      progress: 100,
      weeklyReports: 15,
      lastReport: "2024-01-15",
      supervisor: "Dr. Emily Rodriguez", 
      credits: 6
    }
  ];

  const weeklyReports = [
    {
      id: 1,
      studentName: "Alice Johnson",
      week: "Week 8",
      submitDate: "2024-01-28",
      status: "submitted",
      tasks: [
        "Implemented responsive navigation component",
        "Fixed cross-browser compatibility issues", 
        "Conducted code review sessions"
      ],
      learningOutcomes: [
        "Advanced React hooks usage",
        "CSS grid and flexbox mastery",
        "Team collaboration skills"
      ],
      challenges: "Faced performance issues with large datasets",
      nextWeekPlans: "Optimize data rendering and implement virtualization"
    },
    {
      id: 2,
      studentName: "Bob Chen", 
      week: "Week 6",
      submitDate: "2024-01-25",
      status: "pending_review",
      tasks: [
        "Built machine learning pipeline",
        "Optimized model accuracy to 94%",
        "Documented API endpoints"
      ],
      learningOutcomes: [
        "TensorFlow advanced techniques",
        "Model deployment strategies", 
        "API design best practices"
      ],
      challenges: "Model overfitting on training data",
      nextWeekPlans: "Implement regularization techniques and cross-validation"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "status-success";
      case "completed": return "status-success";
      case "pending_approval": return "status-warning";
      case "submitted": return "status-success";
      case "pending_review": return "status-warning";
      default: return "status-pending";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending_approval": return "Pending Approval";
      case "pending_review": return "Pending Review";
      default: return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-bold text-foreground mb-2">Faculty Panel</h1>
          <p className="text-muted-foreground">Supervise student internships and manage academic requirements</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-slide-in-left">
          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Students Supervised</p>
                <p className="text-2xl font-bold text-foreground">{facultyStats.studentsSupervised}</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Internships</p>
                <p className="text-2xl font-bold text-foreground">{facultyStats.activeInternships}</p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Reports</p>
                <p className="text-2xl font-bold text-foreground">{facultyStats.pendingReports}</p>
              </div>
              <div className="p-3 bg-warning/10 rounded-lg">
                <Clock className="w-6 h-6 text-warning" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-foreground">{facultyStats.completedInternships}</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <Award className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="students" className="animate-slide-in-left">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="students">Student Supervision</TabsTrigger>
            <TabsTrigger value="reports">Weekly Reports</TabsTrigger>
            <TabsTrigger value="credits">Credit Management</TabsTrigger>
          </TabsList>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Student Supervision Dashboard</h2>
              <div className="flex gap-3">
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending Approval</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Search students..." className="w-64" />
              </div>
            </div>

            <div className="grid gap-4">
              {students.map((student) => (
                <div key={student.id} className="card-elevated">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-medium text-sm">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold">{student.name}</h3>
                          <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                        </div>
                        <Badge className={getStatusColor(student.status)}>
                          {getStatusLabel(student.status)}
                        </Badge>
                      </div>
                      
                      <div className="ml-13 space-y-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Company:</span> {student.company}
                          </div>
                          <div>
                            <span className="font-medium">Position:</span> {student.position}
                          </div>
                          <div>
                            <span className="font-medium">Duration:</span> {student.startDate} to {student.endDate}
                          </div>
                          <div>
                            <span className="font-medium">Credits:</span> {student.credits} Credits
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex-1">
                            <div className="flex justify-between text-sm mb-1">
                              <span>Progress</span>
                              <span className="font-medium">{student.progress}%</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                              <div 
                                className="bg-gradient-primary h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${student.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {student.weeklyReports} Reports Submitted
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Progress
                      </Button>
                      <Button variant="outline" size="sm">
                        <FileText className="w-4 h-4 mr-2" />
                        Reports
                      </Button>
                      {student.status === "pending_approval" && (
                        <Button className="btn-primary" size="sm">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Weekly Report Management</h2>
              <div className="flex gap-3">
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Reports</SelectItem>
                    <SelectItem value="pending">Pending Review</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="btn-primary">
                  <Download className="w-4 h-4 mr-2" />
                  Export Reports
                </Button>
              </div>
            </div>

            <div className="grid gap-6">
              {weeklyReports.map((report) => (
                <div key={report.id} className="card-elevated">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold">{report.studentName} - {report.week}</h3>
                      <Badge className={getStatusColor(report.status)}>
                        {getStatusLabel(report.status)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      Submitted: {report.submitDate}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Tasks Completed */}
                    <div>
                      <h4 className="font-medium mb-3 text-foreground">Tasks Completed</h4>
                      <div className="space-y-2">
                        {report.tasks.map((task, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                            <span>{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Learning Outcomes */}
                    <div>
                      <h4 className="font-medium mb-3 text-foreground">Learning Outcomes</h4>
                      <div className="space-y-2">
                        {report.learningOutcomes.map((outcome, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <GraduationCap className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{outcome}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Challenges & Next Week Plans */}
                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2 text-foreground flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-warning" />
                        Challenges Faced
                      </h4>
                      <p className="text-sm text-muted-foreground bg-warning/5 p-3 rounded-lg">
                        {report.challenges}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2 text-foreground flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-accent" />
                        Next Week Plans
                      </h4>
                      <p className="text-sm text-muted-foreground bg-accent/5 p-3 rounded-lg">
                        {report.nextWeekPlans}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-border">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Full Report
                    </Button>
                    <Button variant="outline" size="sm">
                      Add Comments
                    </Button>
                    {report.status === "pending_review" && (
                      <Button className="btn-primary" size="sm">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Report
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Credits Tab */}
          <TabsContent value="credits" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Academic Credit Management</h2>
              <Button className="btn-primary">
                <Award className="w-4 h-4 mr-2" />
                Generate Certificates
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* NEP Credit Summary */}
              <div className="card-elevated">
                <h3 className="font-semibold mb-4">NEP Credit Distribution</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">3-Month Internships</span>
                    <span className="text-sm font-medium">6 Credits</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">6-Month Internships</span>
                    <span className="text-sm font-medium">8 Credits</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Industry Projects</span>
                    <span className="text-sm font-medium">4 Credits</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Research Internships</span>
                    <span className="text-sm font-medium">10 Credits</span>
                  </div>
                </div>
              </div>

              {/* Pending Approvals */}
              <div className="card-elevated">
                <h3 className="font-semibold mb-4">Pending Credit Approvals</h3>
                <div className="space-y-3">
                  {students.filter(s => s.status === "pending_approval").map((student) => (
                    <div key={student.id} className="p-3 bg-warning/5 rounded-lg">
                      <p className="text-sm font-medium">{student.name}</p>
                      <p className="text-xs text-muted-foreground">{student.company}</p>
                      <div className="flex justify-between mt-2">
                        <span className="text-xs text-muted-foreground">Credits: {student.credits}</span>
                        <Button size="sm" variant="outline" className="h-6 text-xs">
                          Review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Credit Statistics */}
              <div className="card-elevated">
                <h3 className="font-semibold mb-4">Credit Statistics</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Credits Awarded</span>
                      <span className="font-medium">164</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-gradient-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Pending Review</span>
                      <span className="font-medium">24</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-gradient-to-r from-warning to-warning-foreground h-2 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Credit Activities */}
            <div className="card-elevated">
              <h3 className="font-semibold mb-4">Recent Credit Activities</h3>
              <div className="space-y-3">
                {[
                  { student: "David Wilson", action: "6 credits awarded", company: "AI Solutions", date: "2024-01-15" },
                  { student: "Emma Thompson", action: "8 credits approved", company: "TechFlow", date: "2024-01-12" },
                  { student: "James Parker", action: "4 credits pending", company: "StartupY", date: "2024-01-10" },
                  { student: "Sofia Martinez", action: "6 credits awarded", company: "DataCorp", date: "2024-01-08" }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                        <Award className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{activity.student}</p>
                        <p className="text-xs text-muted-foreground">{activity.action} • {activity.company}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FacultyPanel;