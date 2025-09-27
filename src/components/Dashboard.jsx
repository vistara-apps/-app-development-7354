import React, { useState, useEffect } from 'react'
import { Clock, TrendingUp, Target, Brain, Play, Headphones, Calendar, Moon, Sun } from 'lucide-react'

const Dashboard = ({ user }) => {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [sleepData, setSleepData] = useState({
    lastNight: {
      duration: '7h 45m',
      quality: 87,
      deepSleep: '2h 15m',
      remSleep: '1h 30m',
      efficiency: 92
    },
    weeklyAverage: '7h 32m',
    streak: 5
  })

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const habits = [
    { name: 'No screens 1hr before bed', completed: true, icon: '📱' },
    { name: 'Meditation before sleep', completed: false, icon: '🧘' },
    { name: 'Room temperature 65-68°F', completed: true, icon: '🌡️' }
  ]

  const insights = [
    'Your sleep quality improved 15% this week',
    'Try reducing caffeine after 2 PM for better deep sleep',
    'Your REM sleep is 23% above average - great job!'
  ]

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Good evening, {user?.name || 'User'}</h2>
            <p className="text-white/70 mt-1">Ready for a restful night?</p>
          </div>
          <div className="text-right">
            <div className="text-white/70 text-sm">{currentTime.toLocaleDateString()}</div>
            <div className="text-white text-xl font-bold">{currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
          </div>
        </div>
      </div>

      {/* Sleep Score */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Personalized Sleep Score</h3>
          <Clock className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full border-8 border-white/20 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{sleepData.lastNight.quality}</div>
                <div className="text-xs text-white/70">Score</div>
              </div>
            </div>
            <div 
              className="absolute inset-0 w-24 h-24 rounded-full border-8 border-transparent border-t-blue-300 transform -rotate-90"
              style={{ borderTopColor: sleepData.lastNight.quality > 80 ? '#60a5fa' : sleepData.lastNight.quality > 60 ? '#fbbf24' : '#ef4444' }}
            ></div>
          </div>
          
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-white/70">Duration</span>
              <span className="text-white">{sleepData.lastNight.duration}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/70">Efficiency</span>
              <span className="text-white">{sleepData.lastNight.efficiency}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/70">Deep Sleep</span>
              <span className="text-white">{sleepData.lastNight.deepSleep}</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Generated Soundscape */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">AI Generated Soundscape</h3>
          <Headphones className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
            <Play className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="text-white font-medium">Rainy Night</h4>
            <p className="text-white/70 text-sm">Soft rain with distant thunder</p>
            <div className="flex items-center space-x-2 mt-2">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`w-1 h-4 rounded-full ${i < 3 ? 'bg-blue-300' : 'bg-white/20'} animate-pulse`}></div>
                ))}
              </div>
              <span className="text-white/70 text-xs">Playing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Habit Tracking */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Habit Tracking</h3>
          <Target className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="space-y-3">
          {habits.map((habit, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                habit.completed ? 'bg-green-500 border-green-500' : 'border-white/30'
              }`}>
                {habit.completed && <div className="w-3 h-3 bg-white rounded-full"></div>}
              </div>
              <span className="text-2xl">{habit.icon}</span>
              <span className={`flex-1 ${habit.completed ? 'text-white' : 'text-white/70'}`}>
                {habit.name}
              </span>
            </div>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-white/10 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-white/70 text-sm">Today's Progress</span>
            <span className="text-blue-300 font-medium">2/3 completed</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2 mt-2">
            <div className="bg-blue-300 h-2 rounded-full" style={{ width: '66%' }}></div>
          </div>
        </div>
      </div>

      {/* Quick Insights */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">AI Insights</h3>
          <Brain className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="space-y-3">
          {insights.map((insight, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-300 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-white/90 text-sm">{insight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard