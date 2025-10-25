'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Sparkles, Copy, Check, Loader, AlertCircle, Menu, X } from 'lucide-react'
import { supabase } from '@/lib/supabase'

type TargetPlatform = 'chatgpt' | 'claude' | 'perplexity' | 'gemini' | 'other'

export default function CompressPage() {
  const router = useRouter()
  const [conversation, setConversation] = useState('')
  const [compressed, setCompressed] = useState('')
  const [targetPlatform, setTargetPlatform] = useState<TargetPlatform>('chatgpt')
  const [userApiKey, setUserApiKey] = useState('')
  const [useOwnKey, setUseOwnKey] = useState(false)
  const [isCompressing, setIsCompressing] = useState(false)
  const [tokenCount, setTokenCount] = useState(0)
  const [selectedModel, setSelectedModel] = useState('')
  const [estimatedCost, setEstimatedCost] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState<any>(null)
  const [compressionCount, setCompressionCount] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    checkUser()
  }, [])

  useEffect(() => {
    const tokens = Math.ceil(conversation.length / 4)
    setTokenCount(tokens)

    let model = ''
    let cost = ''
    if (tokens < 128000) {
      model = 'GPT-4o Mini'
      cost = '$0.01-0.03'
    } else if (tokens < 1000000) {
      model = 'Gemini 2.5 Flash'
      cost = '$0.05-0.15'
    } else {
      model = 'Gemini 2.5 Pro'
      cost = '$0.15-0.50'
    }
    setSelectedModel(model)
    setEstimatedCost(cost)
  }, [conversation])

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession()
    if (session?.user) {
      setUser(session.user)
      const response = await fetch('/api/user/status')
      const data = await response.json()
      setCompressionCount(data.compressionCount || 0)
    }
  }

  async function handleCompress() {
    if (!conversation.trim()) {
      setError('Please paste a conversation to compress')
      return
    }

    if (tokenCount > 2000000) {
      setError('Conversation exceeds 2M token limit. Please split it into smaller parts.')
      return
    }

    setIsCompressing(true)
    setError('')

    try {
      const response = await fetch('/api/compress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation,
          targetPlatform,
          userApiKey: useOwnKey ? userApiKey : undefined,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Compression failed')
      }

      setCompressed(data.compressed)
      setCompressionCount(prev => prev + 1)
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsCompressing(false)
    }
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(compressed)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const remainingCompressions = user?.subscription_status === 'pro' ? '∞' : Math.max(0, 5 - compressionCount)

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
              <Link href="/compress" className="text-orange-600 font-semibold">
                Compress
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-orange-600 transition font-medium">
                Pricing
              </Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-orange-600 transition font-medium">
                Dashboard
              </Link>
              {user && (
                <span className="text-sm text-gray-600">
                  Compressions left: <strong className="text-orange-600">{remainingCompressions}</strong>
                </span>
              )}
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
              <Link href="/compress" className="block text-orange-600 font-semibold py-2">
                Compress
              </Link>
              <Link href="/pricing" className="block text-gray-700 hover:text-orange-600 transition font-medium py-2">
                Pricing
              </Link>
              <Link href="/dashboard" className="block text-gray-700 hover:text-orange-600 transition font-medium py-2">
                Dashboard
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {!compressed ? (
          <>
            <div className="text-center mb-10">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Compress Your Conversation</h1>
              <p className="text-xl text-gray-600">Paste your AI conversation below and select your target platform</p>
            </div>

            {/* Target Platform Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Target Platform (where you'll continue the conversation)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {(['chatgpt', 'claude', 'perplexity', 'gemini', 'other'] as TargetPlatform[]).map((platform) => (
                  <button
                    key={platform}
                    onClick={() => setTargetPlatform(platform)}
                    className={`py-4 px-6 rounded-xl border-2 transition-all font-semibold capitalize text-lg ${
                      targetPlatform === platform
                        ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-lg scale-105'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:shadow-md'
                    }`}
                    style={{
                      transform: targetPlatform === platform ? 'perspective(1000px) rotateX(-5deg)' : 'perspective(1000px) rotateX(0deg)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Paste Your Conversation
              </label>
              <textarea
                value={conversation}
                onChange={(e) => setConversation(e.target.value)}
                placeholder="Paste your full AI conversation here..."
                className="w-full h-80 p-6 border-2 border-gray-200 rounded-2xl focus:border-orange-500 focus:outline-none resize-none text-lg shadow-inner bg-white"
              />
              
              {/* Token Counter */}
              {tokenCount > 0 && (
                <div className="mt-4 p-6 bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-orange-200 rounded-2xl shadow-md">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-sm font-semibold text-gray-600 mb-1">Estimated Tokens</div>
                      <div className="text-3xl font-bold text-orange-600">{tokenCount.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-600 mb-1">Selected Model</div>
                      <div className="text-2xl font-bold text-orange-700">{selectedModel}</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-600 mb-1">Est. Cost</div>
                      <div className="text-3xl font-bold text-emerald-600">{estimatedCost}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* API Key Option */}
            <div className="mb-8">
              <label className="flex items-center space-x-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={useOwnKey}
                  onChange={(e) => setUseOwnKey(e.target.checked)}
                  className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500"
                />
                <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600 transition">
                  Use my own API key (optional)
                </span>
              </label>
              
              {useOwnKey && (
                <input
                  type="password"
                  value={userApiKey}
                  onChange={(e) => setUserApiKey(e.target.value)}
                  placeholder="Enter your OpenAI or Google AI API key"
                  className="mt-4 w-full p-4 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none text-lg"
                />
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-5 bg-red-50 border-2 border-red-200 rounded-2xl flex items-start space-x-3 shadow-md">
                <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-red-700">{error}</p>
              </div>
            )}

            {/* Compress Button */}
            <button
              onClick={handleCompress}
              disabled={isCompressing || !conversation.trim()}
              className="w-full py-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl text-xl font-bold hover:shadow-2xl hover:shadow-orange-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
              style={{
                transform: isCompressing ? 'scale(0.98)' : 'scale(1)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                if (!isCompressing && conversation.trim()) {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-4px) scale(1.02)'
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0px) scale(1)'
              }}
            >
              {isCompressing ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  <span>Compressing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  <span>Compress Now</span>
                </>
              )}
            </button>
          </>
        ) : (
          <>
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">✨ Your Compressed Summary</h1>
              <p className="text-xl text-gray-600">Paste your AI conversation below and we'll create an intelligent summary for handoff</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                <div className="text-xs font-semibold text-gray-500 uppercase mb-2">Original</div>
                <div className="text-4xl font-bold text-gray-900">{tokenCount.toLocaleString()}</div>
                <div className="text-xs text-gray-500 mt-1">tokens</div>
              </div>
              
              <div className="bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
                <div className="text-xs font-semibold text-orange-700 uppercase mb-2">Compressed</div>
                <div className="text-4xl font-bold text-orange-600">
                  {Math.ceil(compressed.length / 4).toLocaleString()}
                </div>
                <div className="text-xs text-orange-600 mt-1">tokens</div>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl p-6 border-2 border-emerald-200 shadow-lg">
                <div className="text-xs font-semibold text-emerald-700 uppercase mb-2">Reduction</div>
                <div className="text-4xl font-bold text-emerald-600">
                  {Math.round((1 - (compressed.length / 4) / tokenCount) * 100)}%
                </div>
                <div className="text-xs text-emerald-600 mt-1">smaller</div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                <div className="text-xs font-semibold text-gray-500 uppercase mb-2">You Saved</div>
                <div className="text-4xl font-bold text-gray-900">
                  {(tokenCount - Math.ceil(compressed.length / 4)).toLocaleString()}
                </div>
                <div className="text-xs text-gray-500 mt-1">tokens</div>
              </div>
            </div>

            {/* Compression Ratio Visualization */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 mb-8 shadow-lg">
              <div className="flex justify-between items-center mb-6">
                <div className="text-lg font-bold text-gray-700">Compression Ratio</div>
                <div className="text-3xl font-bold text-emerald-600">
                  {Math.round((1 - (compressed.length / 4) / tokenCount) * 100)}%✨
                </div>
              </div>
              
              {/* Visual bar */}
              <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden mb-8 shadow-inner">
                <div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full transition-all duration-1000"
                  style={{ width: `${(compressed.length / 4) / tokenCount * 100}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-sm text-gray-500 mb-2">Compression Level</div>
                  <div className="text-2xl font-bold text-gray-900">Balanced</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-2">Estimated Cost Saved</div>
                  <div className="text-2xl font-bold text-emerald-600">
                    ${((tokenCount - Math.ceil(compressed.length / 4)) * 0.00015).toFixed(4)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-2">Original Word Count</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {conversation.split(/\s+/).length.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-2">Compressed Word Count</div>
                  <div className="text-2xl font-bold text-orange-600">
                    {compressed.split(/\s+/).length.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Compressed Output */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <label className="text-2xl font-bold text-gray-900">
                  Compressed Summary
                </label>
                <button
                  onClick={copyToClipboard}
                  className="px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all flex items-center space-x-2 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" />
                      <span>Copy to Clipboard</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                value={compressed}
                readOnly
                className="w-full h-96 p-6 border-2 border-gray-200 rounded-2xl bg-gray-50 resize-none font-mono text-sm shadow-inner"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col md:flex-row gap-4">
              <button
                onClick={() => {
                  setCompressed('')
                  setConversation('')
                  setError('')
                }}
                className="flex-1 py-5 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 transition-all font-bold text-lg shadow-lg hover:shadow-xl"
              >
                Compress Another
              </button>
              {remainingCompressions !== '∞' && remainingCompressions === 0 && (
                <button
                  onClick={() => router.push('/pricing')}
                  className="flex-1 py-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl hover:shadow-2xl transition-all font-bold text-lg"
                >
                  Upgrade to Pro
                </button>
              )}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-20">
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
