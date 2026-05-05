'use client'

import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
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
      className="space-y-8 max-w-3xl"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="space-y-1">
        <h2 className="text-2xl font-bold text-foreground">Rishamnoor Kaur</h2>
        <p className="text-sm text-muted-foreground">
          +1 (437) 808-0635 · rishamsandhu01@gmail.com · Brampton, ON · github.com/rishamsandhuu
        </p>
        <div className="pt-2">
          <Button asChild size="sm" className="gap-2">
            <a href="/resume.pdf" download>
              <Download className="w-3 h-3" />
              Download PDF
            </a>
          </Button>
        </div>
      </motion.div>

      {/* Skills */}
      <motion.div variants={itemVariants} className="space-y-3">
        <SectionHeader title="Technical Skills" />
        <div className="space-y-1 text-sm">
          <SkillRow label="Languages" value="JavaScript, SQL, Python, Java, C#, HTML/CSS" />
          <SkillRow label="Frameworks & Libraries" value="ASP.NET, Bootstrap, React, Node.js, Express" />
          <SkillRow label="Databases" value="SQL Server, PostgreSQL" />
          <SkillRow label="Tools" value="Git, VS Code, Docker, Visual Studio, IntelliJ, Eclipse, REST APIs" />
        </div>
      </motion.div>

      {/* Work Experience */}
      <motion.div variants={itemVariants} className="space-y-4">
        <SectionHeader title="Work Experience" />
        <TimelineItem
          title="Web Developer / Customer Support"
          company="Prodigy Parts Corp."
          location="Etobicoke, ON"
          period="May 2025 – Present"
          bullets={[
            "Proposed and led development of a special-order system within the internal order management platform, directly contributing to a 20% increase in sales.",
            "Debugged and maintained product and content pages, using Git and GitHub for version control in a live production environment.",
            "Translated recurring customer feedback into development improvements, bridging the gap between end users and the codebase.",
          ]}
        />
        <TimelineItem
          title="Peer Tutor"
          company="George Brown College"
          location="Toronto, ON"
          period="May 2025 – August 2025"
          bullets={[
            "Tutored students one-on-one in programming, debugging, and development workflows across multiple languages and frameworks.",
            "Helped peers resolve issues with version control, environment setup, and language-specific concepts.",
          ]}
        />
        <TimelineItem
          title="Evening Dispatcher"
          company="Automan Express Inc."
          location="Bolton, ON"
          period="March 2024 – April 2025"
          bullets={[
            "Dispatched drivers daily using TranzPlus, coordinating routes, managing loads, and tracking live shipments.",
            "Coordinated between drivers, customers, and management, developing a sharp instinct for how software needs to perform under real operational demands.",
          ]}
        />
      </motion.div>

      {/* Volunteer */}
      <motion.div variants={itemVariants} className="space-y-4">
        <SectionHeader title="Volunteer Experience" />
        <TimelineItem
          title="Freelance Designer & Web Developer"
          company="Various Clients"
          location="Remote"
          period="Sep 2023 – Nov 2025"
          bullets={[
            "Designed and developed websites for multiple small businesses, improving their online presence and brand identity.",
            "Produced branding assets including logos, social media content, and marketing materials tailored to each client's needs.",
          ]}
        />
      </motion.div>

      {/* Awards */}
      <motion.div variants={itemVariants} className="space-y-4">
        <SectionHeader title="Awards & Achievements" />
        <TimelineItem
          title="IEEEXtreme 18.0 Programming Competition"
          period="October 2024"
          bullets={[
            "Ranked #17 in Canada out of hundreds of competing teams in IEEE's global 24-hour competitive programming challenge.",
          ]}
        />
      </motion.div>

      {/* Education */}
      <motion.div variants={itemVariants} className="space-y-4">
        <SectionHeader title="Education" />
        <TimelineItem
          title="Computer Programming and Analysis, Advanced Diploma"
          company="George Brown College"
          location="Toronto, ON"
          period="2024 – 2026"
          bullets={[]}
        />
      </motion.div>
    </motion.div>
  )
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="space-y-1">
      <h3 className="text-base font-semibold uppercase tracking-wide text-foreground">{title}</h3>
      <div className="border-t border-border" />
    </div>
  )
}

function SkillRow({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-foreground/80">
      <span className="font-medium text-foreground">{label}: </span>
      {value}
    </p>
  )
}

function TimelineItem({
  title,
  company,
  location,
  period,
  bullets,
}: {
  title: string
  company?: string
  location?: string
  period: string
  bullets: string[]
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-start justify-between gap-4">
        <h4 className="font-medium text-foreground">{title}</h4>
        <span className="text-sm text-muted-foreground whitespace-nowrap shrink-0">{period}</span>
      </div>
      {(company || location) && (
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm text-accent">{company}</p>
          {location && <p className="text-sm text-muted-foreground whitespace-nowrap shrink-0">{location}</p>}
        </div>
      )}
      {bullets.length > 0 && (
        <ul className="mt-2 space-y-1 list-disc list-inside text-sm text-foreground/80 leading-relaxed">
          {bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      )}
    </div>
  )
}