'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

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

const experiences = [
  {
    role: "Senior Full-Stack Developer",
    company: "Tech Company Inc.",
    location: "Remote",
    period: "Jan 2022 - Present",
    type: "Full-time",
    highlights: [
      "Led development of microservices architecture serving 1M+ users",
      "Mentored team of 5 junior developers",
      "Reduced deployment time by 60% through CI/CD improvements",
      "Architected real-time notification system using WebSockets"
    ]
  },
  {
    role: "Full-Stack Developer",
    company: "Digital Solutions Ltd.",
    location: "New York, NY",
    period: "Jun 2020 - Dec 2021",
    type: "Full-time",
    highlights: [
      "Built customer-facing dashboard used by 500+ enterprises",
      "Implemented automated testing, achieving 85% code coverage",
      "Collaborated with design team to improve UX flows",
      "Integrated third-party APIs for payment and analytics"
    ]
  },
  {
    role: "Junior Developer",
    company: "StartUp Hub",
    location: "San Francisco, CA",
    period: "Aug 2018 - May 2020",
    type: "Full-time",
    highlights: [
      "Developed MVP features for early-stage startups",
      "Learned agile methodologies and sprint planning",
      "Contributed to open-source projects",
      "Built responsive landing pages and web applications"
    ]
  }
]

export function ExperienceSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">Experience</h2>
        <p className="text-muted-foreground">My professional journey</p>
      </motion.div>

      {/* Experience Cards */}
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="p-6 rounded-xl bg-secondary/30 border border-border hover:border-accent/30 transition-colors"
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                  <p className="text-accent font-medium">{exp.company}</p>
                </div>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary w-fit">
                  {exp.type}
                </span>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {exp.period}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {exp.location}
                </div>
              </div>

              {/* Highlights */}
              <ul className="space-y-2">
                {exp.highlights.map((highlight, hIndex) => (
                  <li key={hIndex} className="flex items-start gap-2 text-sm text-foreground/80">
                    <Briefcase className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
