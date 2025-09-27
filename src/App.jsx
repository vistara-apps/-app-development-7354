import React, { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { SleepDashboard } from './components/SleepDashboard'
import { SoundscapePlayer } from './components/SoundscapePlayer'
import { HabitCoaching } from './components/HabitCoaching'
import { SleepInsights } from './components/SleepInsights'
import { mockSleepData, mockHabits, mockSoundscapes } from './data/mockData'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sleepData, setSleepData] = useState(mockSleepData)
  const [habits, setHabits] = useState(mockHabits)
  const [currentSoundscape, setCurrentSoundscape] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <SleepDashboard 
            sleepData={sleepData}
            currentSoundscape={currentSoundscape}
            isPlaying={isPlaying}
          />
        )
      case 'soundscapes':
        return (
          <SoundscapePlayer 
            soundscapes={mockSoundscapes}
            currentSoundscape={currentSoundscape}
            setCurrentSoundscape={setCurrentSoundscape}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        )
      case 'habits':
        return (
          <HabitCoaching 
            habits={habits}
            setHabits={setHabits}
          />
        )
      case 'insights':
        return (
          <SleepInsights 
            sleepData={sleepData}
            habits={habits}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
      <AppShell 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      >
        {renderContent()}
      </AppShell>
    </div>
  )
}

export default App