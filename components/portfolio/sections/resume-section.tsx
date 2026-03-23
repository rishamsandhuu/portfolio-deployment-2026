'use client'

import { motion } from 'framer-motion'
import { Download, FileText, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export function ResumeSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">Resume</h2>
        <p className="text-muted-foreground">My professional background</p>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row gap-4"
      >
      <Button asChild size="lg" className="gap-2">
        <a href="/resume.pdf" download>
          <Download className="w-4 h-4" />
          Download Resume (PDF)
        </a>
      </Button>

      <Button asChild variant="outline" size="lg" className="gap-2">
        <a href="/cover-letter.pdf" target="_blank">
          <FileText className="w-4 h-4" />
          View Cover Letter
        </a>
      </Button>
          </motion.div>

      <motion.div variants={itemVariants} className="space-y-6">
        <h3 className="text-xl font-semibold text-foreground">Experience</h3>

        <div className="space-y-4">
          <TimelineItem
            title="Web Developer / Customer Support"
            company="Prodigy Parts Corp., Etobicoke, ON"
            period="May 2025 - Present"
            description="Developed and maintained product and content updates for the company website. Assisted with debugging front-end issues and optimizing UI for better customer experience. Provided customer service via phone, email, and in-person, resolving issues. Identified recurring customer pain points and proposed system-level improvements."
          />
          <TimelineItem
            title="Open Lab Monitor"
            company="George Brown Polytechnic"
            period="May 2025 - August 2025"
            description="Provided technical assistance to students in programming labs, troubleshooting code and development environment issues. Supported students with debugging, version control, and software setup. Ensured lab systems functioned properly and reported technical inconsistencies."
          />
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="space-y-6">
        <h3 className="text-xl font-semibold text-foreground">Volunteering</h3>

        <div className="space-y-4">
           <TimelineItem
            title="Social Media Designer"
            company="Empire Cleaning Services, Toronto, ON"
            period="July 2025 - Dec 2025"
            description="Designed and developed a dynamic website to enhance Empire Cleaning Services's online presence. Created visually appealing Instagram content, logos, and business cards to establish a cohesive brand identity. Developed digital branding materials that increased engagement and client acquisition."
          />
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="space-y-6">
        <h3 className="text-xl font-semibold text-foreground">Education</h3>

        <div className="p-4 rounded-xl bg-secondary/50 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-medium text-foreground">
                Computer Programming and Analysis, Advanced Diploma
              </h4>
              <p className="text-muted-foreground">George Brown College</p>
              <p className="text-sm text-muted-foreground mt-1">2024 - 2026</p>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function TimelineItem({
  title,
  company,
  period,
  description
}: {
  title: string
  company: string
  period: string
  description: string
}) {
  return (
    <div className="relative pl-6 border-l-2 border-border hover:border-accent transition-colors">
      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-background border-2 border-accent" />
      <div className="space-y-2">
        <div>
          <h4 className="font-medium text-foreground">{title}</h4>
          <p className="text-accent">{company}</p>
          <p className="text-sm text-muted-foreground">{period}</p>
        </div>
        <p className="text-foreground/80 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}