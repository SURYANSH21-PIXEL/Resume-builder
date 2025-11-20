import { useState } from "react";
import { 
  Bot, 
  MessageCircle, 
  FileText, 
  Brain, 
  Send, 
  Upload,
  Download,
  Play,
  RefreshCw,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const AIMentor = () => {
  const [activeFeature, setActiveFeature] = useState("interview");
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      type: "ai",
      content: "Hello! I'm your AI Mentor. I'm here to help you prepare for interviews, improve your resume, and assess your skills. How can I assist you today?",
      timestamp: "10:30 AM"
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const features = [
    {
      id: "interview",
      title: "Mock Interview",
      icon: MessageCircle,
      description: "Practice interviews with AI-powered feedback"
    },
    {
      id: "resume",
      title: "Resume Fixer",
      icon: FileText,
      description: "Get AI suggestions to improve your resume"
    },
    {
      id: "skills",
      title: "Skill Assessment",
      icon: Brain,
      description: "Take quizzes and get personalized roadmaps"
    }
  ];

  const interviewQuestions = [
    "Tell me about yourself and your background.",
    "Why are you interested in this internship position?",
    "What are your greatest strengths and weaknesses?",
    "Describe a challenging project you've worked on.",
    "Where do you see yourself in 5 years?"
  ];

  const resumeAnalysis = {
    score: 78,
    improvements: [
      {
        type: "Structure",
        issue: "Consider reorganizing sections to highlight key achievements first",
        priority: "High"
      },
      {
        type: "Keywords",
        issue: "Add more industry-specific keywords for ATS optimization",
        priority: "Medium"
      },
      {
        type: "Content",
        issue: "Quantify achievements with specific metrics and numbers",
        priority: "High"
      }
    ]
  };

  const skillAssessment = {
    category: "Full-Stack Development",
    questions: [
      {
        id: 1,
        question: "What is the virtual DOM in React?",
        options: [
          "A copy of the real DOM stored in memory",
          "A JavaScript representation of the UI",
          "A database for storing component state",
          "A styling framework for React"
        ],
        correct: 1
      },
      {
        id: 2,
        question: "Which HTTP method is typically used for updating existing resources?",
        options: ["GET", "POST", "PUT", "DELETE"],
        correct: 2
      }
    ],
    completed: 0,
    total: 10
  };

  const sendMessage = () => {
    if (!currentMessage.trim()) return;

    const newMessage = {
      id: chatMessages.length + 1,
      type: "user",
      content: currentMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages([...chatMessages, newMessage]);
    setCurrentMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: chatMessages.length + 2,
        type: "ai",
        content: "That's a great question! Let me provide you with detailed feedback on your response. I notice you covered the key points well, but here are some areas for improvement...",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 gradient-hero rounded-xl flex items-center justify-center shadow-glow animate-pulse-glow">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">AI Mentor</h1>
              <p className="text-muted-foreground">Your personal career development assistant</p>
            </div>
          </div>
        </div>

        {/* Feature Navigation */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className={`card-elevated text-left transition-all duration-200 ${
                  activeFeature === feature.id
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "hover:shadow-medium"
                }`}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <feature.icon className="w-6 h-6" />
                  <h3 className="font-semibold">{feature.title}</h3>
                </div>
                <p className="text-sm opacity-90">{feature.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Mock Interview Feature */}
        {activeFeature === "interview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-in-left">
            {/* Chat Interface */}
            <div className="lg:col-span-2">
              <div className="card-elevated h-[600px] flex flex-col">
                <div className="border-b border-border p-4">
                  <h3 className="font-semibold">Interview Practice Session</h3>
                  <p className="text-sm text-muted-foreground">Practice with AI and get instant feedback</p>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          message.type === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-secondary text-secondary-foreground p-3 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="border-t border-border p-4">
                  <div className="flex space-x-2">
                    <Input
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      placeholder="Type your answer here..."
                      onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={sendMessage} className="btn-primary">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Interview Questions Panel */}
            <div className="space-y-6">
              <div className="card-elevated">
                <h3 className="font-semibold mb-4">Sample Questions</h3>
                <div className="space-y-3">
                  {interviewQuestions.map((question, index) => (
                    <div
                      key={index}
                      className="p-3 bg-secondary/50 rounded-lg cursor-pointer hover:bg-secondary transition-colors duration-200"
                    >
                      <p className="text-sm">{question}</p>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 btn-accent">
                  <Play className="w-4 h-4 mr-2" />
                  Start New Session
                </Button>
              </div>

              <div className="card-elevated">
                <h3 className="font-semibold mb-4">Session Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Questions Answered</span>
                    <span className="text-sm font-medium">8/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Average Score</span>
                    <span className="text-sm font-medium">85%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Time Taken</span>
                    <span className="text-sm font-medium">25 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Resume Fixer Feature */}
        {activeFeature === "resume" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-in-left">
            {/* Upload Section */}
            <div className="space-y-6">
              <div className="card-elevated">
                <h3 className="font-semibold mb-4">Upload Your Resume</h3>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">Drop your resume here or click to browse</p>
                  <p className="text-xs text-muted-foreground mb-4">Supports PDF, DOC, DOCX (Max 5MB)</p>
                  <Button className="btn-primary">
                    Choose File
                  </Button>
                </div>
              </div>

              <div className="card-elevated">
                <h3 className="font-semibold mb-4">Resume Analysis</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Overall Score</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-2 bg-secondary rounded-full">
                        <div 
                          className="h-2 bg-gradient-primary rounded-full" 
                          style={{ width: `${resumeAnalysis.score}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{resumeAnalysis.score}%</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Re-analyze Resume
                  </Button>
                </div>
              </div>
            </div>

            {/* Analysis Results */}
            <div className="space-y-6">
              <div className="card-elevated">
                <h3 className="font-semibold mb-4">AI Recommendations</h3>
                <div className="space-y-4">
                  {resumeAnalysis.improvements.map((improvement, index) => (
                    <div key={index} className="p-4 bg-secondary/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={improvement.priority === "High" ? "destructive" : "secondary"}
                            className="text-xs"
                          >
                            {improvement.priority}
                          </Badge>
                          <span className="text-sm font-medium">{improvement.type}</span>
                        </div>
                        {improvement.priority === "High" ? (
                          <AlertCircle className="w-4 h-4 text-destructive" />
                        ) : (
                          <CheckCircle className="w-4 h-4 text-warning" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{improvement.issue}</p>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 btn-accent">
                  <Download className="w-4 h-4 mr-2" />
                  Download Improved Resume
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Skills Assessment Feature */}
        {activeFeature === "skills" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-in-left">
            {/* Quiz Interface */}
            <div className="lg:col-span-2">
              <div className="card-elevated">
                <div className="border-b border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">{skillAssessment.category} Assessment</h3>
                    <div className="text-sm text-muted-foreground">
                      Question {skillAssessment.completed + 1} of {skillAssessment.total}
                    </div>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className="bg-gradient-primary h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${((skillAssessment.completed + 1) / skillAssessment.total) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-lg font-medium mb-6">
                    {skillAssessment.questions[0].question}
                  </h4>

                  <div className="space-y-3">
                    {skillAssessment.questions[0].options.map((option, index) => (
                      <button
                        key={index}
                        className="w-full p-4 text-left bg-secondary/50 hover:bg-secondary rounded-lg transition-colors duration-200"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-4 h-4 border-2 border-border rounded-full"></div>
                          <span>{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between mt-8">
                    <Button variant="outline">Previous</Button>
                    <Button className="btn-primary">Next Question</Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills Panel */}
            <div className="space-y-6">
              <div className="card-elevated">
                <h3 className="font-semibold mb-4">Available Assessments</h3>
                <div className="space-y-3">
                  {[
                    "Full-Stack Development",
                    "Data Science & ML",
                    "UI/UX Design",
                    "Digital Marketing",
                    "Project Management"
                  ].map((skill) => (
                    <div
                      key={skill}
                      className="p-3 bg-secondary/50 rounded-lg cursor-pointer hover:bg-secondary transition-colors duration-200"
                    >
                      <p className="text-sm font-medium">{skill}</p>
                      <p className="text-xs text-muted-foreground">10 questions • 15 min</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-elevated">
                <h3 className="font-semibold mb-4">Your Progress</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Completed Assessments</span>
                    <span className="font-medium">3</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Average Score</span>
                    <span className="font-medium">82%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Certificates Earned</span>
                    <span className="font-medium">2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIMentor;