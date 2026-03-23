'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, FileText, ExternalLink } from 'lucide-react'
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

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    period: "2014 - 2018",
    gpa: "3.8 / 4.0",
    honors: "Magna Cum Laude"
  }
]

const certifications = [
  {
    name: "AWS Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023"
  },
  {
    name: "Professional Cloud Developer",
    issuer: "Google Cloud",
    date: "2022"
  },
  {
    name: "Meta Frontend Developer",
    issuer: "Meta",
    date: "2022"
  }
]

const awards = [
  {
    title: "Dean's List",
    description: "Awarded for academic excellence across all semesters",
    year: "2014-2018"
  },
  {
    title: "Best Capstone Project",
    description: "Recognized for innovative senior project in AI/ML",
    year: "2018"
  },
  {
    title: "Hackathon Winner",
    description: "1st place at University Tech Challenge",
    year: "2017"
  }
]

export function AcademicSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">Academic Work</h2>
        <p className="text-muted-foreground">Education and achievements</p>
      </motion.div>

      {/* Education */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-2 text-accent">
          <GraduationCap className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Education</h3>
        </div>
        
        {education.map((edu, index) => (
          <div key={index} className="p-5 rounded-xl bg-secondary/30 border border-border">
            <h4 className="text-lg font-medium text-foreground">{edu.degree}</h4>
            <p className="text-accent">{edu.institution}</p>
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
              <span>{edu.period}</span>
              <span>GPA: {edu.gpa}</span>
              <span className="text-accent">{edu.honors}</span>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Certifications */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-2 text-accent">
          <FileText className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Certifications</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="p-4 rounded-lg bg-secondary/30 border border-border hover:border-accent/30 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-foreground">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <p className="text-xs text-muted-foreground mt-1">{cert.date}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Awards */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-2 text-accent">
          <Award className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Awards & Recognition</h3>
        </div>
        
        <div className="space-y-3">
          {awards.map((award, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/30">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{award.title}</h4>
                <p className="text-sm text-muted-foreground">{award.description}</p>
                <p className="text-xs text-accent mt-1">{award.year}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Transcript Link */}
      <motion.div variants={itemVariants}>
        <Button variant="outline" className="gap-2">
          <FileText className="w-4 h-4" />
          Request Official Transcript
        </Button>
      </motion.div>
    </motion.div>
  )
}
