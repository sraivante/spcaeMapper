import { useState, useEffect, useRef, useCallback } from 'react'

export default function useGeolocation() {
  const [position, setPosition] = useState(null)
  const [error, setError] = useState(null)
  const [tracking, setTracking] = useState(false)
  const [trail, setTrail] = useState([])
  const watchRef = useRef(null)

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser')
      return
    }
    setTrail([])
    setTracking(true)

    watchRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const point = { latitude: pos.coords.latitude, longitude: pos.coords.longitude }
        setPosition(point)
        setTrail(prev => [...prev, point])
        setError(null)
      },
      (err) => setError(err.message),
      { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 }
    )
  }, [])

  const stopTracking = useCallback(() => {
    if (watchRef.current !== null) {
      navigator.geolocation.clearWatch(watchRef.current)
      watchRef.current = null
    }
    setTracking(false)
  }, [])

  const getCurrentPosition = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation not supported'))
        return
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const point = { latitude: pos.coords.latitude, longitude: pos.coords.longitude }
          setPosition(point)
          resolve(point)
        },
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000 }
      )
    })
  }, [])

  useEffect(() => {
    return () => {
      if (watchRef.current !== null) {
        navigator.geolocation.clearWatch(watchRef.current)
      }
    }
  }, [])

  return { position, error, tracking, trail, startTracking, stopTracking, getCurrentPosition }
}
