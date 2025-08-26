# Resume Builder with Animations

A modern, interactive resume builder designed specifically for students and new graduates. Create professional, ATS-friendly resumes with customizable templates, real-time preview, and comprehensive guidance.

## 📸 Screenshots

### Home Page
![Home Page](public/home.jpg)

### Templates
![Templates](public/temp.jpg)

### ATS GUIDE
![ATS GUIDE](public/Help.jpg)


## Features

### 🎨 Modern Design & Animations
- Smooth animations and transitions throughout the interface
- Vibrant orange color scheme with professional styling
- Responsive design that works on all devices
- Interactive hover effects and visual feedback

### 📝 Comprehensive Resume Builder
- Step-by-step guided process
- Personal information, summary, education, experience, skills, and projects sections
- Real-time preview as you build
- Form validation and helpful tips

### 📋 Professional Templates
- Multiple ATS-optimized templates
- Modern Professional, Classic, Creative Designer, and Minimal Clean styles
- Template filtering and preview functionality
- Industry-specific layouts

### 🤖 ATS-Friendly Guidance
- Comprehensive guide on Applicant Tracking Systems
- Best practices for keyword optimization
- Industry-specific keyword suggestions
- Common pitfalls to avoid
- Formatting guidelines for maximum compatibility

### 🎨 Customization Options
- **Font Selection**: Choose from professional font families (Inter, Georgia, Times New Roman, Arial)
- **Font Sizing**: Adjust text size for optimal readability
- **Color Schemes**: Professional color palettes (Classic Blue, Forest Green, Burgundy, Charcoal)
- **Line Spacing**: Control spacing for clean, readable layouts
- **Header Styles**: Multiple header design options

### 📥 Multiple Download Formats
- **PDF Download**: Direct PDF generation with professional formatting
- **Word Document**: .docx compatible format
- **HTML Format**: Clean HTML with embedded styles
- All formats maintain ATS-friendly structure and styling

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone or download the project
2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

### Building Your Resume

1. **Personal Information**: Start with basic contact details and personal information
2. **Professional Summary**: Write a compelling summary of your background and goals
3. **Education**: Add your educational background with relevant details
4. **Experience**: Include work experience, internships, and relevant positions
5. **Skills**: List technical and soft skills with proficiency levels
6. **Projects**: Showcase academic and personal projects
7. **Customize**: Personalize fonts, colors, and styling
8. **Download**: Export your resume in PDF, Word, or HTML format

### Template Selection

- Browse available templates in the Template Gallery
- Filter by style (Modern, Classic, Creative, Minimal)
- Preview templates before selection
- Switch templates at any time during the building process

### ATS Optimization

- Follow the built-in ATS guidance for maximum compatibility
- Use suggested keywords for your industry
- Maintain clean, scannable formatting
- Avoid graphics and complex layouts that confuse ATS systems

## Technical Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library
- **Icons**: Lucide React icons
- **Animations**: CSS transitions and transforms
- **File Generation**: Browser-based PDF and document generation

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout with fonts
│   └── globals.css           # Global styles and theme
├── components/
│   ├── resume-builder.tsx    # Main resume builder component
│   ├── template-gallery.tsx  # Template selection interface
│   ├── ats-guide.tsx         # ATS guidance component
│   ├── resume-preview.tsx    # Live resume preview
│   └── ui/                   # Reusable UI components
├── public/
│   └── *.png                 # Template preview images
└── README.md
\`\`\`

## Customization

### Adding New Templates

1. Create template preview images in `/public/`
2. Add template configuration to `template-gallery.tsx`
3. Update the template rendering logic in `resume-preview.tsx`

### Modifying Color Schemes

1. Update the color options in `resume-builder.tsx`
2. Add corresponding CSS classes in `resume-preview.tsx`
3. Ensure WCAG AA contrast compliance

### Adding New Fonts

1. Import fonts in `app/layout.tsx`
2. Update font options in the customization step
3. Add font classes to the preview component

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the ATS Guide within the application
2. Review this README
3. Create an issue in the project repository

---

Built with ❤️ for students and new graduates entering the job market.
