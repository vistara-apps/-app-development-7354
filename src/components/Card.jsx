import React from 'react'

export function Card({ children, className = '', onClick, ...props }) {
  return (
    <div 
      className={`glass-morphism rounded-lg ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}