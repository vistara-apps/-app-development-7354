import React, { useState, useEffect } from 'react'
import { Play, Pause, Volume2, Timer, Moon, Sunset, RotateCcw, Settings } from 'lucide-react'

const SleepSession = ({ user }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSoundscape, setCurrentSoundscape] = useState('rain-thunder')
  const [volume, setVolume] = useState(70)
  const [sessionTime, setSessionTime] = useState(0)
  const [selectedTimer, setSelectedTimer] = useState(null)

  const soundscapes = [
    { id: 'rain-thunder', name: 'Rain & Thunder', description: 'Gentle rain with distant thunder', color: 'from-slate-500 to-slate-700' },
    { id: 'ocean-waves', name: 'Ocean Waves', description: 'Rhythmic waves on the shore', color: 'from-blue-500 to-cyan-600' },
    { id: 'forest-sounds', name: 'Forest Sounds', description: 'Birds and rustling leaves', color: 'from-green-500 to-emerald-600' },
    { id: 'white-noise', name: 'White Noise', description: 'Consistent background noise', color: 'from-gray-400 to-gray-600' },
    { id: 'binaural-beats', name: 'Binaural Beats', description: 'Frequency for deep sleep', color: 'from-purple-500 to-indigo-600' },
    { id: 'meditation', name: 'Guided Meditation', description: 'Peaceful voice guidance', color: 'from-pink-500 to-rose-600' }
  ]

  const timerOptions = [
    { label: '15 min', value: 15 },
    { label: '30 min', value: 30 },
    { label: '1 hour', value: 60 },
    { label: '2 hours', value: 120 },
    { label: 'All night', value: null }
  ]

  useEffect(() => {
    let interval = null
    if (isPlaying) {
      interval = setInterval(() => {
        setSessionTime(time => time + 1)
      }, 1000)
    } else if (!isPlaying && sessionTime !== 0) {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isPlaying, sessionTime])

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return hrs > 0 ? `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}` 
                   : `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const selectedSoundscape = soundscapes.find(s => s.id === currentSoundscape)

  return (
    <div className="space-y-6">
      {/* Current Session */}
      <div className="glass-card rounded-xl p-6">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 text-white/70 text-sm">
            <Moon className="w-4 h-4" />
            <span>Sleep Session</span>
          </div>
          
          {/* Main Play/Pause Button */}
          <div className="relative">
            <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br ${selectedSoundscape.color} flex items-center justify-center cursor-pointer transition-all hover:scale-105`}
                 onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? (
                <Pause className="w-12 h-12 text-white" />
              ) : (
                <Play className="w-12 h-12 text-white ml-1" />
              )}
            </div>
            {isPlaying && (
              <div className="absolute inset-0 w-32 h-32 mx-auto rounded-full border-4 border-white/30 animate-ping"></div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-white">{selectedSoundscape.name}</h3>
            <p className="text-white/70 text-sm">{selectedSoundscape.description}</p>
          </div>

          {/* Session Timer */}
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-white/70 text-sm mb-1">Session Duration</div>
            <div className="text-2xl font-bold text-white">{formatTime(sessionTime)}</div>
          </div>
        </div>
      </div>

      {/* Volume Control */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Volume</h3>
          <Volume2 className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="flex items-center space-x-4">
          <Volume2 className="w-5 h-5 text-white/70" />
          <div className="flex-1">
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <span className="text-white/70 text-sm w-8">{volume}%</span>
        </div>
      </div>

      {/* Sleep Timer */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Sleep Timer</h3>
          <Timer className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="grid grid-cols-3 gap-2">
          {timerOptions.map((option) => (
            <button
              key={option.label}
              onClick={() => setSelectedTimer(option.value)}
              className={`p-3 rounded-lg text-sm transition-all ${
                selectedTimer === option.value
                  ? 'bg-blue-500/30 border border-blue-300 text-blue-200'
                  : 'bg-white/10 border border-white/20 text-white/90'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Soundscape Selection */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Choose Soundscape</h3>
          <Settings className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {soundscapes.map((soundscape) => (
            <button
              key={soundscape.id}
              onClick={() => setCurrentSoundscape(soundscape.id)}
              className={`p-4 rounded-lg text-left transition-all ${
                currentSoundscape === soundscape.id
                  ? 'bg-blue-500/30 border border-blue-300'
                  : 'bg-white/10 border border-white/20 hover:bg-white/20'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${soundscape.color} mb-2`}></div>
              <h4 className="text-white font-medium text-sm">{soundscape.name}</h4>
              <p className="text-white/70 text-xs">{soundscape.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center space-x-2 p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all">
            <Sunset className="w-5 h-5 text-orange-300" />
            <span className="text-white text-sm">Wind Down</span>
          </button>
          <button 
            onClick={() => {
              setSessionTime(0)
              setIsPlaying(false)
            }}
            className="flex items-center justify-center space-x-2 p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all"
          >
            <RotateCcw className="w-5 h-5 text-blue-300" />
            <span className="text-white text-sm">Reset</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default SleepSession