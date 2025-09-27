import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { 
  Play, 
  Pause, 
  Volume2, 
  Timer,
  Shuffle,
  Heart
} from 'lucide-react'

export function SoundscapePlayer({ 
  soundscapes, 
  currentSoundscape, 
  setCurrentSoundscape, 
  isPlaying, 
  setIsPlaying 
}) {
  const [favorites, setFavorites] = useState([])
  const [timer, setTimer] = useState(null)

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const selectSoundscape = (soundscape) => {
    setCurrentSoundscape(soundscape)
    setIsPlaying(true)
  }

  const toggleFavorite = (soundscapeId) => {
    setFavorites(prev => 
      prev.includes(soundscapeId)
        ? prev.filter(id => id !== soundscapeId)
        : [...prev, soundscapeId]
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Player Controls */}
      {currentSoundscape && (
        <Card className="p-6">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                {isPlaying ? (
                  <div className="flex space-x-1">
                    {[1, 2, 3].map((i) => (
                      <div 
                        key={i}
                        className="w-1 h-8 bg-white rounded-full animate-pulse"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </div>
                ) : (
                  <Play className="w-8 h-8 text-white ml-1" />
                )}
              </div>
            </div>
            <h2 className="text-xl font-bold text-white mb-1">
              {currentSoundscape.name}
            </h2>
            <p className="text-gray-400 text-sm">
              {currentSoundscape.description}
            </p>
          </div>

          <div className="flex items-center justify-center space-x-6 mb-6">
            <Button variant="icon" size="lg">
              <Shuffle className="w-5 h-5" />
            </Button>
            <Button 
              variant="icon" 
              size="xl" 
              onClick={togglePlay}
              className="bg-blue-500 hover:bg-blue-600"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </Button>
            <Button variant="icon" size="lg">
              <Timer className="w-5 h-5" />
            </Button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center space-x-3">
            <Volume2 className="w-4 h-4 text-gray-400" />
            <div className="flex-1 h-2 bg-gray-700 rounded-full">
              <div className="w-3/4 h-full bg-blue-500 rounded-full"></div>
            </div>
          </div>
        </Card>
      )}

      {/* Soundscape Categories */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Choose Your Soundscape</h3>
        
        {Object.entries(
          soundscapes.reduce((acc, soundscape) => {
            if (!acc[soundscape.category]) acc[soundscape.category] = []
            acc[soundscape.category].push(soundscape)
            return acc
          }, {})
        ).map(([category, items]) => (
          <div key={category}>
            <h4 className="text-sm font-medium text-gray-400 mb-3 capitalize">
              {category}
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {items.map((soundscape) => (
                <Card 
                  key={soundscape.id} 
                  className={`p-4 cursor-pointer transition-all duration-200 ${
                    currentSoundscape?.id === soundscape.id 
                      ? 'ring-2 ring-blue-500 bg-blue-500/20' 
                      : 'hover:bg-white/5'
                  }`}
                  onClick={() => selectSoundscape(soundscape)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-2xl">{soundscape.icon}</div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(soundscape.id)
                      }}
                      className={`p-1 rounded-full transition-colors ${
                        favorites.includes(soundscape.id)
                          ? 'text-red-400'
                          : 'text-gray-400 hover:text-red-400'
                      }`}
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                  <h4 className="text-white font-medium text-sm mb-1">
                    {soundscape.name}
                  </h4>
                  <p className="text-gray-400 text-xs">
                    {soundscape.duration}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}