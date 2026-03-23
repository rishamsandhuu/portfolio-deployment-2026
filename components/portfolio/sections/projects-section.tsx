'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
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

const projects = [
  {
  title: "youre-in-debt",
  description: "A tool that shows Ontario students how much more debt they'll graduate with under the 2026 OSAP changes. Includes a web app for side-by-side grant vs loan comparison and a Chrome extension that detects tuition pages and displays personalized debt impact in real time.",
  tech: [
    "React",
    "TypeScript",
    "Supabase",
    "Tailwind",
    "Chrome Extensions",
    "Gemini API",
    "Firebase"
  ],
  github: "https://github.com/whatnirja/youre-in-debt",
  live: "https://youreindebt.vercel.app/"
},
{
  title: "HuntQuest",
  description: "Developed an Android field-game app inspired by scavenger hunts, where players visit real-world points of interest, complete missions, get directions, rate experiences, and share locations. Designed as a standalone mobile app with local storage and Google Maps integration.",
  tech: ["Android", "Kotlin", "Java", "Google Maps SDK", "Google Places API", "Local Storage"],
  github: "https://github.com/rishamsandhuu/comp3074-project",
  live: ""
},
{
  title: "Ontario Storm Predictor",
  description: "Built a mobile iOS application that predicts storm risk across Ontario using real-time weather data and historical trend analysis. Developed a Storm Risk Index system that classifies severity levels and delivers proactive alerts, with notification timeline logging for tracking past weather events.",
  tech: [
    "Swift",
    "iOS",
    "CoreLocation",
    "Weather APIs",
    "Real-time Data Processing",
    "Data Analysis",
    "UserNotifications",
    "Local Storage"
  ],
  github: "https://github.com/whatnirja/G30-project",
  live: ""
},
{
  title: "Gomoku AI",
  description: "Built a Gomoku (Five-in-a-Row) game with both player-vs-player and AI modes using the minimax algorithm for decision-making. The AI evaluates board states to make optimal moves and provide a competitive gameplay experience.",
  tech: ["Java", "Minimax Algorithm", "Game Logic", "AI"],
  github: "https://github.com/rishamsandhuu/gomuko",
  live: ""
}
]

export function ProjectsSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">Projects</h2>
        <p className="text-muted-foreground">A collection of my work</p>
      </motion.div>

      {/* Projects Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({ 
  title, 
  description, 
  tech, 
  github, 
  live 
}: { 
  title: string
  description: string
  tech: string[]
  github: string
  live: string
}) {
  return (
    <motion.div
      className="group p-5 rounded-xl bg-secondary/30 border border-border hover:border-accent/50 transition-all duration-300"
      whileHover={{ y: -4 }}
    >
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {tech.map((t, i) => (
            <span 
              key={i}
              className="px-2 py-1 text-xs font-medium rounded-md bg-primary/10 text-primary"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-2 pt-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-1 text-muted-foreground hover:text-foreground"
            onClick={() => window.open(github, '_blank')}
          >
            <Github className="w-4 h-4" />
            Code
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-1 text-muted-foreground hover:text-foreground"
            onClick={() => window.open(live, '_blank')}
          >
            <ExternalLink className="w-4 h-4" />
            Live
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
