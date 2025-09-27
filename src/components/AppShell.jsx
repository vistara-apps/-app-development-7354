import React from 'react'
import { 
  Home, 
  Music, 
  Target, 
  TrendingUp, 
  Settings,
  Moon
} from 'lucide-react'

const navigationItems = [
  { id: 'dashboard', icon: Home, label: 'Dashboard' },
  { id: 'soundscapes', icon: Music, label: 'Soundscapes' },
  { id: 'habits', icon: Target, label: 'Habits' },
  { id: 'insights', icon: TrendingUp, label: 'Insights' },
]

export function AppShell({ children, activeTab, setActiveTab }) {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-black/20 backdrop-blur-sm">
      {/* Header */}
      <header className="flex items-center justify-between p-4 pt-12">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
            <Moon className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">SleepTune+</h1>
        </div>
        <button className="p-2 rounded-lg glass-morphism">
          <Settings className="w-5 h-5 text-white" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md">
        <div className="glass-morphism rounded-t-2xl px-4 py-2">
          <div className="flex justify-around">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'text-blue-400 bg-blue-400/20' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>
    </div>
  )
}