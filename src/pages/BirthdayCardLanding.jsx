import React from 'react'
import { Link } from 'react-router-dom'
import { Gift, Sparkles, Video, ArrowRight } from 'lucide-react'

export default function BirthdayCardLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="max-w-md w-full space-y-8">
        <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-pink-400 rounded-3xl mx-auto flex items-center justify-center shadow-2xl mb-8">
          <Sparkles className="w-12 h-12 text-white animate-pulse" />
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
          Evermore Cards
        </h1>
        <p className="text-slate-300 mb-8 leading-relaxed">
          Record video messages for birthdays & Christmas
        </p>
        <Link to="/create-birthday-card" className="block w-full">
          <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:bg-white/30 transition-all">
            <Video className="w-16 h-16 mx-auto mb-4 text-indigo-300" />
            <h2 className="text-2xl font-bold mb-4">Create Card Now</h2>
            <div className="flex items-center justify-center gap-2 text-lg font-bold bg-white/30 rounded-2xl p-3 mx-8">
              Start Recording <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
