'use client'

import { motion } from 'framer-motion'
import { FolderOpen, Heart, Trophy, ExternalLink } from 'lucide-react'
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

const workSamples = [
  {
    title: "Enterprise Dashboard Redesign",
    client: "Fortune 500 Company",
    description: "Redesigned analytics dashboard improving user engagement by 40%",
    role: "Lead Frontend Developer"
  },
  {
    title: "E-Learning Platform",
    client: "EdTech Startup",
    description: "Built scalable video streaming platform serving 100K+ students",
    role: "Full-Stack Developer"
  },
  {
    title: "Healthcare App",
    client: "Medical Institution",
    description: "Developed HIPAA-compliant patient management system",
    role: "Backend Developer"
  }
]

const volunteerWork = [
  {
    organization: "Code for Good",
    role: "Volunteer Developer",
    description: "Building websites for non-profit organizations",
    period: "2022 - Present"
  },
  {
    organization: "Local Tech Community",
    role: "Workshop Instructor",
    description: "Teaching web development to beginners",
    period: "2021 - Present"
  }
]

const awards = [
  {
    title: "Developer of the Year",
    organization: "Tech Company Inc.",
    year: "2023"
  },
  {
    title: "Innovation Award",
    organization: "Industry Conference",
    year: "2022"
  },
  {
    title: "Top Contributor",
    organization: "Open Source Foundation",
    year: "2021"
  }
]

export function ProfessionalSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">Professional</h2>
        <p className="text-muted-foreground">Work samples and achievements</p>
      </motion.div>

      {/* Work Samples */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-2 text-accent">
          <FolderOpen className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Work Samples</h3>
        </div>
        
        <div className="space-y-4">
          {workSamples.map((sample, index) => (
            <motion.div
              key={index}
              className="p-5 rounded-xl bg-secondary/30 border border-border hover:border-accent/30 transition-colors group"
              whileHover={{ x: 4 }}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                    {sample.title}
                  </h4>
                  <p className="text-sm text-accent">{sample.client}</p>
                  <p className="text-sm text-muted-foreground">{sample.description}</p>
                  <p className="text-xs text-muted-foreground">{sample.role}</p>
                </div>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Volunteer Work */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-2 text-accent">
          <Heart className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Volunteer Work</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {volunteerWork.map((vol, index) => (
            <div 
              key={index}
              className="p-4 rounded-lg bg-accent/5 border border-accent/20"
            >
              <h4 className="font-medium text-foreground">{vol.organization}</h4>
              <p className="text-sm text-accent">{vol.role}</p>
              <p className="text-sm text-muted-foreground mt-2">{vol.description}</p>
              <p className="text-xs text-muted-foreground mt-2">{vol.period}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Awards */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-2 text-accent">
          <Trophy className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Awards & Recognition</h3>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {awards.map((award, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-border"
            >
              <Trophy className="w-5 h-5 text-accent" />
              <div>
                <p className="font-medium text-foreground text-sm">{award.title}</p>
                <p className="text-xs text-muted-foreground">{award.organization} • {award.year}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
