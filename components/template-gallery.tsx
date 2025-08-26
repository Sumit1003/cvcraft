"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Eye, Star } from "lucide-react"

interface Template {
  id: string
  name: string
  description: string
  category: "modern" | "classic" | "creative" | "minimal"
  preview: string
  features: string[]
  recommended: boolean
}

const templates: Template[] = [
  {
    id: "modern-professional",
    name: "Modern Professional",
    description: "Clean, modern design perfect for tech and business roles",
    category: "modern",
    preview: "/modern-professional-resume.png",
    features: ["ATS-Friendly", "Clean Layout", "Professional Colors"],
    recommended: true,
  },
  {
    id: "classic-traditional",
    name: "Classic Traditional",
    description: "Traditional format ideal for conservative industries",
    category: "classic",
    preview: "/classic-resume-template.png",
    features: ["Traditional Format", "Conservative Design", "Easy to Read"],
    recommended: false,
  },
  {
    id: "creative-designer",
    name: "Creative Designer",
    description: "Eye-catching design for creative professionals",
    category: "creative",
    preview: "/creative-designer-resume-template.png",
    features: ["Visual Appeal", "Creative Layout", "Portfolio Friendly"],
    recommended: false,
  },
  {
    id: "minimal-clean",
    name: "Minimal Clean",
    description: "Minimalist design that focuses on content",
    category: "minimal",
    preview: "/minimal-clean-resume-template.png",
    features: ["Minimalist", "Content Focused", "Highly Readable"],
    recommended: true,
  },
  {
    id: "student-friendly",
    name: "Student Friendly",
    description: "Designed specifically for students and new graduates",
    category: "modern",
    preview: "/student-friendly-resume-template.png",
    features: ["Student Optimized", "Skills Focused", "Project Showcase"],
    recommended: true,
  },
  {
    id: "tech-focused",
    name: "Tech Focused",
    description: "Perfect for software developers and tech professionals",
    category: "modern",
    preview: "/tech-focused-resume-template.png",
    features: ["Tech Industry", "Skills Emphasis", "Project Links"],
    recommended: false,
  },
]

interface TemplateGalleryProps {
  onBack: () => void
  onSelectTemplate: (template: Template) => void
}

export default function TemplateGallery({ onBack, onSelectTemplate }: TemplateGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const categories = [
    { id: "all", name: "All Templates" },
    { id: "modern", name: "Modern" },
    { id: "classic", name: "Classic" },
    { id: "creative", name: "Creative" },
    { id: "minimal", name: "Minimal" },
  ]

  const filteredTemplates =
    selectedCategory === "all" ? templates : templates.filter((template) => template.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-bold">Resume Templates</h1>
                <p className="text-sm text-muted-foreground">Choose from our collection of ATS-friendly templates</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className="hover-lift"
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template, index) => (
            <Card
              key={template.id}
              className="hover-lift animate-fade-in-scale cursor-pointer group"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => onSelectTemplate(template)}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={template.preview || "/placeholder.svg"}
                    alt={template.name}
                    className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                  />
                  {template.recommended && (
                    <Badge className="absolute top-2 right-2 bg-primary">
                      <Star className="w-3 h-3 mr-1" />
                      Recommended
                    </Badge>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button size="sm">Use Template</Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg mb-2">{template.name}</CardTitle>
                <CardDescription className="mb-3">{template.description}</CardDescription>
                <div className="flex flex-wrap gap-1">
                  {template.features.map((feature) => (
                    <Badge key={feature} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Template Tips */}
        <Card className="mt-12 bg-gradient-to-r from-primary/5 to-secondary/5">
          <CardHeader>
            <CardTitle>Choosing the Right Template</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2 text-primary">For Students & New Graduates:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Choose templates that emphasize education and projects</li>
                  <li>• Modern or Student Friendly templates work best</li>
                  <li>• Focus on skills and academic achievements</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-secondary">For Experienced Professionals:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Classic or Professional templates are ideal</li>
                  <li>• Emphasize work experience and achievements</li>
                  <li>• Consider industry-specific preferences</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
