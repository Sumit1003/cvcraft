"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, ArrowRight, Plus, Trash2, Eye, HelpCircle, Palette } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import ResumePreview from "./resume-preview"

interface ResumeData {
  personalInfo: {
    fullName: string
    email: string
    phone: string
    location: string
    linkedin: string
    website: string
  }
  summary: string
  education: Array<{
    id: string
    school: string
    degree: string
    field: string
    graduationDate: string
    gpa: string
  }>
  experience: Array<{
    id: string
    company: string
    position: string
    startDate: string
    endDate: string
    current: boolean
    description: string
  }>
  skills: string[]
  projects: Array<{
    id: string
    name: string
    description: string
    technologies: string
    link: string
  }>
}

interface CustomizationOptions {
  fontFamily: string
  fontSize: string
  colorScheme: string
  lineSpacing: string
  headerStyle: string
  accentColor: string
}

const initialData: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
  },
  summary: "",
  education: [],
  experience: [],
  skills: [],
  projects: [],
}

const initialCustomization: CustomizationOptions = {
  fontFamily: "inter",
  fontSize: "medium",
  colorScheme: "professional",
  lineSpacing: "normal",
  headerStyle: "modern",
  accentColor: "#2563eb",
}

interface ResumeBuilderProps {
  onBack: () => void
}

export default function ResumeBuilder({ onBack }: ResumeBuilderProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [resumeData, setResumeData] = useState<ResumeData>(initialData)
  const [customization, setCustomization] = useState<CustomizationOptions>(initialCustomization)
  const [showPreview, setShowPreview] = useState(false)

  const steps = [
    { title: "Personal Info", description: "Basic contact information" },
    { title: "Summary", description: "Professional summary" },
    { title: "Education", description: "Academic background" },
    { title: "Experience", description: "Work experience" },
    { title: "Skills", description: "Technical and soft skills" },
    { title: "Projects", description: "Personal and academic projects" },
    { title: "Customize", description: "Fonts, colors, and styling" },
  ]

  const progress = ((currentStep + 1) / steps.length) * 100

  const addEducation = () => {
    const newEducation = {
      id: Date.now().toString(),
      school: "",
      degree: "",
      field: "",
      graduationDate: "",
      gpa: "",
    }
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, newEducation],
    }))
  }

  const addExperience = () => {
    const newExperience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    }
    setResumeData((prev) => ({
      ...prev,
      experience: [...prev.experience, newExperience],
    }))
  }

  const addProject = () => {
    const newProject = {
      id: Date.now().toString(),
      name: "",
      description: "",
      technologies: "",
      link: "",
    }
    setResumeData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }))
  }

  const addSkill = (skill: string) => {
    if (skill.trim() && !resumeData.skills.includes(skill.trim())) {
      setResumeData((prev) => ({
        ...prev,
        skills: [...prev.skills, skill.trim()],
      }))
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    }))
  }

  if (showPreview) {
    return (
      <ResumePreview
        resumeData={resumeData}
        customization={customization}
        onBack={() => setShowPreview(false)}
        onEdit={() => setShowPreview(false)}
      />
    )
  }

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
                <h1 className="text-xl font-bold">Resume Builder</h1>
                <p className="text-sm text-muted-foreground">
                  Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setShowPreview(true)}>
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="animate-fade-in-scale">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {currentStep === 6 && <Palette className="w-5 h-5" />}
                {steps[currentStep].title}
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="w-4 h-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">{getStepTip(currentStep)}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </CardTitle>
              <CardDescription>{steps[currentStep].description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">{renderStepContent()}</CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <Button
              onClick={() => {
                if (currentStep === steps.length - 1) {
                  setShowPreview(true)
                } else {
                  setCurrentStep(Math.min(steps.length - 1, currentStep + 1))
                }
              }}
            >
              {currentStep === steps.length - 1 ? (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview Resume
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  function renderStepContent() {
    switch (currentStep) {
      case 0: // Personal Info
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={resumeData.personalInfo.fullName}
                onChange={(e) =>
                  setResumeData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, fullName: e.target.value },
                  }))
                }
                placeholder="John Doe"
              />
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={resumeData.personalInfo.email}
                onChange={(e) =>
                  setResumeData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, email: e.target.value },
                  }))
                }
                placeholder="john@example.com"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                value={resumeData.personalInfo.phone}
                onChange={(e) =>
                  setResumeData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, phone: e.target.value },
                  }))
                }
                placeholder="(555) 123-4567"
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={resumeData.personalInfo.location}
                onChange={(e) =>
                  setResumeData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, location: e.target.value },
                  }))
                }
                placeholder="City, State"
              />
            </div>
            <div>
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input
                id="linkedin"
                value={resumeData.personalInfo.linkedin}
                onChange={(e) =>
                  setResumeData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, linkedin: e.target.value },
                  }))
                }
                placeholder="linkedin.com/in/johndoe"
              />
            </div>
          </div>
        )

      case 1: // Summary
        return (
          <div>
            <Label htmlFor="summary">Professional Summary</Label>
            <Textarea
              id="summary"
              value={resumeData.summary}
              onChange={(e) => setResumeData((prev) => ({ ...prev, summary: e.target.value }))}
              placeholder="Write a brief summary highlighting your key qualifications, skills, and career objectives..."
              rows={6}
            />
            <p className="text-sm text-muted-foreground mt-2">
              Tip: Keep it concise (2-3 sentences) and focus on what makes you unique as a candidate.
            </p>
          </div>
        )

      case 2: // Education
        return (
          <div className="space-y-4">
            {resumeData.education.map((edu, index) => (
              <Card key={edu.id} className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>School/University *</Label>
                    <Input
                      value={edu.school}
                      onChange={(e) => {
                        const updated = [...resumeData.education]
                        updated[index].school = e.target.value
                        setResumeData((prev) => ({ ...prev, education: updated }))
                      }}
                      placeholder="University of Example"
                    />
                  </div>
                  <div>
                    <Label>Degree *</Label>
                    <Input
                      value={edu.degree}
                      onChange={(e) => {
                        const updated = [...resumeData.education]
                        updated[index].degree = e.target.value
                        setResumeData((prev) => ({ ...prev, education: updated }))
                      }}
                      placeholder="Bachelor of Science"
                    />
                  </div>
                  <div>
                    <Label>Field of Study</Label>
                    <Input
                      value={edu.field}
                      onChange={(e) => {
                        const updated = [...resumeData.education]
                        updated[index].field = e.target.value
                        setResumeData((prev) => ({ ...prev, education: updated }))
                      }}
                      placeholder="Computer Science"
                    />
                  </div>
                  <div>
                    <Label>Graduation Date</Label>
                    <Input
                      value={edu.graduationDate}
                      onChange={(e) => {
                        const updated = [...resumeData.education]
                        updated[index].graduationDate = e.target.value
                        setResumeData((prev) => ({ ...prev, education: updated }))
                      }}
                      placeholder="May 2024"
                    />
                  </div>
                  <div>
                    <Label>GPA (Optional)</Label>
                    <Input
                      value={edu.gpa}
                      onChange={(e) => {
                        const updated = [...resumeData.education]
                        updated[index].gpa = e.target.value
                        setResumeData((prev) => ({ ...prev, education: updated }))
                      }}
                      placeholder="3.8/4.0"
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const updated = resumeData.education.filter((e) => e.id !== edu.id)
                        setResumeData((prev) => ({ ...prev, education: updated }))
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
            <Button variant="outline" onClick={addEducation} className="w-full bg-transparent">
              <Plus className="w-4 h-4 mr-2" />
              Add Education
            </Button>
          </div>
        )

      case 3: // Experience
        return (
          <div className="space-y-4">
            {resumeData.experience.map((exp, index) => (
              <Card key={exp.id} className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Company *</Label>
                    <Input
                      value={exp.company}
                      onChange={(e) => {
                        const updated = [...resumeData.experience]
                        updated[index].company = e.target.value
                        setResumeData((prev) => ({ ...prev, experience: updated }))
                      }}
                      placeholder="Company Name"
                    />
                  </div>
                  <div>
                    <Label>Position *</Label>
                    <Input
                      value={exp.position}
                      onChange={(e) => {
                        const updated = [...resumeData.experience]
                        updated[index].position = e.target.value
                        setResumeData((prev) => ({ ...prev, experience: updated }))
                      }}
                      placeholder="Software Intern"
                    />
                  </div>
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      value={exp.startDate}
                      onChange={(e) => {
                        const updated = [...resumeData.experience]
                        updated[index].startDate = e.target.value
                        setResumeData((prev) => ({ ...prev, experience: updated }))
                      }}
                      placeholder="June 2023"
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      value={exp.endDate}
                      onChange={(e) => {
                        const updated = [...resumeData.experience]
                        updated[index].endDate = e.target.value
                        setResumeData((prev) => ({ ...prev, experience: updated }))
                      }}
                      placeholder="August 2023"
                      disabled={exp.current}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Description</Label>
                    <Textarea
                      value={exp.description}
                      onChange={(e) => {
                        const updated = [...resumeData.experience]
                        updated[index].description = e.target.value
                        setResumeData((prev) => ({ ...prev, experience: updated }))
                      }}
                      placeholder="• Developed web applications using React and Node.js&#10;• Collaborated with team of 5 developers&#10;• Improved application performance by 30%"
                      rows={4}
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const updated = resumeData.experience.filter((e) => e.id !== exp.id)
                        setResumeData((prev) => ({ ...prev, experience: updated }))
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
            <Button variant="outline" onClick={addExperience} className="w-full bg-transparent">
              <Plus className="w-4 h-4 mr-2" />
              Add Experience
            </Button>
          </div>
        )

      case 4: // Skills
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="skillInput">Add Skills</Label>
              <div className="flex gap-2">
                <Input
                  id="skillInput"
                  placeholder="Type a skill and press Enter"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      addSkill(e.currentTarget.value)
                      e.currentTarget.value = ""
                    }
                  }}
                />
                <Button
                  type="button"
                  onClick={() => {
                    const input = document.getElementById("skillInput") as HTMLInputElement
                    addSkill(input.value)
                    input.value = ""
                  }}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {resumeData.skills.map((skill, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {skill}
                  <button onClick={() => removeSkill(skill)} className="ml-1 hover:text-destructive">
                    ×
                  </button>
                </Badge>
              ))}
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="font-medium mb-2">Suggested skills for students:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "JavaScript",
                  "Python",
                  "React",
                  "HTML/CSS",
                  "Git",
                  "Communication",
                  "Problem Solving",
                  "Teamwork",
                ].map((skill) => (
                  <Button
                    key={skill}
                    variant="outline"
                    size="sm"
                    onClick={() => addSkill(skill)}
                    disabled={resumeData.skills.includes(skill)}
                  >
                    + {skill}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )

      case 5: // Projects
        return (
          <div className="space-y-4">
            {resumeData.projects.map((project, index) => (
              <Card key={project.id} className="p-4">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label>Project Name *</Label>
                    <Input
                      value={project.name}
                      onChange={(e) => {
                        const updated = [...resumeData.projects]
                        updated[index].name = e.target.value
                        setResumeData((prev) => ({ ...prev, projects: updated }))
                      }}
                      placeholder="Personal Portfolio Website"
                    />
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={project.description}
                      onChange={(e) => {
                        const updated = [...resumeData.projects]
                        updated[index].description = e.target.value
                        setResumeData((prev) => ({ ...prev, projects: updated }))
                      }}
                      placeholder="Built a responsive portfolio website to showcase my projects and skills..."
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label>Technologies Used</Label>
                    <Input
                      value={project.technologies}
                      onChange={(e) => {
                        const updated = [...resumeData.projects]
                        updated[index].technologies = e.target.value
                        setResumeData((prev) => ({ ...prev, projects: updated }))
                      }}
                      placeholder="React, TypeScript, Tailwind CSS"
                    />
                  </div>
                  <div>
                    <Label>Project Link (Optional)</Label>
                    <Input
                      value={project.link}
                      onChange={(e) => {
                        const updated = [...resumeData.projects]
                        updated[index].link = e.target.value
                        setResumeData((prev) => ({ ...prev, projects: updated }))
                      }}
                      placeholder="https://github.com/username/project"
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const updated = resumeData.projects.filter((p) => p.id !== project.id)
                        setResumeData((prev) => ({ ...prev, projects: updated }))
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
            <Button variant="outline" onClick={addProject} className="w-full bg-transparent">
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>
          </div>
        )

      case 6: // Customize
        return (
          <div className="space-y-6">
            {/* Font Selection */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Font Family</Label>
              <Select
                value={customization.fontFamily}
                onValueChange={(value) => setCustomization((prev) => ({ ...prev, fontFamily: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inter">Inter (Modern & Clean)</SelectItem>
                  <SelectItem value="roboto">Roboto (Professional)</SelectItem>
                  <SelectItem value="times">Times New Roman (Traditional)</SelectItem>
                  <SelectItem value="arial">Arial (Classic)</SelectItem>
                  <SelectItem value="georgia">Georgia (Elegant)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Font Size */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Font Size</Label>
              <Select
                value={customization.fontSize}
                onValueChange={(value) => setCustomization((prev) => ({ ...prev, fontSize: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small (10-11pt)</SelectItem>
                  <SelectItem value="medium">Medium (11-12pt)</SelectItem>
                  <SelectItem value="large">Large (12-13pt)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Color Scheme */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Color Scheme</Label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "professional", label: "Professional Blue", color: "#2563eb" },
                  { value: "modern", label: "Modern Gray", color: "#374151" },
                  { value: "creative", label: "Creative Teal", color: "#0891b2" },
                  { value: "elegant", label: "Elegant Purple", color: "#7c3aed" },
                  { value: "warm", label: "Warm Orange", color: "#ea580c" },
                  { value: "classic", label: "Classic Black", color: "#000000" },
                ].map((scheme) => (
                  <Button
                    key={scheme.value}
                    variant={customization.colorScheme === scheme.value ? "default" : "outline"}
                    className="justify-start h-auto p-3"
                    onClick={() => {
                      setCustomization((prev) => ({
                        ...prev,
                        colorScheme: scheme.value,
                        accentColor: scheme.color,
                      }))
                    }}
                  >
                    <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: scheme.color }} />
                    {scheme.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Line Spacing */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Line Spacing</Label>
              <Select
                value={customization.lineSpacing}
                onValueChange={(value) => setCustomization((prev) => ({ ...prev, lineSpacing: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="compact">Compact (1.2)</SelectItem>
                  <SelectItem value="normal">Normal (1.4)</SelectItem>
                  <SelectItem value="relaxed">Relaxed (1.6)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Header Style */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Header Style</Label>
              <Select
                value={customization.headerStyle}
                onValueChange={(value) => setCustomization((prev) => ({ ...prev, headerStyle: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="modern">Modern (Clean lines)</SelectItem>
                  <SelectItem value="classic">Classic (Traditional)</SelectItem>
                  <SelectItem value="minimal">Minimal (Simple)</SelectItem>
                  <SelectItem value="bold">Bold (Strong emphasis)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>ATS Tip:</strong> These customizations maintain ATS compatibility while allowing you to
                personalize your resume. All fonts and colors chosen are professional and scanner-friendly.
              </p>
            </div>
          </div>
        )

      default:
        return null
    }
  }
}

function getStepTip(step: number): string {
  const tips = [
    "Use a professional email address and include your LinkedIn profile to make a strong first impression.",
    "Write a compelling summary that highlights your unique value proposition in 2-3 sentences.",
    "List your most recent education first. Include relevant coursework, honors, or academic achievements.",
    "Use action verbs and quantify your achievements. Even internships and part-time jobs count!",
    "Include both technical skills (programming languages, software) and soft skills (communication, leadership).",
    "Showcase projects that demonstrate your skills. Include personal projects, coursework, or hackathon entries.",
    "Customize your resume's appearance while maintaining ATS compatibility. Choose professional fonts and colors that reflect your personality.",
  ]
  return tips[step] || ""
}
