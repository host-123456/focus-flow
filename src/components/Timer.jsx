import { useState, useEffect, useRef } from 'react'

export default function Timer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState('focus')
  const [finished, setFinished] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          setIsRunning(false)
          setFinished(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  const toggleTimer = () => {
    if (finished) setFinished(false)
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setFinished(false)
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60)
  }

  const switchMode = (newMode) => {
    setMode(newMode)
    setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60)
    setIsRunning(false)
    setFinished(false)
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div className="timer">
      <h2>Pomodoro Timer</h2>
      <div className="mode-buttons">
        <button
          className={mode === 'focus' ? 'active' : ''}
          onClick={() => switchMode('focus')}
        >
          Focus
        </button>
        <button
          className={mode === 'break' ? 'active' : ''}
          onClick={() => switchMode('break')}
        >
          Break
        </button>
      </div>
      <div className="time-display" style={finished ? { color: '#e74c3c' } : {}}>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>
      {finished && (
        <div style={{ textAlign: 'center', color: '#e74c3c', fontWeight: 'bold', marginBottom: 10 }}>
          Time's up!
        </div>
      )}
      <div className="controls">
        <button onClick={toggleTimer}>
          {isRunning ? 'Pause' : finished ? 'Restart' : 'Start'}
        </button>
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  )
}
