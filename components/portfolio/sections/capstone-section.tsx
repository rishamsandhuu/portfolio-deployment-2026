'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {  } from 'lucide-react'
import {
  Target,
  Briefcase,
  ClipboardList,
  FileSpreadsheet,
  Layers3,
  Image as ImageIcon,
  Clock3,
  Code2,
  FileText,
  Github
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
}

export function CapstoneSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">Pebble</h2>
        <p className="text-muted-foreground">ElderlyCare App</p>
      </motion.div>

      <SectionCard
        icon={<Target className="w-5 h-5" />}
        title="Project Summary"
      >
        <p className="text-foreground/90 leading-relaxed">
          Pebble is a secure elderly care management application built to help seniors,
          family members, and caregivers manage medications, appointments, tasks,
          expenses, dashboards, and emergency communication in one integrated platform.
          The goal is to reduce fragmented caregiving workflows and improve coordination,
          communication, and reliability across care groups.
        </p>
      </SectionCard>

      <SectionCard
        icon={<Briefcase className="w-5 h-5" />}
        title="Project Vision"
      >
        <p className="text-foreground/90 leading-relaxed italic">
          To simplify and centralize elderly care through an accessible, role-based,
          and secure digital platform that supports caregivers and families in managing
          health, schedules, finances, and emergencies more effectively.
        </p>
      </SectionCard>

      <SectionCard
        icon={<ClipboardList className="w-5 h-5" />}
        title="Project / Business Requirements"
      >
        <ul className="space-y-2 text-foreground/90 list-disc pl-5">
          <li>User registration, authentication, and role-based access for Elder, Family Member, and Caregiver</li>
          <li>Care group creation, invitations, and shared responsibility management</li>
          <li>Appointment and task scheduling with reminders and calendar visibility</li>
          <li>Medication tracking, dose reminders, and health vitals logging</li>
          <li>Expense tracking, payment splitting, and financial reporting</li>
          <li>SOS emergency alerts with location sharing and notification delivery</li>
          <li>Accessibility utilities such as OCR, GPS support, voice/text assistance, and readable UI</li>
        </ul>
      </SectionCard>

      <SectionCard
        icon={<FileSpreadsheet className="w-5 h-5" />}
        title="Project Plan"
      >
        <div className="space-y-3 text-foreground/90">
          <p>
            The project followed a phased plan covering requirements gathering,
            UI/UX design and wireframing, backend feature completion, frontend
            development, integration/testing, documentation, and final presentation.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-secondary/30 p-3">
              <p className="font-medium">Start Date</p>
              <p className="text-sm text-muted-foreground">September 2, 2025</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/30 p-3">
              <p className="font-medium">Planned End Date</p>
              <p className="text-sm text-muted-foreground">April 2, 2026</p>
            </div>
          </div>
          <ul className="space-y-2 list-disc pl-5">
            <li>Requirements Gathering & Analysis</li>
            <li>UI/UX Design and Wireframing</li>
            <li>Backend Feature Completion</li>
            <li>Frontend Development</li>
            <li>Final Integration, Testing & Stabilization</li>
            <li>Documentation & Final Report</li>
            <li>Presentation & Demonstration</li>
          </ul>
        </div>
      </SectionCard>

      <SectionCard
        icon={<Layers3 className="w-5 h-5" />}
        title="Requirements Analysis and Design"
      >
        <div className="space-y-3 text-foreground/90">
          <p>
            The requirements analysis defined both functional and non-functional
            requirements for the ElderlyCare App, including secure authentication,
            care group management, scheduling, reminders, medication tracking,
            SOS response, financial reporting, accessibility, privacy, and RBAC.
          </p>
          <p>
            The design phase included use cases, activity diagrams, sequence diagrams,
            UML/class modeling, and a normalized data model covering users, roles,
            medications, schedules, reminders, SOS alerts, expenses, reports, and
            vital readings.
          </p>
        </div>
      </SectionCard>

      <SectionCard
        icon={<ImageIcon className="w-5 h-5" />}
        title="Wireframes / Mockups"
      >
        <div className="space-y-4 text-foreground/90">
          <p>
            The team created UI wireframes and mockups to demonstrate navigation,
            role-based dashboards, medication management, tasks/calendar flows,
            financial tracking, and emergency features before implementation.
          </p>

          <Button asChild variant="outline" size="lg" className="gap-2 w-fit">
            <a
              href="/F25_T43_ElderWireframes.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText className="w-4 h-4" />
              View Wireframes
            </a>
          </Button>
        </div>
      </SectionCard>

      <SectionCard
        icon={<Clock3 className="w-5 h-5" />}
        title="Status Reports"
      >
        <div className="space-y-3 text-foreground/90">
          <p>
            Status reports tracked progress across planning, architecture, UI design,
            backend APIs, dashboard integration, database enhancements, and testing.
            Early reports noted that project health was green and that core planning,
            revised milestones, and responsibility assignments were completed as scheduled.
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li>Scope and feature list finalized for the final sprint</li>
            <li>Revised project plan and milestones completed</li>
            <li>UI wireframes and design concepts reviewed</li>
            <li>Medication workflows, dashboards, integration, and stabilization tracked as next-period goals</li>
          </ul>
        </div>
      </SectionCard>

      <SectionCard
        icon={<Code2 className="w-5 h-5" />}
        title="System Implementation"
      >
        <div className="space-y-3 text-foreground/90">
          <p>
            The system was implemented as a cross-platform application using React Native
            with TypeScript for the frontend, Node.js with Express for backend APIs,
            MongoDB Atlas for storage, JWT and bcrypt for authentication, Firebase Cloud
            Messaging for notifications, Google Maps API for SOS/location features,
            and Tesseract OCR for extracting information from prescriptions and reports.
          </p>
          <p>
            The implementation focused on role-based workflows, medication management,
            dashboards, scheduling, financial features, and emergency communication,
            with testing and stabilization planned as part of the final delivery phase.
          </p>
          {/* <Button asChild variant="outline" size="lg" className="gap-2">
            <a href="https://github.com/whatnirja/T43-pebble" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </Button> */}
        </div>
      </SectionCard>
    </motion.div>
  )
}

function SectionCard({
  icon,
  title,
  children
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="space-y-3 rounded-2xl border border-border bg-secondary/20 p-5"
    >
      <div className="flex items-center gap-2 text-accent">
        {icon}
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      </div>
      {children}
    </motion.div>
  )
}