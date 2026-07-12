import React from 'react'

const sizeMap = {
  xs: 'h-3 w-3 border',
  sm: 'h-4 w-4 border',
  md: 'h-5 w-5 border-2',
  lg: 'h-6 w-6 border-2',
}

const Spinner = ({ size = 'md', className = '' }) => {
  const dimension = sizeMap[size] ?? sizeMap.sm

  return (
    <span>
    <span
      role="status"
      className={`
        inline-block shrink-0 rounded-full
        border-current border-t-transparent
        animate-spin
        ${dimension}
        ${className}
      `.trim()}
    />
    <span className='sr-only'>
        Loading...
    </span>
    </span>
  )
}

export default Spinner