'use client'

import { motion } from 'framer-motion'
import AIChat from '../components/AIChat'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 blur-3xl" />

      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-7xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
        >
          RANVision AI
        </motion.h1>

        <p className="mt-6 text-xl text-gray-300 max-w-3xl">
          Enterprise Telecom RAG Assistant for O-RAN, 3GPP, RCA & KPI Optimization.
        </p>

        <div className="mt-12 w-full max-w-4xl mx-auto text-left">
          <AIChat />
        </div>
      </section>
    </main>
  )
}
