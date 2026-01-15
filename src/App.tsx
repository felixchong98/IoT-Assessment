import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [minutesInput, setMinutesInput] = useState<number>(0)
  const [secondsInput, setSecondsInput] = useState<number>(0)
  const [totalSeconds, setTotalSeconds] = useState<number>(0)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const [isPaused, setIsPaused] = useState<boolean>(false)
  const intervalRef = useRef<number | null>(null)

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (isRunning && !isPaused && totalSeconds > 0) {
      intervalRef.current = window.setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            if (intervalRef.current) {
              clearInterval(intervalRef.current)
            }
            setIsRunning(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, isPaused])

  const handleStart = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    const totalTime = minutesInput * 60 + secondsInput
    setTotalSeconds(totalTime)
    setIsRunning(true)
    setIsPaused(false)
  }

  const handlePauseResume = () => {
    if (!isRunning) return
    setIsPaused((prev) => !prev)
  }

  const handleReset = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    setMinutesInput(0)
    setSecondsInput(0)
    setTotalSeconds(0)
    setIsRunning(false)
    setIsPaused(false)
  }

  return (
    <div>
      <label>
        <input
          type="number"
          value={minutesInput}
          onChange={(e) => (Number(e.target.value)) > 0 ? setMinutesInput(Number(e.target.value) || 0) : setMinutesInput(0)}
        />
        Minutes
      </label>
      <label>
        <input
          type="number"
          value={secondsInput}
          onChange={(e) => (Number(e.target.value)) > 0 ? setSecondsInput(Number(e.target.value) || 0) : setSecondsInput(0)}
        />
        Seconds
      </label>
      <button onClick={handleStart}>START</button>
      <button onClick={handlePauseResume}>PAUSE / RESUME</button>
      <button onClick={handleReset}>RESET</button>
      <h1 data-testid="running-clock">{formatTime(totalSeconds)}</h1>
    </div>
  )
}

export default App
