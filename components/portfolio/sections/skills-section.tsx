'use client'

import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
}

const skillCategories = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS", "Framer Motion"]
  },
  {
    name: "Backend",
    skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis", "GraphQL"]
  },
  {
    name: "DevOps & Tools",
    skills: ["Docker", "AWS", "Vercel", "Git", "CI/CD", "Linux"]
  },
  {
    name: "Design",
    skills: ["Figma", "UI/UX", "Responsive Design", "Accessibility", "Design Systems"]
  }
]

export function SkillsSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-foreground mb-2">Skills</h2>
        <p className="text-muted-foreground">Technologies I work with</p>
      </motion.div>

      {/* Skills Grid */}
      <div className="space-y-6">
        {skillCategories.map((category, index) => (
          <motion.div key={index} variants={itemVariants} className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skillIndex}
                  variants={itemVariants}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-secondary border border-border hover:border-accent hover:bg-accent/10 transition-all duration-200 cursor-default"
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Proficiency Note */}
      <motion.div 
        variants={itemVariants}
        className="p-4 rounded-xl bg-accent/5 border border-accent/20"
      >
        <p className="text-sm text-muted-foreground">
          I am always learning and expanding my skillset. Currently exploring Web3 technologies, 
          AI/ML integration, and advanced system design patterns.
        </p>
      </motion.div>
    </motion.div>
  )
}
