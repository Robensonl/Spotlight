'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Renders `text` letter by letter (typewriter effect).
 * - Plays automatically on mount.
 * - Replays automatically every 60 seconds.
 * - Shows a blinking cursor while typing; cursor fades out when done.
 */
export function TypewriterText({ text, speed = 38, interval = 60000, className = '', as: Tag = 'span' }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const typeTimerRef = useRef(null)
  const repeatTimerRef = useRef(null)
  const indexRef = useRef(0)

  function start() {
    clearInterval(typeTimerRef.current)
    indexRef.current = 0
    setDisplayed('')
    setDone(false)

    typeTimerRef.current = setInterval(() => {
      indexRef.current += 1
      setDisplayed(text.slice(0, indexRef.current))
      if (indexRef.current >= text.length) {
        clearInterval(typeTimerRef.current)
        setDone(true)
      }
    }, speed)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayed(text)
      setDone(true)
      return
    }

    // Play on mount
    start()

    // Replay every `interval` ms (default 60 s)
    repeatTimerRef.current = setInterval(() => {
      start()
    }, interval)

    return () => {
      clearInterval(typeTimerRef.current)
      clearInterval(repeatTimerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, interval])

  return (
    <Tag className={className}>
      {displayed}
      <span
        aria-hidden="true"
        className={`ml-0.5 inline-block w-[2px] translate-y-[2px] rounded-sm bg-teal-500 align-middle transition-opacity duration-500 ${
          done ? 'opacity-0' : 'animate-[blink_0.75s_step-end_infinite]'
        }`}
        style={{ height: '1em' }}
      />
    </Tag>
  )
}
