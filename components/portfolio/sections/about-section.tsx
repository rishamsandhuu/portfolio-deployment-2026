'use client'

import { motion } from 'framer-motion'
import { MapPin, Coffee, Code2 } from 'lucide-react'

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

export function AboutSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">About Me</h2>
        <p className="text-muted-foreground">Get to know me better</p>
      </motion.div>

      {/* Bio */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-2 text-accent">
          <Code2 className="w-5 h-5" />
          <span className="font-medium">Developer & Creator</span>
        </div>
        <p className="text-foreground/90 leading-relaxed text-balance">
          Hi there! I am Risham, a passionate full-stack developer with a love for creating beautiful, 
          functional, and user-centered digital experiences. With a background in computer science and 
          years of hands-on experience, I bring ideas to life through clean code and thoughtful design.
        </p>
        <p className="text-foreground/90 leading-relaxed text-balance">
          When I am not coding, you can find me exploring new technologies, contributing to open-source 
          projects, or sharing knowledge with the developer community.
        </p>
      </motion.div>

      {/* Quick Facts */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50">
          <MapPin className="w-5 h-5 text-accent" />
          <span className="text-foreground">Based in the Greater Toronto Area</span>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50">
          <Coffee className="w-5 h-5 text-accent" />
          <span className="text-foreground">Fueled by Diet Coke & Curiosity</span>
        </div>
      </motion.div>

      {/* Philosophy */}
      <motion.div 
        variants={itemVariants} 
        className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border"
      >
        <h3 className="text-lg font-semibold text-foreground mb-3">My Philosophy</h3>
        <blockquote className="text-foreground/80 italic leading-relaxed text-balance">
          &quot;Great software is about solving problems, creating experiences, 
          and building tools that make a difference in people&apos;s lives. I believe in continuous learning, 
          collaboration, and the power of technology to transform ideas into reality.&quot;
        </blockquote>
      </motion.div>
    </motion.div>
  )
}
