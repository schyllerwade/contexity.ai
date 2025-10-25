'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Sparkles, Zap, Shield, ArrowRight, Menu, X } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Navigation Header */}
      <header className="border-b border-orange-200 bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                Contexity.ai
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition font-medium">
                Home
              </Link>
              <Link href="/compress" className="text-gray-700 hover:text-orange-600 transition font-medium">
                Compress
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-orange-600 transition font-medium">
                Pricing
              </Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-orange-600 transition font-medium">
                Dashboard
              </Link>
              <Link
                href="/compress"
                className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                Try Free
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <Link href="/" className="block text-gray-700 hover:text-orange-600 transition font-medium py-2">
                Home
              </Link>
              <Link href="/compress" className="block text-gray-700 hover:text-orange-600 transition font-medium py-2">
                Compress
              </Link>
              <Link href="/pricing" className="block text-gray-700 hover:text-orange-600 transition font-medium py-2">
                Pricing
              </Link>
              <Link href="/dashboard" className="block text-gray-700 hover:text-orange-600 transition font-medium py-2">
                Dashboard
              </Link>
              <Link
                href="/compress"
                className="block px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold text-center"
              >
                Try Free
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-orange-100 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600">AI-Powered Compression</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Never Lose Context in Your{' '}
            <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
              AI Conversations
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
            Compress lengthy AI conversations into concise summaries while preserving all critical context. 
            Continue conversations seamlessly across different AI platforms.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => router.push('/compress')}
              className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-orange-300 hover:scale-105 transition-all flex items-center space-x-2"
              style={{
                transform: 'perspective(1000px) rotateX(0deg)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0px)'
              }}
            >
              <span>Start Compressing Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <Link
              href="/pricing"
              className="px-8 py-4 bg-white text-gray-900 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-gray-200"
            >
              View Pricing
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {/* Feature 1 */}
          <div className="group">
            <div 
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              style={{
                transform: 'perspective(1000px) rotateX(0deg)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(-3deg) translateY(-8px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0px)'
              }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                Compress conversations up to 2M tokens in seconds. Our AI intelligently preserves all key information while dramatically reducing size.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="group">
            <div 
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              style={{
                transform: 'perspective(1000px) rotateX(0deg)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(-3deg) translateY(-8px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0px)'
              }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Context Preserved</h3>
              <p className="text-gray-600 leading-relaxed">
                Never lose important details. Our compression maintains decisions, facts, and continuity so you can pick up right where you left off.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="group">
            <div 
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              style={{
                transform: 'perspective(1000px) rotateX(0deg)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(-3deg) translateY(-8px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0px)'
              }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">All Platforms</h3>
              <p className="text-gray-600 leading-relaxed">
                Works with ChatGPT, Claude, Gemini, Perplexity, and more. Seamlessly transfer conversations between any AI platform.
              </p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Three simple steps to compress your AI conversations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Paste Conversation</h3>
              <p className="text-gray-600">
                Copy your full AI conversation from any platform and paste it into Contexity.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Select Platform</h3>
              <p className="text-gray-600">
                Choose where you'll continue the conversation - ChatGPT, Claude, or any other AI.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Copy & Continue</h3>
              <p className="text-gray-600">
                Get your compressed summary and paste it into your new AI chat to continue seamlessly.
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-32 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-12 md:p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Compressing?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Get 5 free compressions. No credit card required.
          </p>
          <button
            onClick={() => router.push('/compress')}
            className="px-10 py-5 bg-white text-orange-600 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-orange-200 hover:scale-105 transition-all"
          >
            Start Free Now
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-32">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Sparkles className="w-6 h-6 text-orange-600" />
              <span className="text-xl font-bold text-gray-900">Contexity.ai</span>
            </div>
            <div className="flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition">
                Home
              </Link>
              <Link href="/compress" className="text-gray-600 hover:text-gray-900 transition">
                Compress
              </Link>
              <Link href="/pricing" className="text-gray-600 hover:text-gray-900 transition">
                Pricing
              </Link>
              <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition">
                Dashboard
              </Link>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-500 text-sm">
            © 2025 Contexity.ai. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
