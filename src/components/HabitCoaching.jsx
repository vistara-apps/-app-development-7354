import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { 
  CheckCircle, 
  Circle, 
  Plus, 
  Target,
  Calendar,
  Zap,
  MessageCircle
} from 'lucide-react'

export function HabitCoaching({ habits, setHabits }) {
  const [showAICoach, setShowAICoach] = useState(false)
  const [aiMessage, setAIMessage] = useState('')

  const toggleHabit = (habitId) => {
    setHabits(prev => 
      prev.map(habit => 
        habit.id === habitId 
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    )
  }

  const getAICoachingTip = () => {
    const tips = [
      "Try dimming lights 1 hour before bedtime to boost melatonin production.",
      "A consistent wake time is more important than a consistent bedtime.",
      "Room temperature between 65-68°F (18-20°C) is optimal for sleep.",
      "Avoid screens 30 minutes before bed or use blue light filters.",
      "A warm bath 90 minutes before sleep can improve sleep quality."
    ]
    
    setAIMessage(tips[Math.floor(Math.random() * tips.length)])
    setShowAICoach(true)
  }

  const completedHabits = habits.filter(habit => habit.completed).length
  const completionRate = Math.round((completedHabits / habits.length) * 100)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Progress Overview */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Today's Progress</h2>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">
              {completedHabits}/{habits.length}
            </div>
            <div className="text-sm text-gray-400">habits completed</div>
          </div>
        </div>
        
        <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">{completionRate}% complete</span>
          <div className="flex items-center space-x-1 text-green-400">
            <Zap className="w-4 h-4" />
            <span>On track!</span>
          </div>
        </div>
      </Card>

      {/* AI Coach */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-medium">AI Sleep Coach</span>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={getAICoachingTip}
          >
            Get Tip
          </Button>
        </div>
        
        {showAICoach && (
          <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-3 animate-slide-up">
            <p className="text-white text-sm">{aiMessage}</p>
          </div>
        )}
      </Card>

      {/* Habit List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Sleep Habits</h3>
          <Button variant="icon" size="sm">
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {habits.map((habit) => (
          <Card 
            key={habit.id} 
            className={`p-4 cursor-pointer transition-all duration-200 ${
              habit.completed ? 'bg-green-500/20 border-green-500/30' : 'hover:bg-white/5'
            }`}
            onClick={() => toggleHabit(habit.id)}
          >
            <div className="flex items-center space-x-3">
              <button className="text-2xl">
                {habit.completed ? (
                  <CheckCircle className="w-6 h-6 text-green-400" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-400" />
                )}
              </button>
              
              <div className="flex-1">
                <h4 className={`font-medium ${
                  habit.completed ? 'text-green-400 line-through' : 'text-white'
                }`}>
                  {habit.name}
                </h4>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center space-x-1 text-xs text-gray-400">
                    <Target className="w-3 h-3" />
                    <span>{habit.type}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-gray-400">
                    <Calendar className="w-3 h-3" />
                    <span>{habit.frequency}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-xs text-gray-400">
                {habit.streak} day streak
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Weekly Summary */}
      <Card className="p-4">
        <h3 className="text-white font-semibold mb-3">This Week</h3>
        <div className="grid grid-cols-7 gap-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
            <div key={day} className="text-center">
              <div className="text-xs text-gray-400 mb-1">{day}</div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                index < 5 ? 'bg-green-500 text-white' : 'bg-gray-700 text-gray-400'
              }`}>
                {index < 5 ? '✓' : '-'}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}