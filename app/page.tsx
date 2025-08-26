"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Users, Award, Zap, ArrowRight, Eye, Star } from "lucide-react"
import ResumeBuilder from "@/components/resume-builder"
import TemplateGallery from "@/components/template-gallery"
import ATSGuide from "@/components/ats-guide"

export default function HomePage() {
  const [currentView, setCurrentView] = useState<"home" | "builder" | "templates" | "guide">("home")

  if (currentView === "builder") {
    return <ResumeBuilder onBack={() => setCurrentView("home")} />
  }

  if (currentView === "templates") {
    return (
      <TemplateGallery
        onBack={() => setCurrentView("home")}
        onSelectTemplate={(template) => setCurrentView("builder")}
      />
    )
  }

  if (currentView === "guide") {
    return <ATSGuide onBack={() => setCurrentView("home")} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">ResumeBuilder</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Button variant="ghost" onClick={() => setCurrentView("templates")}>
                Templates
              </Button>
              <Button variant="ghost" onClick={() => setCurrentView("guide")}>
                ATS Guide
              </Button>
              <Button onClick={() => setCurrentView("builder")} className="animate-pulse-glow">
                Start Building
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="animate-slide-in-up">
            <Badge variant="secondary" className="mb-4">
              <Star className="w-4 h-4 mr-1" />
              ATS-Friendly Resume Builder
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Build Your Perfect Resume
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Create professional, ATS-friendly resumes that get you noticed. Perfect for students, graduates, and
              career changers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => setCurrentView("builder")} className="hover-lift animate-fade-in-scale">
                <FileText className="w-5 h-5 mr-2" />
                Start Building Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => setCurrentView("templates")} className="hover-lift">
                <Eye className="w-5 h-5 mr-2" />
                View Templates
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Resume Builder?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Designed specifically for students and new graduates with features that matter most
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-lift animate-fade-in-scale">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>ATS-Optimized</CardTitle>
                <CardDescription>
                  All templates are designed to pass Applicant Tracking Systems with proper formatting and keywords
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover-lift animate-fade-in-scale" style={{ animationDelay: "0.1s" }}>
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Student-Friendly</CardTitle>
                <CardDescription>
                  Templates and guidance specifically designed for students, graduates, and entry-level professionals
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover-lift animate-fade-in-scale" style={{ animationDelay: "0.2s" }}>
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Professional Templates</CardTitle>
                <CardDescription>
                  Choose from multiple professionally designed templates that make a great first impression
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in-scale">
              <div className="text-3xl font-bold text-primary mb-2">10+</div>
              <div className="text-muted-foreground">Professional Templates</div>
            </div>
            <div className="animate-fade-in-scale" style={{ animationDelay: "0.1s" }}>
              <div className="text-3xl font-bold text-secondary mb-2">100%</div>
              <div className="text-muted-foreground">ATS Compatible</div>
            </div>
            <div className="animate-fade-in-scale" style={{ animationDelay: "0.2s" }}>
              <div className="text-3xl font-bold text-accent mb-2">5min</div>
              <div className="text-muted-foreground">Quick Setup</div>
            </div>
            <div className="animate-fade-in-scale" style={{ animationDelay: "0.3s" }}>
              <div className="text-3xl font-bold text-primary mb-2">Free</div>
              <div className="text-muted-foreground">Always Free</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Resume?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join thousands of students who have successfully landed their dream jobs with our resume builder
          </p>
          <Button size="lg" onClick={() => setCurrentView("builder")} className="hover-lift animate-pulse-glow">
            <FileText className="w-5 h-5 mr-2" />
            Get Started Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-card/30">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2024 ResumeBuilder. Built for students, by students.</p>
        </div>
      </footer>
    </div>
  )
}
