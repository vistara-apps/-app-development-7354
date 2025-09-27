import React from 'react'

const variants = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-600 hover:bg-gray-700 text-white',
  outline: 'border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white bg-transparent',
  destructive: 'bg-red-600 hover:bg-red-700 text-white',
  icon: 'bg-transparent hover:bg-white/10 text-gray-400 hover:text-white',
}

const sizes = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'p-3',
  xl: 'p-4',
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center rounded-lg font-medium 
        transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}