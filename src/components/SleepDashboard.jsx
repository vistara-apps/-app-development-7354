import React from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { ProgressChart } from './ProgressChart'
import { 
  Clock, 
  TrendingUp, 
  Moon, 
  Play,
  Pause,
  Zap
} from 'lucide-react'

export function SleepDashboard({ sleepData, currentSoundscape, isPlaying }) {
  const latestSleep = sleepData[sleepData.length - 1]
  const averageSleep = sleepData.reduce((acc, session) => acc + session.duration, 0) / sleepData.length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Sleep Score Card */}
      <Card className="p-6">
        <div className="text-center">
          <div className="mb-2">
            <span className="text-sm text-gray-400">Personal Sleep Score</span>
          </div>
          <div className="relative">
            <div className="text-5xl font-bold text-white mb-2">
              {Math.round(latestSleep.sleepScore)}
            </div>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>Deep</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>REM</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Light</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Current Soundscape */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-1">
              {currentSoundscape ? 'Now Playing' : 'Ready to Sleep'}
            </h3>
            <p className="text-white font-semibold">
              {currentSoundscape ? currentSoundscape.name : 'Select a soundscape'}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i}
                  className={`w-1 h-6 bg-blue-400 rounded-full ${
                    isPlaying ? 'animate-pulse' : 'opacity-30'
                  }`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <Button
              variant="icon"
              size="sm"
              className="bg-blue-500 hover:bg-blue-600"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </Card>

      {/* Sleep Tracking Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <Clock className="w-6 h-6 text-blue-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">
            {Math.floor(latestSleep.duration)}h
          </div>
          <div className="text-xs text-gray-400">Duration</div>
        </Card>
        <Card className="p-4 text-center">
          <Moon className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">
            {Math.round(latestSleep.deepSleep * 100)}%
          </div>
          <div className="text-xs text-gray-400">Deep Sleep</div>
        </Card>
        <Card className="p-4 text-center">
          <Zap className="w-6 h-6 text-green-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">
            {latestSleep.wakeEvents}
          </div>
          <div className="text-xs text-gray-400">Wake Events</div>
        </Card>
      </div>

      {/* Sleep Trend Chart */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Sleep Trend</h3>
          <TrendingUp className="w-5 h-5 text-green-400" />
        </div>
        <ProgressChart data={sleepData} />
      </Card>
    </div>
  )
}