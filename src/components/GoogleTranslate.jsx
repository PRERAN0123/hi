import React from 'react'

const GoogleTranslate = () => {
  return (
    <div 
      id="google_translate_element"
      style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        zIndex: 1000,
        backgroundColor: 'white',
        padding: '5px',
        borderRadius: '5px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      }}
    ></div>
  )
}

export default GoogleTranslate
