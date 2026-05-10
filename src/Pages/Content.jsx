import React, { useContext } from 'react'
import { ThemeContext } from '../Contexts/ThemeContext'

const Content = () => {
    const [theme, isLightMode] = useContext(ThemeContext);

    const cardStyle = {
    backgroundColor: isLightMode ? 'white' : '#444',
    color: isLightMode ? '#333' : '#fff',
    border: `1px solid ${isLightMode ? '#ccc' : '#666'}`,
    borderRadius: '8px',
    padding: '20px',
    margin: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'

    }
  return (
     <div style={{ padding: '20px' }}>
      <div style={cardStyle}>
        <h2>Current Theme: {theme.toUpperCase()}</h2>
        <p>This content adapts to the theme automatically!</p>
        <p>No prop drilling needed - Context handles everything.</p>
      </div>
    </div>
  )
}

export default Content