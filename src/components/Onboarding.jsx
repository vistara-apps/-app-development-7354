import React, { useState } from 'react'
import { Moon, ChevronRight, Check, Smartphone, Target, Headphones } from 'lucide-react'

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(0)
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    sleepGoal: 8,
    bedtime: '22:00',
    wakeTime: '06:00',
    preferences: {
      soundscapes: [],
      dataTracking: false,
      notifications: true
    }
  })

  const steps = [
    {
      title: 'Welcome to SleepTune+',
      subtitle: 'AI-powered sleep enhancement for a better you',
      content: (
        <div className="text-center space-y-6">
          <div className="relative">
            <Moon className="w-24 h-24 text-blue-300 mx-auto animate-pulse-slow" />
            <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full bg-blue-400/20 animate-ping"></div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-white/90">
              <Headphones className="w-5 h-5 text-blue-300" />
              <span>Adaptive soundscapes that evolve with your sleep</span>
            </div>
            <div className="flex items-center space-x-3 text-white/90">
              <Target className="w-5 h-5 text-blue-300" />
              <span>Personalized coaching for better sleep habits</span>
            </div>
            <div className="flex items-center space-x-3 text-white/90">
              <Smartphone className="w-5 h-5 text-blue-300" />
              <span>Smart insights from your sleep data</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Create Your Profile',
      subtitle: 'Help us personalize your experience',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-white/90 text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              value={userData.name}
              onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-white/90 text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={userData.email}
              onChange={(e) => setUserData({ ...userData, email: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Enter your email"
            />
          </div>
        </div>
      )
    },
    {
      title: 'Sleep Goals',
      subtitle: 'Set your ideal sleep schedule',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-white/90 text-sm font-medium mb-2">Sleep Goal (hours)</label>
            <input
              type="range"
              min="6"
              max="10"
              step="0.5"
              value={userData.sleepGoal}
              onChange={(e) => setUserData({ ...userData, sleepGoal: parseFloat(e.target.value) })}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center text-blue-300 text-lg font-bold mt-2">{userData.sleepGoal} hours</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Bedtime</label>
              <input
                type="time"
                value={userData.bedtime}
                onChange={(e) => setUserData({ ...userData, bedtime: e.target.value })}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Wake Time</label>
              <input
                type="time"
                value={userData.wakeTime}
                onChange={(e) => setUserData({ ...userData, wakeTime: e.target.value })}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Choose Your Soundscapes',
      subtitle: 'Select your preferred sleep sounds',
      content: (
        <div className="space-y-4">
          {['Rain & Thunder', 'Ocean Waves', 'Forest Sounds', 'White Noise', 'Binaural Beats', 'Meditation'].map((soundscape) => (
            <button
              key={soundscape}
              onClick={() => {
                const preferences = userData.preferences.soundscapes.includes(soundscape)
                  ? userData.preferences.soundscapes.filter(s => s !== soundscape)
                  : [...userData.preferences.soundscapes, soundscape]
                setUserData({
                  ...userData,
                  preferences: { ...userData.preferences, soundscapes: preferences }
                })
              }}
              className={`w-full p-4 rounded-lg border transition-all ${
                userData.preferences.soundscapes.includes(soundscape)
                  ? 'bg-blue-500/30 border-blue-300 text-blue-200'
                  : 'bg-white/10 border-white/20 text-white/90'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{soundscape}</span>
                {userData.preferences.soundscapes.includes(soundscape) && (
                  <Check className="w-5 h-5 text-blue-300" />
                )}
              </div>
            </button>
          ))}
        </div>
      )
    }
  ]

  const nextStep = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      onComplete(userData)
    }
  }

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return userData.name && userData.email
      case 2:
        return userData.sleepGoal && userData.bedtime && userData.wakeTime
      case 3:
        return userData.preferences.soundscapes.length > 0
      default:
        return true
    }
  }

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      {/* Progress Bar */}
      <div className="px-6 pt-8 pb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white/70 text-sm">Step {step + 1} of {steps.length}</span>
          <span className="text-white/70 text-sm">{Math.round(((step + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div 
            className="bg-blue-300 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">{steps[step].title}</h1>
          <p className="text-white/70 mb-8">{steps[step].subtitle}</p>
          
          {steps[step].content}
        </div>
      </div>

      {/* Navigation */}
      <div className="px-6 pb-8">
        <div className="flex justify-between items-center">
          {step > 0 ? (
            <button
              onClick={prevStep}
              className="px-6 py-3 text-white/70 hover:text-white transition-colors"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}
          
          <button
            onClick={nextStep}
            disabled={!canProceed()}
            className="flex items-center space-x-2 px-8 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-white/20 disabled:text-white/50 text-white rounded-lg font-medium transition-all"
          >
            <span>{step === steps.length - 1 ? 'Get Started' : 'Next'}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding