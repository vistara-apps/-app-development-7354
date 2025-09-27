// Mock Sleep Data
export const mockSleepData = [
  {
    id: 1,
    userId: 1,
    startTime: '2024-01-15T23:30:00Z',
    endTime: '2024-01-16T07:15:00Z',
    duration: 7.75,
    deepSleep: 0.22,
    remSleep: 0.25,
    lightSleep: 0.53,
    wakeEvents: 2,
    sleepScore: 87,
    soundscapeUsed: 'rain-sounds',
    dataSource: 'apple-health'
  },
  {
    id: 2,
    userId: 1,
    startTime: '2024-01-16T23:45:00Z',
    endTime: '2024-01-17T07:30:00Z',
    duration: 7.75,
    deepSleep: 0.24,
    remSleep: 0.23,
    lightSleep: 0.53,
    wakeEvents: 1,
    sleepScore: 92,
    soundscapeUsed: 'white-noise',
    dataSource: 'apple-health'
  },
  {
    id: 3,
    userId: 1,
    startTime: '2024-01-17T23:15:00Z',
    endTime: '2024-01-18T06:45:00Z',
    duration: 7.5,
    deepSleep: 0.20,
    remSleep: 0.26,
    lightSleep: 0.54,
    wakeEvents: 3,
    sleepScore: 78,
    soundscapeUsed: 'ocean-waves',
    dataSource: 'apple-health'
  },
  {
    id: 4,
    userId: 1,
    startTime: '2024-01-18T23:00:00Z',
    endTime: '2024-01-19T07:00:00Z',
    duration: 8.0,
    deepSleep: 0.25,
    remSleep: 0.24,
    lightSleep: 0.51,
    wakeEvents: 1,
    sleepScore: 95,
    soundscapeUsed: 'forest-sounds',
    dataSource: 'apple-health'
  },
  {
    id: 5,
    userId: 1,
    startTime: '2024-01-19T23:20:00Z',
    endTime: '2024-01-20T07:10:00Z',
    duration: 7.83,
    deepSleep: 0.23,
    remSleep: 0.25,
    lightSleep: 0.52,
    wakeEvents: 2,
    sleepScore: 89,
    soundscapeUsed: 'rain-sounds',
    dataSource: 'apple-health'
  },
  {
    id: 6,
    userId: 1,
    startTime: '2024-01-20T23:10:00Z',
    endTime: '2024-01-21T07:20:00Z',
    duration: 8.17,
    deepSleep: 0.26,
    remSleep: 0.24,
    lightSleep: 0.50,
    wakeEvents: 1,
    sleepScore: 93,
    soundscapeUsed: 'binaural-beats',
    dataSource: 'apple-health'
  },
  {
    id: 7,
    userId: 1,
    startTime: '2024-01-21T23:25:00Z',
    endTime: '2024-01-22T07:05:00Z',
    duration: 7.67,
    deepSleep: 0.21,
    remSleep: 0.27,
    lightSleep: 0.52,
    wakeEvents: 2,
    sleepScore: 84,
    soundscapeUsed: 'meditation',
    dataSource: 'apple-health'
  }
]

// Mock Habits Data
export const mockHabits = [
  {
    id: 1,
    userId: 1,
    name: 'No screens 1 hour before bed',
    type: 'Evening Routine',
    frequency: 'Daily',
    completed: true,
    streak: 5,
    creationDate: '2024-01-15T00:00:00Z'
  },
  {
    id: 2,
    userId: 1,
    name: 'Read for 30 minutes before sleep',
    type: 'Relaxation',
    frequency: 'Daily',
    completed: true,
    streak: 3,
    creationDate: '2024-01-15T00:00:00Z'
  },
  {
    id: 3,
    userId: 1,
    name: 'Keep bedroom temperature at 68°F',
    type: 'Environment',
    frequency: 'Daily',
    completed: false,
    streak: 2,
    creationDate: '2024-01-15T00:00:00Z'
  },
  {
    id: 4,
    userId: 1,
    name: 'Meditation or deep breathing',
    type: 'Mindfulness',
    frequency: 'Daily',
    completed: true,
    streak: 7,
    creationDate: '2024-01-15T00:00:00Z'
  },
  {
    id: 5,
    userId: 1,
    name: 'Consistent bedtime within 30 minutes',
    type: 'Schedule',
    frequency: 'Daily',
    completed: false,
    streak: 1,
    creationDate: '2024-01-15T00:00:00Z'
  },
  {
    id: 6,
    userId: 1,
    name: 'Avoid caffeine after 2 PM',
    type: 'Diet',
    frequency: 'Daily',
    completed: true,
    streak: 4,
    creationDate: '2024-01-15T00:00:00Z'
  }
]

// Mock Soundscapes Data
export const mockSoundscapes = [
  {
    id: 1,
    name: 'Gentle Rain',
    type: 'Nature',
    category: 'nature',
    description: 'Soft rainfall with distant thunder',
    duration: '8 hours',
    icon: '🌧️',
    url: '/sounds/rain.mp3'
  },
  {
    id: 2,
    name: 'Ocean Waves',
    type: 'Nature',
    category: 'nature',
    description: 'Rhythmic waves on a peaceful shore',
    duration: '8 hours',
    icon: '🌊',
    url: '/sounds/ocean.mp3'
  },
  {
    id: 3,
    name: 'Forest Sounds',
    type: 'Nature',
    category: 'nature',
    description: 'Birds chirping in a tranquil forest',
    duration: '8 hours',
    icon: '🌲',
    url: '/sounds/forest.mp3'
  },
  {
    id: 4,
    name: 'White Noise',
    type: 'Ambient',
    category: 'ambient',
    description: 'Pure white noise for focus and calm',
    duration: '8 hours',
    icon: '⚪',
    url: '/sounds/white-noise.mp3'
  },
  {
    id: 5,
    name: 'Pink Noise',
    type: 'Ambient',
    category: 'ambient',
    description: 'Balanced frequency for deeper sleep',
    duration: '8 hours',
    icon: '🌸',
    url: '/sounds/pink-noise.mp3'
  },
  {
    id: 6,
    name: 'Brown Noise',
    type: 'Ambient',
    category: 'ambient',
    description: 'Deep, warm background sound',
    duration: '8 hours',
    icon: '🤎',
    url: '/sounds/brown-noise.mp3'
  },
  {
    id: 7,
    name: 'Delta Waves',
    type: 'Binaural',
    category: 'binaural',
    description: 'Binaural beats for deep sleep',
    duration: '8 hours',
    icon: '🧠',
    url: '/sounds/delta-waves.mp3'
  },
  {
    id: 8,
    name: 'Theta Relaxation',
    type: 'Binaural',
    category: 'binaural',
    description: 'Promotes deep relaxation and creativity',
    duration: '8 hours',
    icon: '✨',
    url: '/sounds/theta-waves.mp3'
  },
  {
    id: 9,
    name: 'Sleep Meditation',
    type: 'Guided',
    category: 'meditation',
    description: 'Guided meditation for peaceful sleep',
    duration: '30 minutes',
    icon: '🧘',
    url: '/sounds/sleep-meditation.mp3'
  },
  {
    id: 10,
    name: 'Body Scan',
    type: 'Guided',
    category: 'meditation',
    description: 'Progressive muscle relaxation',
    duration: '20 minutes',
    icon: '🕯️',
    url: '/sounds/body-scan.mp3'
  }
]