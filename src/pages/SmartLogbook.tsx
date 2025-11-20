import { useState } from "react";
import { 
  BookOpen, 
  Plus, 
  Calendar, 
  Brain, 
  Download, 
  Eye, 
  Edit,
  Save,
  FileText,
  CheckCircle,
  Clock,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SmartLogbook = () => {
  const [isAddingEntry, setIsAddingEntry] = useState(false);
  const [newEntry, setNewEntry] = useState({
    date: "",
    tasks: "",
    skills: "",
    challenges: "",
    learnings: ""
  });

  const logbookEntries = [
    {
      id: 1,
      week: "Week 8",
      date: "2024-01-28",
      rawInput: "Today I worked on the user authentication system. Fixed login bugs and implemented password reset functionality. Used React hooks and JWT tokens. Had trouble with CORS issues but resolved it by configuring the backend properly.",
      aiProcessed: {
        tasks: [
          "Developed user authentication system",
          "Debugged and resolved login functionality issues", 
          "Implemented password reset feature",
          "Configured backend CORS settings"
        ],
        skillsUsed: ["React Hooks", "JWT Authentication", "Backend Configuration", "Debugging"],
        learningOutcomes: [
          "Advanced understanding of authentication flows",
          "CORS configuration and security implications",
          "Error handling in authentication systems"
        ],
        challenges: "CORS configuration issues affecting frontend-backend communication",
        solutions: "Resolved by properly configuring CORS middleware in Express.js backend"
      },
      status: "approved",
      facultyComments: "Excellent progress on authentication. Good problem-solving approach."
    },
    {
      id: 2,
      week: "Week 7", 
      date: "2024-01-21",
      rawInput: "Built the dashboard UI components this week. Created charts using Chart.js library. Learned about responsive design and mobile optimization. Team meeting went well, got feedback on design.",
      aiProcessed: {
        tasks: [
          "Designed and developed dashboard UI components",
          "Integrated Chart.js for data visualization",
          "Implemented responsive design principles",
          "Participated in team design review meeting"
        ],
        skillsUsed: ["React Components", "Chart.js", "Responsive Design", "UI/UX Design"],
        learningOutcomes: [
          "Data visualization best practices",
          "Mobile-first design approach",
          "Component-based architecture"
        ],
        challenges: "Complex data visualization requirements",
        solutions: "Used Chart.js library for efficient and interactive charts"
      },
      status: "pending_review",
      facultyComments: ""
    },
    {
      id: 3,
      week: "Week 6",
      date: "2024-01-14", 
      rawInput: "Started working on API integration. Connected frontend with REST endpoints. Learned about async/await and promise handling. Had some issues with error handling but mentor helped me fix it.",
      aiProcessed: {
        tasks: [
          "Integrated frontend with REST API endpoints",
          "Implemented asynchronous JavaScript operations",
          "Developed error handling mechanisms",
          "Collaborated with mentor for problem resolution"
        ],
        skillsUsed: ["REST API Integration", "Async/Await", "Promise Handling", "Error Handling"],
        learningOutcomes: [
          "Asynchronous JavaScript programming",
          "API integration best practices", 
          "Error handling strategies"
        ],
        challenges: "Complex error handling for API failures",
        solutions: "Implemented try-catch blocks and user-friendly error messages"
      },
      status: "approved",
      facultyComments: "Good progress on API integration. Error handling shows maturity."
    }
  ];

  const generateAIReport = () => {
    return {
      internshipSummary: "Successfully completed 8-week frontend development internship at TechCorp AI, focusing on user authentication systems, dashboard development, and API integration.",
      keyAchievements: [
        "Developed complete user authentication system with JWT tokens",
        "Built responsive dashboard with interactive data visualizations", 
        "Integrated multiple REST API endpoints with proper error handling",
        "Collaborated effectively with cross-functional teams"
      ],
      skillsDeveloped: [
        "Advanced React.js and hooks",
        "JWT Authentication implementation",
        "Chart.js for data visualization",
        "REST API integration",
        "Responsive design principles",
        "Error handling and debugging"
      ],
      learningOutcomes: [
        "Gained proficiency in modern web development stack",
        "Developed problem-solving skills through debugging",
        "Enhanced collaboration and communication skills",
        "Understanding of authentication and security principles"
      ],
      weeklyProgress: logbookEntries.length,
      totalHours: 320,
      overallRating: "Excellent",
      recommendationForFutureWork: "Continue developing full-stack skills, focus on backend technologies, and explore cloud deployment"
    };
  };

  const aiReport = generateAIReport();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "status-success";
      case "pending_review": return "status-warning";
      case "draft": return "status-pending";
      default: return "status-pending";
    }
  };

  const handleAddEntry = () => {
    // Simulate AI processing
    console.log("Processing entry with AI...");
    setIsAddingEntry(false);
    setNewEntry({ date: "", tasks: "", skills: "", challenges: "", learnings: "" });
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 gradient-hero rounded-xl flex items-center justify-center shadow-glow animate-pulse-glow">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Smart Logbook</h1>
                <p className="text-muted-foreground">AI-powered internship progress tracking</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Dialog open={isAddingEntry} onOpenChange={setIsAddingEntry}>
                <DialogTrigger asChild>
                  <Button className="btn-primary">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Entry
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add Weekly Entry</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <label className="text-sm font-medium">Date</label>
                      <Input 
                        type="date" 
                        value={newEntry.date}
                        onChange={(e) => setNewEntry({...newEntry, date: e.target.value})}
                        className="mt-1" 
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Tasks Completed This Week</label>
                      <Textarea 
                        placeholder="Describe what you worked on this week..."
                        value={newEntry.tasks}
                        onChange={(e) => setNewEntry({...newEntry, tasks: e.target.value})}
                        className="mt-1 min-h-[100px]"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium">Skills Used/Learned</label>
                      <Textarea 
                        placeholder="What technologies, tools, or skills did you use or learn?"
                        value={newEntry.skills}
                        onChange={(e) => setNewEntry({...newEntry, skills: e.target.value})}
                        className="mt-1 min-h-[80px]"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium">Challenges Faced</label>
                      <Textarea 
                        placeholder="What difficulties did you encounter?"
                        value={newEntry.challenges}
                        onChange={(e) => setNewEntry({...newEntry, challenges: e.target.value})}
                        className="mt-1 min-h-[80px]"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium">Key Learnings</label>
                      <Textarea 
                        placeholder="What did you learn from this week's experience?"
                        value={newEntry.learnings}
                        onChange={(e) => setNewEntry({...newEntry, learnings: e.target.value})}
                        className="mt-1 min-h-[80px]"
                      />
                    </div>

                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Brain className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">AI Processing</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Your entry will be automatically processed by AI to generate NEP-compliant structured format with learning outcomes and task categorization.
                      </p>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                      <Button variant="outline" onClick={() => setIsAddingEntry(false)}>
                        Cancel
                      </Button>
                      <Button className="btn-primary" onClick={handleAddEntry}>
                        <Zap className="w-4 h-4 mr-2" />
                        Process with AI
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Logbook
              </Button>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-slide-in-left">
          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Entries</p>
                <p className="text-2xl font-bold text-foreground">{logbookEntries.length}</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <FileText className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold text-foreground">
                  {logbookEntries.filter(e => e.status === "approved").length}
                </p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold text-foreground">
                  {logbookEntries.filter(e => e.status === "pending_review").length}
                </p>
              </div>
              <div className="p-3 bg-warning/10 rounded-lg">
                <Clock className="w-6 h-6 text-warning" />
              </div>
            </div>
          </div>

          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completion</p>
                <p className="text-2xl font-bold text-foreground">75%</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="entries" className="animate-slide-in-left">
          <TabsList className="grid w-full grid-cols-2 lg:w-auto">
            <TabsTrigger value="entries">Weekly Entries</TabsTrigger>
            <TabsTrigger value="report">AI-Generated Report</TabsTrigger>
          </TabsList>

          {/* Weekly Entries Tab */}
          <TabsContent value="entries" className="space-y-6">
            <div className="grid gap-6">
              {logbookEntries.map((entry) => (
                <div key={entry.id} className="card-elevated">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold">{entry.week}</h3>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status === "pending_review" ? "Pending Review" : entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {entry.date}
                    </div>
                  </div>

                  {/* Raw Input */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2 text-muted-foreground">Original Entry:</h4>
                    <div className="bg-secondary/30 p-4 rounded-lg text-sm">
                      {entry.rawInput}
                    </div>
                  </div>

                  {/* AI Processed Content */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Brain className="w-5 h-5 text-primary" />
                      <h4 className="font-medium text-primary">AI-Processed NEP Format</h4>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Tasks */}
                      <div>
                        <h5 className="font-medium mb-3">Tasks Completed</h5>
                        <div className="space-y-2">
                          {entry.aiProcessed.tasks.map((task, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                              <span>{task}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Skills */}
                      <div>
                        <h5 className="font-medium mb-3">Skills Used</h5>
                        <div className="flex flex-wrap gap-2">
                          {entry.aiProcessed.skillsUsed.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Learning Outcomes */}
                      <div>
                        <h5 className="font-medium mb-3">Learning Outcomes</h5>
                        <div className="space-y-2">
                          {entry.aiProcessed.learningOutcomes.map((outcome, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm">
                              <div className="w-4 h-4 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                              <span>{outcome}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Challenges & Solutions */}
                      <div>
                        <h5 className="font-medium mb-3">Challenges & Solutions</h5>
                        <div className="space-y-3">
                          <div className="bg-warning/5 p-3 rounded-lg">
                            <p className="text-sm font-medium text-warning mb-1">Challenge:</p>
                            <p className="text-sm">{entry.aiProcessed.challenges}</p>
                          </div>
                          <div className="bg-success/5 p-3 rounded-lg">
                            <p className="text-sm font-medium text-success mb-1">Solution:</p>
                            <p className="text-sm">{entry.aiProcessed.solutions}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Faculty Comments */}
                    {entry.facultyComments && (
                      <div className="bg-accent/5 p-4 rounded-lg border border-accent/20">
                        <h5 className="font-medium mb-2 text-accent">Faculty Comments</h5>
                        <p className="text-sm">{entry.facultyComments}</p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-border">
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Entry
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Full Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* AI Report Tab */}
          <TabsContent value="report" className="space-y-6">
            <div className="card-elevated">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Brain className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-semibold">AI-Generated Final Report</h2>
                </div>
                <Button className="btn-primary">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>

              <div className="space-y-8">
                {/* Executive Summary */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Executive Summary</h3>
                  <p className="text-muted-foreground leading-relaxed">{aiReport.internshipSummary}</p>
                </div>

                {/* Key Achievements */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Key Achievements</h3>
                  <div className="space-y-3">
                    {aiReport.keyAchievements.map((achievement, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-success/20 rounded-full flex items-center justify-center mt-0.5">
                          <CheckCircle className="w-4 h-4 text-success" />
                        </div>
                        <p className="text-sm">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Developed */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Skills Developed</h3>
                  <div className="flex flex-wrap gap-2">
                    {aiReport.skillsDeveloped.map((skill) => (
                      <Badge key={skill} variant="outline" className="px-3 py-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Learning Outcomes */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Learning Outcomes (NEP Compliant)</h3>
                  <div className="space-y-3">
                    {aiReport.learningOutcomes.map((outcome, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center mt-0.5">
                          <span className="text-xs font-medium text-primary">{index + 1}</span>
                        </div>
                        <p className="text-sm">{outcome}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-primary/5 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-primary">{aiReport.weeklyProgress}</p>
                    <p className="text-sm text-muted-foreground">Weekly Reports</p>
                  </div>
                  <div className="bg-accent/5 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-accent">{aiReport.totalHours}</p>
                    <p className="text-sm text-muted-foreground">Total Hours</p>
                  </div>
                  <div className="bg-success/5 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-success">{aiReport.overallRating}</p>
                    <p className="text-sm text-muted-foreground">Overall Rating</p>
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Recommendations for Future Development</h3>
                  <div className="bg-accent/5 p-4 rounded-lg border border-accent/20">
                    <p className="text-sm">{aiReport.recommendationForFutureWork}</p>
                  </div>
                </div>

                {/* Faculty Approval Section */}
                <div className="bg-gradient-to-r from-success/5 to-primary/5 p-6 rounded-lg border">
                  <h3 className="text-lg font-semibold mb-4">Faculty Verification</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Status: <span className="text-success font-medium">Approved & Verified</span></p>
                      <p className="text-sm text-muted-foreground">Faculty: Dr. Sarah Wilson</p>
                      <p className="text-sm text-muted-foreground">Date: January 30, 2024</p>
                    </div>
                    <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-success" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SmartLogbook;