import React, { useState } from 'react'
import { TrendingUp, Calendar, Clock, Brain, Target, Award, BarChart3, Moon } from 'lucide-react'

const Insights = ({ user }) => {
  const [timeRange, setTimeRange] = useState('week')
  
  const sleepTrends = {
    week: [
      { day: 'Mon', duration: 7.5, quality: 85 },
      { day: 'Tue', duration: 8.0, quality: 92 },
      { day: 'Wed', duration: 6.5, quality: 78 },
      { day: 'Thu', duration: 7.8, quality: 88 },
      { day: 'Fri', duration: 7.2, quality: 82 },
      { day: 'Sat', duration: 8.5, quality: 95 },
      { day: 'Sun', duration: 8.0, quality: 90 }
    ],
    month: [
      { week: 'Week 1', duration: 7.4, quality: 86 },
      { week: 'Week 2', duration: 7.8, quality: 89 },
      { week: 'Week 3', duration: 7.2, quality: 84 },
      { week: 'Week 4', duration: 7.6, quality: 87 }
    ]
  }

  const achievements = [
    { name: '7-Day Streak', description: 'Consistent sleep schedule for a week', earned: true, icon: '🏆' },
    { name: 'Early Bird', description: 'Woke up before 6 AM for 5 days', earned: true, icon: '🌅' },
    { name: 'Deep Sleeper', description: 'Achieved 2+ hours of deep sleep', earned: false, icon: '💤' },
    { name: 'Habit Master', description: 'Completed all habits for 10 days', earned: false, icon: '⭐' }
  ]

  const insights = [
    {
      title: 'Sleep Quality Improved',
      description: 'Your sleep quality has increased by 15% this week compared to last week.',
      type: 'positive',
      icon: TrendingUp
    },
    {
      title: 'Consistent Bedtime',
      description: 'You\'ve maintained a consistent bedtime within 30 minutes for 6 out of 7 days.',
      type: 'positive',
      icon: Clock
    },
    {
      title: 'REM Sleep Optimization',
      description: 'Try avoiding screens 2 hours before bed to increase REM sleep by up to 20%.',
      type: 'recommendation',
      icon: Brain
    },
    {
      title: 'Weekend Recovery',
      description: 'Your weekend sleep helps recover from weekday sleep debt. Great job!',
      type: 'positive',
      icon: Calendar
    }
  ]

  const maxDuration = Math.max(...sleepTrends[timeRange].map(d => d.duration))
  const maxQuality = Math.max(...sleepTrends[timeRange].map(d => d.quality))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Sleep Insights</h2>
            <p className="text-white/70 mt-1">Your personalized sleep analytics</p>
          </div>
          <BarChart3 className="w-8 h-8 text-blue-300" />
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex space-x-2">
        {['week', 'month'].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              timeRange === range
                ? 'bg-blue-500/30 border border-blue-300 text-blue-200'
                : 'bg-white/10 border border-white/20 text-white/90'
            }`}
          >
            {range === 'week' ? 'This Week' : 'This Month'}
          </button>
        ))}
      </div>

      {/* Sleep Trends Chart */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Sleep Duration & Quality</h3>
        
        <div className="space-y-4">
          {sleepTrends[timeRange].map((data, index) => {
            const dayLabel = timeRange === 'week' ? data.day : data.week
            const durationHeight = (data.duration / maxDuration) * 100
            const qualityHeight = (data.quality / maxQuality) * 100
            
            return (
              <div key={index} className="flex items-end space-x-2">
                <div className="w-12 text-white/70 text-xs">{dayLabel}</div>
                <div className="flex-1 flex items-end space-x-2 h-16">
                  <div className="flex-1 bg-white/10 rounded-t relative">
                    <div 
                      className="bg-blue-400 rounded-t transition-all duration-500"
                      style={{ height: `${durationHeight}%` }}
                    ></div>
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-white/70">
                      {data.duration}h
                    </div>
                  </div>
                  <div className="flex-1 bg-white/10 rounded-t relative">
                    <div 
                      className="bg-purple-400 rounded-t transition-all duration-500"
                      style={{ height: `${qualityHeight}%` }}
                    ></div>
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-white/70">
                      {data.quality}%
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        <div className="flex justify-center space-x-6 mt-4 pt-4 border-t border-white/20">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-400 rounded"></div>
            <span className="text-white/70 text-sm">Duration (hours)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-400 rounded"></div>
            <span className="text-white/70 text-sm">Quality (%)</span>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">AI-Powered Insights</h3>
          <Brain className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="space-y-4">
          {insights.map((insight, index) => {
            const Icon = insight.icon
            return (
              <div key={index} className="flex items-start space-x-3 p-4 bg-white/5 rounded-lg">
                <div className={`p-2 rounded-lg ${
                  insight.type === 'positive' 
                    ? 'bg-green-500/20 text-green-300' 
                    : 'bg-blue-500/20 text-blue-300'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-medium text-sm">{insight.title}</h4>
                  <p className="text-white/70 text-xs mt-1">{insight.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Achievements</h3>
          <Award className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((achievement, index) => (
            <div 
              key={index} 
              className={`p-4 rounded-lg border transition-all ${
                achievement.earned 
                  ? 'bg-yellow-500/20 border-yellow-300/50' 
                  : 'bg-white/10 border-white/20'
              }`}
            >
              <div className="text-2xl mb-2">{achievement.icon}</div>
              <h4 className={`font-medium text-sm ${
                achievement.earned ? 'text-yellow-200' : 'text-white/70'
              }`}>
                {achievement.name}
              </h4>
              <p className={`text-xs mt-1 ${
                achievement.earned ? 'text-yellow-200/70' : 'text-white/50'
              }`}>
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Summary */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Weekly Summary</h3>
          <Calendar className="w-5 h-5 text-blue-300" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-white">7h 32m</div>
            <div className="text-white/70 text-sm">Avg Duration</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-white">87%</div>
            <div className="text-white/70 text-sm">Avg Quality</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-white">6/7</div>
            <div className="text-white/70 text-sm">Goal Days</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-white">+15%</div>
            <div className="text-white/70 text-sm">Improvement</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Insights