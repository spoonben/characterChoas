import React from 'react'

const D20Icon = ({ size = 24, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}
    >
      {/* Simplified d20 icosahedron shape */}
      <path
        d="M12 2L20 7V17L12 22L4 17V7L12 2Z"
        fill="#dc2626"
        stroke="#991b1b"
        strokeWidth="1.5"
      />
      <path
        d="M12 2L20 7L12 12L4 7L12 2Z"
        fill="rgba(0,0,0,0.2)"
      />
      <path
        d="M20 7L20 17L12 22L12 12L20 7Z"
        fill="rgba(0,0,0,0.2)"
      />
      <path
        d="M4 17L4 7L12 12L12 22L4 17Z"
        fill="rgba(0,0,0,0.2)"
      />
      {/* Number 20 in the center */}
      <text
        x="12"
        y="14"
        textAnchor="middle"
        fontSize="8"
        fill="white"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        20
      </text>
    </svg>
  )
}

export default D20Icon
