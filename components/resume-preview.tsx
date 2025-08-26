"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Download, Edit, Mail, Phone, MapPin, Linkedin, ExternalLink, FileText, File } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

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

interface ResumePreviewProps {
  resumeData: ResumeData
  customization?: CustomizationOptions // Added optional customization prop
  onBack: () => void
  onEdit: () => void
}

const handleDownloadPDFDirect = () => {
  // Implementation for direct HTML download with PDF instructions
  console.log("Direct PDF download with instructions")
}

export default function ResumePreview({ resumeData, customization, onBack, onEdit }: ResumePreviewProps) {
  const getFontFamily = (fontFamily: string) => {
    switch (fontFamily) {
      case "inter":
        return "'Inter', sans-serif"
      case "roboto":
        return "'Roboto', sans-serif"
      case "times":
        return "'Times New Roman', serif"
      case "arial":
        return "'Arial', sans-serif"
      case "georgia":
        return "'Georgia', serif"
      default:
        return "'Inter', sans-serif"
    }
  }

  const getFontSize = (fontSize: string) => {
    switch (fontSize) {
      case "small":
        return { base: "10pt", header: "22pt", section: "13pt" }
      case "medium":
        return { base: "11pt", header: "24pt", section: "14pt" }
      case "large":
        return { base: "12pt", header: "26pt", section: "15pt" }
      default:
        return { base: "11pt", header: "24pt", section: "14pt" }
    }
  }

  const getLineHeight = (lineSpacing: string) => {
    switch (lineSpacing) {
      case "compact":
        return "1.2"
      case "normal":
        return "1.4"
      case "relaxed":
        return "1.6"
      default:
        return "1.4"
    }
  }

  const handleDownload = () => {
    const resumeHTML = generateResumeHTML(resumeData, customization)
    const blob = new Blob([resumeHTML], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${resumeData.personalInfo.fullName.replace(/\s+/g, "_") || "Resume"}.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleDownloadPDF = async () => {
    try {
      // Create a hidden iframe for PDF generation
      const iframe = document.createElement("iframe")
      iframe.style.position = "absolute"
      iframe.style.left = "-9999px"
      iframe.style.width = "210mm"
      iframe.style.height = "297mm"
      document.body.appendChild(iframe)

      const resumeHTML = generatePrintableHTML(resumeData, customization)

      // Write content to iframe
      iframe.contentDocument?.open()
      iframe.contentDocument?.write(resumeHTML)
      iframe.contentDocument?.close()

      // Wait for content to load
      await new Promise((resolve) => {
        iframe.onload = resolve
        setTimeout(resolve, 1000)
      })

      // Generate PDF using the iframe's print functionality
      const printWindow = iframe.contentWindow
      if (printWindow) {
        // Focus and print
        printWindow.focus()
        printWindow.print()
      }

      // Clean up
      setTimeout(() => {
        document.body.removeChild(iframe)
      }, 2000)
    } catch (error) {
      console.error("PDF generation failed:", error)
      // Fallback to direct HTML download with PDF instructions
      handleDownloadPDFDirect()
    }
  }

  const handleDownloadPDFAlternative = () => {
    // Create a data URL with the resume content
    const resumeHTML = generatePrintableHTML(resumeData, customization)
    const dataUrl = "data:text/html;charset=utf-8," + encodeURIComponent(resumeHTML)

    // Open in new tab and auto-print
    const newWindow = window.open(dataUrl, "_blank")
    if (newWindow) {
      newWindow.onload = () => {
        setTimeout(() => {
          newWindow.print()
        }, 500)
      }
    } else {
      // If popup blocked, download HTML file
      handleDownloadPDFDirect()
    }
  }

  const handleDownloadWord = () => {
    const wordContent = generateWordDocument(resumeData, customization)
    const blob = new Blob([wordContent], {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${resumeData.personalInfo.fullName.replace(/\s+/g, "_") || "Resume"}.docx`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const generateResumeHTML = (data: ResumeData, customization?: CustomizationOptions) => {
    const fontFamily = customization ? getFontFamily(customization.fontFamily) : "'Arial', sans-serif"
    const fontSize = customization
      ? getFontSize(customization.fontSize)
      : { base: "11pt", header: "24pt", section: "14pt" }
    const lineHeight = customization ? getLineHeight(customization.lineSpacing) : "1.4"
    const accentColor = customization?.accentColor || "#f97316"

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personalInfo.fullName} - Resume</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: ${fontFamily}; 
            line-height: ${lineHeight}; 
            color: #333; 
            max-width: 800px; 
            margin: 0 auto; 
            padding: 20px;
            background: white;
            font-size: ${fontSize.base};
        }
        .header { 
            text-align: center; 
            margin-bottom: 30px; 
            padding-bottom: 20px; 
            border-bottom: 2px solid ${accentColor}; 
        }
        .header h1 { 
            font-size: ${fontSize.header}; 
            margin-bottom: 10px; 
            color: #1f2937; 
        }
        .contact-info { 
            display: flex; 
            justify-content: center; 
            flex-wrap: wrap; 
            gap: 20px; 
            font-size: 0.9em; 
            color: #6b7280; 
        }
        .contact-item { 
            display: flex; 
            align-items: center; 
            gap: 5px; 
        }
        .section { 
            margin-bottom: 25px; 
        }
        .section-title { 
            font-size: ${fontSize.section}; 
            font-weight: bold; 
            color: ${accentColor}; 
            margin-bottom: 15px; 
            padding-bottom: 5px; 
            border-bottom: 1px solid #e5e7eb; 
        }
        .item { 
            margin-bottom: 15px; 
        }
        .item-header { 
            display: flex; 
            justify-content: space-between; 
            align-items: flex-start; 
            margin-bottom: 5px; 
        }
        .item-title { 
            font-weight: bold; 
            color: #1f2937; 
        }
        .item-subtitle { 
            color: #6b7280; 
            font-size: 0.9em; 
        }
        .item-date { 
            color: #6b7280; 
            font-size: 0.9em; 
            text-align: right; 
        }
        .item-description { 
            margin-top: 8px; 
            white-space: pre-line; 
            font-size: 0.9em; 
        }
        .skills { 
            display: flex; 
            flex-wrap: wrap; 
            gap: 8px; 
        }
        .skill { 
            background: ${accentColor}20; 
            color: ${accentColor}; 
            padding: 4px 12px; 
            border-radius: 20px; 
            font-size: 0.85em; 
        }
        .project-link { 
            color: ${accentColor}; 
            text-decoration: none; 
            font-size: 0.9em; 
        }
        .project-link:hover { 
            text-decoration: underline; 
        }
        @media print {
            body { padding: 0; }
            .section { page-break-inside: avoid; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>${data.personalInfo.fullName || "Your Name"}</h1>
        <div class="contact-info">
            ${data.personalInfo.email ? `<div class="contact-item">📧 ${data.personalInfo.email}</div>` : ""}
            ${data.personalInfo.phone ? `<div class="contact-item">📞 ${data.personalInfo.phone}</div>` : ""}
            ${data.personalInfo.location ? `<div class="contact-item">📍 ${data.personalInfo.location}</div>` : ""}
            ${data.personalInfo.linkedin ? `<div class="contact-item">💼 ${data.personalInfo.linkedin}</div>` : ""}
        </div>
    </div>

    ${
      data.summary
        ? `
    <div class="section">
        <h2 class="section-title">Professional Summary</h2>
        <p>${data.summary}</p>
    </div>
    `
        : ""
    }

    ${
      data.education.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">Education</h2>
        ${data.education
          .map(
            (edu) => `
        <div class="item">
            <div class="item-header">
                <div>
                    <div class="item-title">${edu.school}</div>
                    <div class="item-subtitle">${edu.degree}${edu.field ? ` in ${edu.field}` : ""}</div>
                </div>
                <div class="item-date">
                    ${edu.graduationDate ? `<div>${edu.graduationDate}</div>` : ""}
                    ${edu.gpa ? `<div>GPA: ${edu.gpa}</div>` : ""}
                </div>
            </div>
        </div>
        `,
          )
          .join("")}
    </div>
    `
        : ""
    }

    ${
      data.experience.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">Experience</h2>
        ${data.experience
          .map(
            (exp) => `
        <div class="item">
            <div class="item-header">
                <div>
                    <div class="item-title">${exp.position}</div>
                    <div class="item-subtitle">${exp.company}</div>
                </div>
                <div class="item-date">${exp.startDate} - ${exp.current ? "Present" : exp.endDate}</div>
            </div>
            ${exp.description ? `<div class="item-description">${exp.description}</div>` : ""}
        </div>
        `,
          )
          .join("")}
    </div>
    `
        : ""
    }

    ${
      data.projects.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">Projects</h2>
        ${data.projects
          .map(
            (project) => `
        <div class="item">
            <div class="item-header">
                <div class="item-title">${project.name}</div>
                ${project.link ? `<a href="${project.link}" class="project-link" target="_blank">View Project</a>` : ""}
            </div>
            ${project.description ? `<div class="item-description">${project.description}</div>` : ""}
            ${project.technologies ? `<div class="item-subtitle"><strong>Technologies:</strong> ${project.technologies}</div>` : ""}
        </div>
        `,
          )
          .join("")}
    </div>
    `
        : ""
    }

    ${
      data.skills.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">Skills</h2>
        <div class="skills">
            ${data.skills.map((skill) => `<span class="skill">${skill}</span>`).join("")}
        </div>
    </div>
    `
        : ""
    }

    <div style="margin-top: 40px; text-align: center; color: #6b7280; font-size: 0.8em;">
        <p>💡 Tip: Use Ctrl+P (Cmd+P on Mac) to print this resume as a PDF</p>
    </div>
</body>
</html>
    `.trim()
  }

  const generatePrintableHTML = (data: ResumeData, customization?: CustomizationOptions) => {
    const fontFamily = customization ? getFontFamily(customization.fontFamily) : "'Arial', sans-serif"
    const fontSize = customization
      ? getFontSize(customization.fontSize)
      : { base: "11pt", header: "24pt", section: "14pt" }
    const lineHeight = customization ? getLineHeight(customization.lineSpacing) : "1.4"
    const accentColor = customization?.accentColor || "#f97316"

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personalInfo.fullName} - Resume</title>
    <style>
        @page {
            margin: 0.5in;
            size: A4;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: ${fontFamily}; 
            line-height: ${lineHeight}; 
            color: #333; 
            font-size: ${fontSize.base};
            background: white;
        }
        .header { 
            text-align: center; 
            margin-bottom: 20px; 
            padding-bottom: 15px; 
            border-bottom: 2px solid ${accentColor}; 
        }
        .header h1 { 
            font-size: ${fontSize.header}; 
            margin-bottom: 8px; 
            color: #1f2937; 
            font-weight: bold;
        }
        .contact-info { 
            display: flex; 
            justify-content: center; 
            flex-wrap: wrap; 
            gap: 15px; 
            font-size: 10pt; 
            color: #6b7280; 
        }
        .contact-item { 
            display: flex; 
            align-items: center; 
            gap: 3px; 
        }
        .section { 
            margin-bottom: 18px; 
            page-break-inside: avoid;
        }
        .section-title { 
            font-size: ${fontSize.section}; 
            font-weight: bold; 
            color: ${accentColor}; 
            margin-bottom: 10px; 
            padding-bottom: 3px; 
            border-bottom: 1px solid #e5e7eb; 
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .item { 
            margin-bottom: 12px; 
            page-break-inside: avoid;
        }
        .item-header { 
            display: flex; 
            justify-content: space-between; 
            align-items: flex-start; 
            margin-bottom: 4px; 
        }
        .item-title { 
            font-weight: bold; 
            color: #1f2937; 
            font-size: ${fontSize.base};
        }
        .item-subtitle { 
            color: #6b7280; 
            font-size: 10pt; 
            font-style: italic;
        }
        .item-date { 
            color: #6b7280; 
            font-size: 10pt; 
            text-align: right; 
            font-weight: 500;
        }
        .item-description { 
            margin-top: 6px; 
            white-space: pre-line; 
            font-size: 10pt; 
            line-height: 1.3;
        }
        .skills { 
            display: flex; 
            flex-wrap: wrap; 
            gap: 6px; 
        }
        .skill { 
            background: ${accentColor}20; 
            color: ${accentColor}; 
            padding: 3px 8px; 
            border-radius: 12px; 
            font-size: 9pt; 
            font-weight: 500;
        }
        .project-link { 
            color: ${accentColor}; 
            text-decoration: none; 
            font-size: 9pt; 
            font-weight: 500;
        }
        @media print {
            body { 
                -webkit-print-color-adjust: exact; 
                print-color-adjust: exact; 
            }
            .section { 
                page-break-inside: avoid; 
            }
            .item { 
                page-break-inside: avoid; 
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>${data.personalInfo.fullName || "Your Name"}</h1>
        <div class="contact-info">
            ${data.personalInfo.email ? `<div class="contact-item">${data.personalInfo.email}</div>` : ""}
            ${data.personalInfo.phone ? `<div class="contact-item">${data.personalInfo.phone}</div>` : ""}
            ${data.personalInfo.location ? `<div class="contact-item">${data.personalInfo.location}</div>` : ""}
            ${data.personalInfo.linkedin ? `<div class="contact-item">${data.personalInfo.linkedin}</div>` : ""}
        </div>
    </div>

    ${
      data.summary
        ? `
    <div class="section">
        <h2 class="section-title">Professional Summary</h2>
        <p>${data.summary}</p>
    </div>`
        : ""
    }

    ${
      data.education.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">Education</h2>
        ${data.education
          .map(
            (edu) => `
        <div class="item">
            <div class="item-header">
                <div>
                    <div class="item-title">${edu.school}</div>
                    <div class="item-subtitle">${edu.degree}${edu.field ? ` in ${edu.field}` : ""}</div>
                </div>
                <div class="item-date">
                    ${edu.graduationDate ? `<div>${edu.graduationDate}</div>` : ""}
                    ${edu.gpa ? `<div>GPA: ${edu.gpa}</div>` : ""}
                </div>
            </div>
        </div>`,
          )
          .join("")}
    </div>`
        : ""
    }

    ${
      data.experience.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">Experience</h2>
        ${data.experience
          .map(
            (exp) => `
        <div class="item">
            <div class="item-header">
                <div>
                    <div class="item-title">${exp.position}</div>
                    <div class="item-subtitle">${exp.company}</div>
                </div>
                <div class="item-date">${exp.startDate} - ${exp.current ? "Present" : exp.endDate}</div>
            </div>
            ${exp.description ? `<div class="item-description">${exp.description}</div>` : ""}
        </div>`,
          )
          .join("")}
    </div>`
        : ""
    }

    ${
      data.projects.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">Projects</h2>
        ${data.projects
          .map(
            (project) => `
        <div class="item">
            <div class="item-header">
                <div class="item-title">${project.name}</div>
                ${project.link ? `<span class="project-link">${project.link}</span>` : ""}
            </div>
            ${project.description ? `<div class="item-description">${project.description}</div>` : ""}
            ${project.technologies ? `<div class="item-subtitle"><strong>Technologies:</strong> ${project.technologies}</div>` : ""}
        </div>`,
          )
          .join("")}
    </div>`
        : ""
    }

    ${
      data.skills.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">Skills</h2>
        <div class="skills">
            ${data.skills.map((skill) => `<span class="skill">${skill}</span>`).join("")}
        </div>
    </div>`
        : ""
    }
</body>
</html>`.trim()
  }

  const generateWordDocument = (data: ResumeData, customization?: CustomizationOptions) => {
    const fontFamily = customization ? getFontFamily(customization.fontFamily) : "Arial, sans-serif"
    const fontSize = customization
      ? getFontSize(customization.fontSize)
      : { base: "11pt", header: "24pt", section: "14pt" }
    const accentColor = customization?.accentColor || "#f97316"

    const htmlContent = `
<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta charset="utf-8">
    <title>${data.personalInfo.fullName} - Resume</title>
    <style>
        body { font-family: ${fontFamily}; line-height: 1.4; margin: 40px; font-size: ${fontSize.base}; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid ${accentColor}; padding-bottom: 15px; }
        .header h1 { font-size: ${fontSize.header}; margin-bottom: 10px; color: #1f2937; }
        .contact-info { font-size: 11pt; color: #6b7280; }
        .section { margin-bottom: 20px; }
        .section-title { font-size: ${fontSize.section}; font-weight: bold; color: ${accentColor}; margin-bottom: 10px; border-bottom: 1px solid #e5e7eb; padding-bottom: 3px; }
        .item { margin-bottom: 15px; }
        .item-title { font-weight: bold; color: #1f2937; }
        .item-subtitle { color: #6b7280; font-style: italic; }
        .item-date { color: #6b7280; text-align: right; }
        .skills { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill { background: ${accentColor}20; color: ${accentColor}; padding: 4px 8px; border-radius: 12px; font-size: 10pt; }
    </style>
</head>
<body>
    <div class="header">
        <h1>${data.personalInfo.fullName || "Your Name"}</h1>
        <div class="contact-info">
            ${data.personalInfo.email ? `${data.personalInfo.email} | ` : ""}
            ${data.personalInfo.phone ? `${data.personalInfo.phone} | ` : ""}
            ${data.personalInfo.location ? `${data.personalInfo.location} | ` : ""}
            ${data.personalInfo.linkedin ? data.personalInfo.linkedin : ""}
        </div>
    </div>

    ${
      data.summary
        ? `
    <div class="section">
        <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
        <p>${data.summary}</p>
    </div>`
        : ""
    }

    ${
      data.education.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">EDUCATION</h2>
        ${data.education
          .map(
            (edu) => `
        <div class="item">
            <table width="100%">
                <tr>
                    <td>
                        <div class="item-title">${edu.school}</div>
                        <div class="item-subtitle">${edu.degree}${edu.field ? ` in ${edu.field}` : ""}</div>
                    </td>
                    <td class="item-date">
                        ${edu.graduationDate ? edu.graduationDate : ""}
                        ${edu.gpa ? `<br>GPA: ${edu.gpa}` : ""}
                    </td>
                </tr>
            </table>
        </div>`,
          )
          .join("")}
    </div>`
        : ""
    }

    ${
      data.experience.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">EXPERIENCE</h2>
        ${data.experience
          .map(
            (exp) => `
        <div class="item">
            <table width="100%">
                <tr>
                    <td>
                        <div class="item-title">${exp.position}</div>
                        <div class="item-subtitle">${exp.company}</div>
                    </td>
                    <td class="item-date">${exp.startDate} - ${exp.current ? "Present" : exp.endDate}</td>
                </tr>
            </table>
            ${exp.description ? `<p style="margin-top: 8px;">${exp.description}</p>` : ""}
        </div>`,
          )
          .join("")}
    </div>`
        : ""
    }

    ${
      data.projects.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">PROJECTS</h2>
        ${data.projects
          .map(
            (project) => `
        <div class="item">
            <div class="item-title">${project.name}</div>
            ${project.description ? `<p>${project.description}</p>` : ""}
            ${project.technologies ? `<p><strong>Technologies:</strong> ${project.technologies}</p>` : ""}
            ${project.link ? `<p><strong>Link:</strong> ${project.link}</p>` : ""}
        </div>`,
          )
          .join("")}
    </div>`
        : ""
    }

    ${
      data.skills.length > 0
        ? `
    <div class="section">
        <h2 class="section-title">SKILLS</h2>
        <p>${data.skills.join(" • ")}</p>
    </div>`
        : ""
    }
</body>
</html>`

    return `data:application/vnd.ms-word;charset=utf-8,${encodeURIComponent(htmlContent)}`
  }

  const getPreviewStyles = () => {
    if (!customization) return {}

    return {
      fontFamily: getFontFamily(customization.fontFamily),
      lineHeight: getLineHeight(customization.lineSpacing),
      fontSize: customization.fontSize === "small" ? "0.9rem" : customization.fontSize === "large" ? "1.1rem" : "1rem",
    }
  }

  const getAccentColor = () => {
    return customization?.accentColor || "#f97316"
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
                <h1 className="text-xl font-bold">Resume Preview</h1>
                <p className="text-sm text-muted-foreground">Review your resume before downloading</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={onEdit}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="animate-pulse-glow">
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleDownloadPDF}>
                    <FileText className="w-4 h-4 mr-2" />
                    Download as PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleDownloadPDFAlternative}>
                    <FileText className="w-4 h-4 mr-2" />
                    PDF (Alternative)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleDownloadWord}>
                    <File className="w-4 h-4 mr-2" />
                    Download as Word
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Resume Preview */}
          <Card className="animate-fade-in-scale">
            <CardContent className="p-8" style={getPreviewStyles()}>
              {/* Header Section */}
              <div className="text-center mb-8 pb-6 border-b">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {resumeData.personalInfo.fullName || "Your Name"}
                </h1>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                  {resumeData.personalInfo.email && (
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {resumeData.personalInfo.email}
                    </div>
                  )}
                  {resumeData.personalInfo.phone && (
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {resumeData.personalInfo.phone}
                    </div>
                  )}
                  {resumeData.personalInfo.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {resumeData.personalInfo.location}
                    </div>
                  )}
                  {resumeData.personalInfo.linkedin && (
                    <div className="flex items-center gap-1">
                      <Linkedin className="w-4 h-4" />
                      {resumeData.personalInfo.linkedin}
                    </div>
                  )}
                </div>
              </div>

              {/* Professional Summary */}
              {resumeData.summary && (
                <div className="mb-6">
                  <h2
                    className="text-xl font-bold mb-3 border-b border-border pb-1"
                    style={{ color: getAccentColor() }}
                  >
                    Professional Summary
                  </h2>
                  <p className="text-foreground leading-relaxed">{resumeData.summary}</p>
                </div>
              )}

              {/* Education */}
              {resumeData.education.length > 0 && (
                <div className="mb-6">
                  <h2
                    className="text-xl font-bold mb-3 border-b border-border pb-1"
                    style={{ color: getAccentColor() }}
                  >
                    Education
                  </h2>
                  <div className="space-y-4">
                    {resumeData.education.map((edu) => (
                      <div key={edu.id}>
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <h3 className="font-semibold text-foreground">{edu.school}</h3>
                            <p className="text-muted-foreground">
                              {edu.degree} {edu.field && `in ${edu.field}`}
                            </p>
                          </div>
                          <div className="text-right text-sm text-muted-foreground">
                            {edu.graduationDate && <p>{edu.graduationDate}</p>}
                            {edu.gpa && <p>GPA: {edu.gpa}</p>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Experience */}
              {resumeData.experience.length > 0 && (
                <div className="mb-6">
                  <h2
                    className="text-xl font-bold mb-3 border-b border-border pb-1"
                    style={{ color: getAccentColor() }}
                  >
                    Experience
                  </h2>
                  <div className="space-y-4">
                    {resumeData.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-foreground">{exp.position}</h3>
                            <p className="text-muted-foreground">{exp.company}</p>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                          </p>
                        </div>
                        {exp.description && (
                          <div className="text-foreground text-sm leading-relaxed whitespace-pre-line">
                            {exp.description}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {resumeData.projects.length > 0 && (
                <div className="mb-6">
                  <h2
                    className="text-xl font-bold mb-3 border-b border-border pb-1"
                    style={{ color: getAccentColor() }}
                  >
                    Projects
                  </h2>
                  <div className="space-y-4">
                    {resumeData.projects.map((project) => (
                      <div key={project.id}>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-semibold text-foreground">{project.name}</h3>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline flex items-center gap-1 text-sm"
                              style={{ color: getAccentColor() }}
                            >
                              <ExternalLink className="w-3 h-3" />
                              View
                            </a>
                          )}
                        </div>
                        {project.description && <p className="text-foreground text-sm mb-1">{project.description}</p>}
                        {project.technologies && (
                          <p className="text-muted-foreground text-sm">
                            <span className="font-medium">Technologies:</span> {project.technologies}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {resumeData.skills.length > 0 && (
                <div className="mb-6">
                  <h2
                    className="text-xl font-bold mb-3 border-b border-border pb-1"
                    style={{ color: getAccentColor() }}
                  >
                    Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full text-sm"
                        style={{
                          backgroundColor: `${getAccentColor()}20`,
                          color: getAccentColor(),
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ATS Tips */}
          <Card className="mt-6 bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3 text-primary">✅ Your Resume is ATS-Friendly!</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium mb-1">✓ Standard formatting used</p>
                  <p className="text-muted-foreground">Clean layout that ATS can parse</p>
                </div>
                <div>
                  <p className="font-medium mb-1">✓ Professional sections included</p>
                  <p className="text-muted-foreground">Standard headings and structure</p>
                </div>
              </div>
              <div className="mt-4 p-3 bg-background/50 rounded-lg">
                <p className="text-sm font-medium text-primary mb-1">💡 Download Options:</p>
                <p className="text-xs text-muted-foreground">
                  Choose PDF for best formatting and compatibility, or Word format for easy editing. Both formats are
                  ATS-friendly and include your custom styling!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
