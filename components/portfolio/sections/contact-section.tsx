'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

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

export function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">Contact</h2>
        <p className="text-muted-foreground">Let&apos;s get in touch</p>
      </motion.div>

      {/* Social Links */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
        <SocialLink 
          href="mailto:rishamsandhu01@gmail.com" 
          icon={<Mail className="w-5 h-5" />}
          label="Email"
        />
        <SocialLink 
          href="https://www.linkedin.com/in/risham-k-a4829526a/" 
          icon={<Linkedin className="w-5 h-5" />}
          label="LinkedIn"
        />
        <SocialLink 
          href="https://github.com/rishamsandhuu" 
          icon={<Github className="w-5 h-5" />}
          label="GitHub"
        />
      </motion.div>

      {/* Additional Info
      <motion.div 
        variants={itemVariants}
        className="p-4 rounded-xl bg-secondary/30 border border-border"
      >
        <p className="text-sm text-muted-foreground text-center">
        </p>
      </motion.div> */}
    </motion.div>
  )
}

function SocialLink({ 
  href, 
  icon, 
  label 
}: { 
  href: string
  icon: React.ReactNode
  label: string
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border hover:border-accent hover:bg-accent/10 transition-all duration-200"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </motion.a>
  )
}
