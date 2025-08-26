"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, CheckCircle, XCircle, AlertTriangle, Lightbulb, Target, FileText } from "lucide-react"

interface ATSGuideProps {
  onBack: () => void
}

export default function ATSGuide({ onBack }: ATSGuideProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-xl font-bold">ATS-Friendly Resume Guide</h1>
              <p className="text-sm text-muted-foreground">
                Learn how to create resumes that pass Applicant Tracking Systems
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Introduction */}
        <Card className="mb-8 animate-fade-in-scale">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-6 h-6 text-primary" />
              <CardTitle>What is an ATS?</CardTitle>
            </div>
            <CardDescription>
              An Applicant Tracking System (ATS) is software used by employers to filter and rank resumes before they
              reach human recruiters. Over 90% of large companies use ATS systems, making it crucial to optimize your
              resume for these systems.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* ATS Do's and Don'ts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="animate-fade-in-scale">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                ATS-Friendly Practices
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Use Standard Fonts</p>
                  <p className="text-sm text-muted-foreground">Arial, Calibri, Times New Roman</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Include Keywords</p>
                  <p className="text-sm text-muted-foreground">Match job description terms</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Use Standard Headings</p>
                  <p className="text-sm text-muted-foreground">Experience, Education, Skills</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Save as .docx or .pdf</p>
                  <p className="text-sm text-muted-foreground">Most compatible formats</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Use Bullet Points</p>
                  <p className="text-sm text-muted-foreground">Easy for ATS to parse</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in-scale" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <XCircle className="w-5 h-5" />
                ATS Pitfalls to Avoid
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Complex Graphics</p>
                  <p className="text-sm text-muted-foreground">Charts, images, logos</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Tables and Columns</p>
                  <p className="text-sm text-muted-foreground">Can confuse ATS parsing</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Creative Fonts</p>
                  <p className="text-sm text-muted-foreground">Decorative or script fonts</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Headers/Footers</p>
                  <p className="text-sm text-muted-foreground">ATS may not read them</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Special Characters</p>
                  <p className="text-sm text-muted-foreground">Symbols, fancy bullets</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Keyword Optimization */}
        <Card className="mb-8 animate-fade-in-scale" style={{ animationDelay: "0.2s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Keyword Optimization Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">1. Analyze Job Posting</h4>
                <p className="text-sm text-muted-foreground">Identify key skills, qualifications, and requirements</p>
              </div>
              <div className="text-center p-4 bg-secondary/5 rounded-lg">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-semibold mb-2">2. Match Keywords</h4>
                <p className="text-sm text-muted-foreground">Include exact terms from the job description</p>
              </div>
              <div className="text-center p-4 bg-accent/5 rounded-lg">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold mb-2">3. Natural Integration</h4>
                <p className="text-sm text-muted-foreground">Weave keywords naturally into your experience</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student-Specific Tips */}
        <Card className="mb-8 animate-fade-in-scale" style={{ animationDelay: "0.3s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              ATS Tips for Students & New Graduates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge variant="secondary">Education</Badge>
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Include relevant coursework that matches job requirements
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    List academic projects with technical keywords
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Include GPA if 3.5 or higher
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge variant="secondary">Experience</Badge>
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Include internships, part-time jobs, and volunteer work
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Highlight transferable skills from any experience
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Use action verbs and quantify achievements
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Common ATS Keywords by Field */}
        <Card className="mb-8 animate-fade-in-scale" style={{ animationDelay: "0.4s" }}>
          <CardHeader>
            <CardTitle>Common ATS Keywords by Field</CardTitle>
            <CardDescription>Include relevant keywords from your target industry</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-primary">Technology</h4>
                <div className="flex flex-wrap gap-1">
                  {["JavaScript", "Python", "React", "Node.js", "SQL", "Git", "Agile", "API", "Cloud", "DevOps"].map(
                    (keyword) => (
                      <Badge key={keyword} variant="outline" className="text-xs">
                        {keyword}
                      </Badge>
                    ),
                  )}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-secondary">Business</h4>
                <div className="flex flex-wrap gap-1">
                  {[
                    "Analysis",
                    "Strategy",
                    "Management",
                    "Leadership",
                    "Excel",
                    "PowerPoint",
                    "CRM",
                    "KPI",
                    "ROI",
                    "Process",
                  ].map((keyword) => (
                    <Badge key={keyword} variant="outline" className="text-xs">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-accent">Marketing</h4>
                <div className="flex flex-wrap gap-1">
                  {[
                    "SEO",
                    "SEM",
                    "Analytics",
                    "Social Media",
                    "Content",
                    "Campaign",
                    "Brand",
                    "Digital",
                    "Email",
                    "Conversion",
                  ].map((keyword) => (
                    <Badge key={keyword} variant="outline" className="text-xs">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Testing Your Resume */}
        <Card className="animate-fade-in-scale" style={{ animationDelay: "0.5s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-primary" />
              Test Your Resume's ATS Compatibility
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Simple ATS Test:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Copy your resume text and paste it into a plain text editor</li>
                <li>Check if the formatting is readable and information is in the right order</li>
                <li>Ensure contact information and section headers are clear</li>
                <li>Verify that bullet points and spacing are preserved</li>
              </ol>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h5 className="font-medium mb-2 text-green-600">Good ATS Parsing</h5>
                <p className="text-sm text-muted-foreground">
                  Text flows logically, sections are clear, contact info is at the top
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h5 className="font-medium mb-2 text-red-600">Poor ATS Parsing</h5>
                <p className="text-sm text-muted-foreground">
                  Jumbled text, missing information, unclear section breaks
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
