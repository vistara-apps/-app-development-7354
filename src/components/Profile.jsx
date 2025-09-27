import React, { useState } from 'react'
import { User, Settings, Bell, Shield, Crown, LogOut, ChevronRight, Moon, Target, Clock, Headphones } from 'lucide-react'

const Profile = ({ user, setUser }) => {
  const [showSettings, setShowSettings] = useState(false)
  const [preferences, setPreferences] = useState({
    notifications: true,
    dataSharing: false,
    darkMode: true,
    adaptiveSounds: true
  })

  const subscriptionPlans = [
    {
      name: 'Free',
      price: '$0',
      features: ['Basic soundscapes', 'Sleep tracking', 'Limited insights'],
      current: user?.subscriptionTier === 'free'
    },
    {
      name: 'Premium',
      price: '$7.99/mo',
      features: ['All soundscapes', 'Advanced tracking', 'AI coaching', 'Habit tracking'],
      current: user?.subscriptionTier === 'premium'
    },
    {
      name: 'Pro',
      price: '$12.99/mo',
      features: ['Everything in Premium', 'Advanced analytics', 'Personal coach', 'Export data'],
      current: user?.subscriptionTier === 'pro'
    }
  ]

  const handleLogout = () => {
    localStorage.removeItem('sleeptune_onboarded')
    localStorage.removeItem('sleeptune_user')
    window.location.reload()
  }

  const updatePreference = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }))
  }

  if (showSettings) {
    return (
      <div className="space-y-6">
        {/* Settings Header */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setShowSettings(false)}
              className="p-2 -ml-2 text-white/70 hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5 transform rotate-180" />
            </button>
            <h2 className="text-2xl font-bold text-white">Settings</h2>
          </div>
        </div>

        {/* Preferences */}
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Preferences</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-blue-300" />
                <div>
                  <div className="text-white">Notifications</div>
                  <div className="text-white/70 text-sm">Bedtime reminders and insights</div>
                </div>
              </div>
              <button
                onClick={() => updatePreference('notifications', !preferences.notifications)}
                className={`w-12 h-6 rounded-full transition-all ${
                  preferences.notifications ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                  preferences.notifications ? 'transform translate-x-6' : 'transform translate-x-1'
                }`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-blue-300" />
                <div>
                  <div className="text-white">Data Sharing</div>
                  <div className="text-white/70 text-sm">Help improve AI recommendations</div>
                </div>
              </div>
              <button
                onClick={() => updatePreference('dataSharing', !preferences.dataSharing)}
                className={`w-12 h-6 rounded-full transition-all ${
                  preferences.dataSharing ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                  preferences.dataSharing ? 'transform translate-x-6' : 'transform translate-x-1'
                }`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Headphones className="w-5 h-5 text-blue-300" />
                <div>
                  <div className="text-white">Adaptive Sounds</div>
                  <div className="text-white/70 text-sm">Auto-adjust based on environment</div>
                </div>
              </div>
              <button
                onClick={() => updatePreference('adaptiveSounds', !preferences.adaptiveSounds)}
                className={`w-12 h-6 rounded-full transition-all ${
                  preferences.adaptiveSounds ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                  preferences.adaptiveSounds ? 'transform translate-x-6' : 'transform translate-x-1'
                }`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Sleep Goals */}
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Sleep Goals</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Target Sleep Duration</label>
              <input
                type="range"
                min="6"
                max="10"
                step="0.5"
                value={user?.sleepGoal || 8}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              />
              <div className="text-center text-blue-300 text-lg font-bold mt-2">{user?.sleepGoal || 8} hours</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/90 text-sm font-medium mb-2">Bedtime</label>
                <input
                  type="time"
                  value={user?.bedtime || '22:00'}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
              <div>
                <label className="block text-white/90 text-sm font-medium mb-2">Wake Time</label>
                <input
                  type="time"
                  value={user?.wakeTime || '06:00'}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white">{user?.name || 'User'}</h2>
            <p className="text-white/70">{user?.email || 'user@example.com'}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 text-sm capitalize">{user?.subscriptionTier || 'Free'} Plan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card rounded-xl p-4 text-center">
          <Moon className="w-6 h-6 text-blue-300 mx-auto mb-2" />
          <div className="text-lg font-bold text-white">247</div>
          <div className="text-white/70 text-xs">Nights Tracked</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <Target className="w-6 h-6 text-green-300 mx-auto mb-2" />
          <div className="text-lg font-bold text-white">85%</div>
          <div className="text-white/70 text-xs">Goal Success</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <Clock className="w-6 h-6 text-purple-300 mx-auto mb-2" />
          <div className="text-lg font-bold text-white">7h 32m</div>
          <div className="text-white/70 text-xs">Avg Sleep</div>
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Subscription Plans</h3>
        
        <div className="space-y-3">
          {subscriptionPlans.map((plan, index) => (
            <div 
              key={index}
              className={`p-4 rounded-lg border transition-all ${
                plan.current 
                  ? 'bg-blue-500/20 border-blue-300' 
                  : 'bg-white/10 border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <h4 className="text-white font-medium">{plan.name}</h4>
                  {plan.current && <Crown className="w-4 h-4 text-yellow-400" />}
                </div>
                <span className="text-blue-300 font-bold">{plan.price}</span>
              </div>
              <div className="space-y-1">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-300 rounded-full"></div>
                    <span className="text-white/70 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              {!plan.current && (
                <button className="w-full mt-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors">
                  Upgrade
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="glass-card rounded-xl p-6">
        <div className="space-y-4">
          <button 
            onClick={() => setShowSettings(true)}
            className="flex items-center justify-between w-full p-3 hover:bg-white/10 rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Settings className="w-5 h-5 text-blue-300" />
              <span className="text-white">Settings & Preferences</span>
            </div>
            <ChevronRight className="w-5 h-5 text-white/70" />
          </button>

          <button className="flex items-center justify-between w-full p-3 hover:bg-white/10 rounded-lg transition-colors">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-blue-300" />
              <span className="text-white">Privacy & Data</span>
            </div>
            <ChevronRight className="w-5 h-5 text-white/70" />
          </button>

          <button className="flex items-center justify-between w-full p-3 hover:bg-white/10 rounded-lg transition-colors">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-blue-300" />
              <span className="text-white">Notifications</span>
            </div>
            <ChevronRight className="w-5 h-5 text-white/70" />
          </button>

          <button 
            onClick={handleLogout}
            className="flex items-center justify-between w-full p-3 hover:bg-red-500/20 rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-3">
              <LogOut className="w-5 h-5 text-red-400" />
              <span className="text-red-400">Sign Out</span>
            </div>
          </button>
        </div>
      </div>

      {/* App Info */}
      <div className="glass-card rounded-xl p-6">
        <div className="text-center space-y-2">
          <h4 className="text-white font-medium">SleepTune+ v1.0.0</h4>
          <p className="text-white/70 text-sm">AI-powered sleep enhancement for a better you</p>
          <div className="flex justify-center space-x-4 text-white/50 text-xs">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Support</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile