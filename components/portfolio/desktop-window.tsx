'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Square } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DesktopWindowProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  className?: string
}

export function DesktopWindow({ isOpen, onClose, title, children, className }: DesktopWindowProps) {
  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Window */}
          <motion.div
            className={cn(
              "fixed z-50 flex flex-col",
              "bg-card border border-border rounded-xl overflow-hidden shadow-2xl",
              "w-[95vw] max-w-4xl h-[85vh] max-h-[700px]",
              "top-1/2 left-1/2",
              className
            )}
            initial={{ 
              opacity: 0, 
              scale: 0.9,
              x: '-50%',
              y: '-45%'
            }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              x: '-50%',
              y: '-50%'
            }}
            exit={{ 
              opacity: 0, 
              scale: 0.9,
              x: '-50%',
              y: '-45%'
            }}
            transition={{ 
              type: "spring", 
              stiffness: 400, 
              damping: 30 
            }}
          >
            {/* Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-window-bar border-b border-border shrink-0">
              {/* Window Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="group w-3 h-3 rounded-full bg-[#FF5F57] hover:bg-[#FF5F57]/80 transition-colors flex items-center justify-center"
                  aria-label="Close window"
                >
                  <X className="w-2 h-2 text-[#990000] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <button
                  className="group w-3 h-3 rounded-full bg-[#FEBC2E] hover:bg-[#FEBC2E]/80 transition-colors flex items-center justify-center"
                  aria-label="Minimize window"
                  onClick={onClose}
                >
                  <Minus className="w-2 h-2 text-[#995700] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <button
                  className="group w-3 h-3 rounded-full bg-[#28C840] hover:bg-[#28C840]/80 transition-colors flex items-center justify-center"
                  aria-label="Maximize window"
                >
                  <Square className="w-1.5 h-1.5 text-[#006500] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>
              
              {/* Title */}
              <h2 className="text-sm font-medium text-window-bar-foreground absolute left-1/2 -translate-x-1/2">
                {title}
              </h2>
              
              {/* Spacer for centering */}
              <div className="w-14" />
            </div>
            
            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
