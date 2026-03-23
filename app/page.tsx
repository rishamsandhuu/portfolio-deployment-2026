'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Navbar } from '@/components/portfolio/navbar'
import { FolderIcon } from '@/components/portfolio/folder-icon'
import { DesktopWindow } from '@/components/portfolio/desktop-window'
import { AboutSection } from '@/components/portfolio/sections/about-section'
import { ResumeSection } from '@/components/portfolio/sections/resume-section'
import { ProjectsSection } from '@/components/portfolio/sections/projects-section'
import { SkillsSection } from '@/components/portfolio/sections/skills-section'
import { ContactSection } from '@/components/portfolio/sections/contact-section'
import { CapstoneSection } from '@/components/portfolio/sections/capstone-section'

type FolderType = 'about' | 'resume' | 'projects' | 'skills' | 'contact' | 'capstone' | null

const folders: { id: FolderType; label: string }[] = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'capstone', label: 'Capstone' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact Me' },
]

const folderTitles: Record<Exclude<FolderType, null>, string> = {
  about: 'About Me',
  resume: 'Resume',
  projects: 'Projects',
  skills: 'Skills',
  contact: 'Contact Me',
  capstone: 'Capstone Project',
}

// Desktop scattered positions around center image
const desktopPositions = [
  { top: '8%', left: '8%' },      // About Me - top left
  { top: '12%', right: '10%' },   // Projects - top right
  { top: '45%', left: '3%' },     // Capstone - middle left
  { top: '50%', right: '5%' },    // Skills - middle right
  { bottom: '15%', left: '12%' }, // Resume - bottom left
  { bottom: '10%', right: '15%' },// Contact Me - bottom right
]

export default function Home() {
  const [activeFolder, setActiveFolder] = useState<FolderType>(null)

  const handleNavigate = useCallback((section: string) => {
    setActiveFolder(section as FolderType)
  }, [])

  const handleCloseWindow = useCallback(() => {
    setActiveFolder(null)
  }, [])

  const renderSectionContent = () => {
    switch (activeFolder) {
      case 'about':
        return <AboutSection />
      case 'resume':
        return <ResumeSection />
      case 'projects':
        return <ProjectsSection />
      case 'skills':
        return <SkillsSection />
      case 'contact':
        return <ContactSection />
      case 'capstone':
        return <CapstoneSection />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-desktop overflow-hidden">
      <Navbar onNavigate={handleNavigate} />
      
      {/* Main Desktop Area */}
      <main className="pt-16 h-screen relative">
        {/* Desktop Layout - Scattered folders around center image */}
        <div className="hidden lg:block h-full w-full relative">
          {/* Center Illustration */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="relative w-[320px] h-[320px] xl:w-[400px] xl:h-[400px]">
              <Image
                src="/images/pixel-me.png"
                alt="Developer workspace illustration"
                fill
                className="object-contain rounded-2xl shadow-2xl"
                priority
              />
            </div>
          </motion.div>

          {/* Scattered Folder Icons */}
          {folders.map((folder, index) => (
            <motion.div
              key={folder.id}
              className="absolute z-20"
              style={desktopPositions[index]}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
            >
              <FolderIcon
                label={folder.label}
                onClick={() => setActiveFolder(folder.id)}
              />
            </motion.div>
          ))}
        </div>

        {/* Mobile Layout - Image on top, folders stacked below */}
        <div className="lg:hidden h-full flex flex-col items-center px-6 py-8">
          {/* Center Illustration */}
          <motion.div
            className="relative w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Image
              src="/images/pixel-me.png"
              alt="Developer workspace illustration"
              fill
              className="object-contain rounded-2xl shadow-xl"
              priority
            />
          </motion.div>

          {/* Folder Icons Grid for Mobile */}
          <motion.div
            className="grid grid-cols-3 gap-4 w-full max-w-xs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {folders.map((folder, index) => (
              <motion.div
                key={folder.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.08 }}
                className="flex justify-center"
              >
                <FolderIcon
                  label={folder.label}
                  onClick={() => setActiveFolder(folder.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Desktop Window Modal */}
      <DesktopWindow
        isOpen={activeFolder !== null}
        onClose={handleCloseWindow}
        title={activeFolder ? folderTitles[activeFolder] : ''}
      >
        {renderSectionContent()}
      </DesktopWindow>
    </div>
  )
}
