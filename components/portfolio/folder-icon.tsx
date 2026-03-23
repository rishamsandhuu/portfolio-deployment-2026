'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FolderIconProps {
  label: string
  onClick: () => void
  className?: string
  style?: React.CSSProperties
}

export function FolderIcon({ label, onClick, className, style }: FolderIconProps) {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        "group flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "hover:bg-secondary/50 transition-colors duration-200",
        className
      )}
      style={style}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 400, 
        damping: 25,
        opacity: { duration: 0.3 }
      }}
    >
      {/* Folder SVG */}
      <motion.div 
        className="relative w-16 h-14 sm:w-20 sm:h-16"
        whileHover={{ rotate: [-1, 1, -1, 0] }}
        transition={{ duration: 0.3 }}
      >
        {/* Folder back */}
        <svg
          viewBox="0 0 80 64"
          className="absolute inset-0 w-full h-full drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back of folder */}
          <path
            d="M4 16C4 12.6863 6.68629 10 10 10H28L34 4H70C73.3137 4 76 6.68629 76 10V54C76 57.3137 73.3137 60 70 60H10C6.68629 60 4 57.3137 4 54V16Z"
            className="fill-[oklch(0.55_0.12_85)] dark:fill-[oklch(0.45_0.10_85)]"
          />
          {/* Front of folder */}
          <path
            d="M4 20C4 16.6863 6.68629 14 10 14H70C73.3137 14 76 16.6863 76 20V54C76 57.3137 73.3137 60 70 60H10C6.68629 60 4 57.3137 4 54V20Z"
            className="fill-[oklch(0.65_0.15_85)] dark:fill-[oklch(0.55_0.12_85)]"
          />
          {/* Folder tab highlight */}
          <path
            d="M4 20C4 16.6863 6.68629 14 10 14H70C73.3137 14 76 16.6863 76 20V24H4V20Z"
            className="fill-[oklch(0.70_0.14_85)] dark:fill-[oklch(0.60_0.12_85)]"
          />
        </svg>
      </motion.div>
      
      {/* Label */}
      <span className="text-xs sm:text-sm font-medium text-foreground text-center leading-tight max-w-20 sm:max-w-24 break-words">
        {label}
      </span>
    </motion.button>
  )
}
