import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { ProgressChart } from './ProgressChart'
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  BarChart3,
  PieChart,
  Award,
  AlertTriangle,
  Info
} from 'lucide-react'

export function SleepInsights({ sleepData, habits }) {
  const [viewPeriod, setViewPeriod] = useState('week') // week, month, year
  
  const calculateTrends = () => {
    const recent = sleepData.slice(-7)
    const previous = sleepData.slice(-14, -7)
    
    const recentAvg = recent.reduce((acc, s) => acc + s.duration, 0) / recent.length
    const previousAvg = previous.reduce((acc, s) => acc + s.duration, 0) / previous.length
    
    return {
      duration: {
        value: recentAvg,
        change: recentAvg - previousAvg,
        trend: recentAvg > previousAvg ? 'up' : 'down'
      },
      quality: {
        value: recent.reduce((acc, s) => acc + s.sleepScore, 0) / recent.length,
        change: 12,
        trend: 'up'
      },
      consistency: {
        value: 85,
        change: -5,
        trend: 'down'
      }
    }
  }

  const trends = calculateTrends()
  
  const insights = [
    {
      type: 'positive',
      icon: Award,
      title: 'Great Deep Sleep',
      description: 'Your deep sleep percentage has improved by 15% this week. Keep up the evening routine!',
      color: 'green'
    },
    {
      type: 'warning',
      icon: AlertTriangle,
      title: 'Inconsistent Bedtime',
      description: 'Try to go to bed within 30 minutes of the same time each night for better sleep quality.',
      color: 'yellow'
    },
    {
      type: 'info',
      icon: Info,
      title: 'Soundscape Impact',
      description: 'Rain sounds have been associated with your longest and highest quality sleep sessions.',
      color: 'blue'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Period Selector */}
      <div className="flex space-x-2">
        {['week', 'month', 'year'].map((period) => (
          <Button
            key={period}
            variant={viewPeriod === period ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewPeriod(period)}
            className="capitalize"
          >
            {period}
          </Button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className={`p-2 rounded-full ${
              trends.duration.trend === 'up' ? 'bg-green-500/20' : 'bg-red-500/20'
            }`}>
              {trends.duration.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-green-400" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-400" />
              )}
            </div>
          </div>
          <div className="text-xl font-bold text-white">
            {Math.round(trends.duration.value * 10) / 10}h
          </div>
          <div className="text-xs text-gray-400">Avg Duration</div>
          <div className={`text-xs mt-1 ${
            trends.duration.trend === 'up' ? 'text-green-400' : 'text-red-400'
          }`}>
            {trends.duration.change > 0 ? '+' : ''}{Math.round(trends.duration.change * 10) / 10}h
          </div>
        </Card>

        <Card className="p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="p-2 rounded-full bg-green-500/20">
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <div className="text-xl font-bold text-white">
            {Math.round(trends.quality.value)}
          </div>
          <div className="text-xs text-gray-400">Sleep Score</div>
          <div className="text-xs mt-1 text-green-400">
            +{trends.quality.change}
          </div>
        </Card>

        <Card className="p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="p-2 rounded-full bg-red-500/20">
              <TrendingDown className="w-4 h-4 text-red-400" />
            </div>
          </div>
          <div className="text-xl font-bold text-white">
            {trends.consistency.value}%
          </div>
          <div className="text-xs text-gray-400">Consistency</div>
          <div className="text-xs mt-1 text-red-400">
            {trends.consistency.change}%
          </div>
        </Card>
      </div>

      {/* Sleep Pattern Chart */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Sleep Patterns</h3>
          <BarChart3 className="w-5 h-5 text-blue-400" />
        </div>
        <ProgressChart data={sleepData} showDetails={true} />
      </Card>

      {/* Personalized Insights */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white">AI Insights</h3>
        
        {insights.map((insight, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-full ${
                insight.color === 'green' ? 'bg-green-500/20' :
                insight.color === 'yellow' ? 'bg-yellow-500/20' :
                'bg-blue-500/20'
              }`}>
                <insight.icon className={`w-4 h-4 ${
                  insight.color === 'green' ? 'text-green-400' :
                  insight.color === 'yellow' ? 'text-yellow-400' :
                  'text-blue-400'
                }`} />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-medium mb-1">
                  {insight.title}
                </h4>
                <p className="text-gray-400 text-sm">
                  {insight.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Habit Correlation */}
      <Card className="p-4">
        <h3 className="text-white font-semibold mb-4">Habit Impact</h3>
        <div className="space-y-3">
          {habits.slice(0, 3).map((habit, index) => {
            const impact = [95, 87, 73][index]
            return (
              <div key={habit.id} className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">{habit.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-2 bg-gray-700 rounded-full">
                    <div 
                      className={`h-2 rounded-full ${
                        impact > 90 ? 'bg-green-400' :
                        impact > 80 ? 'bg-yellow-400' :
                        'bg-red-400'
                      }`}
                      style={{ width: `${impact}%` }}
                    ></div>
                  </div>
                  <span className="text-white text-sm font-medium">{impact}%</span>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}