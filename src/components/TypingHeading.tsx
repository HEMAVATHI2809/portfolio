import { useEffect, useState } from 'react'

const fullText = 'Hi, I am Hemavathi'
const typeMs = 120
const deleteMs = 80
const pauseAfterType = 2000
const pauseAfterDelete = 600

export function TypingHeading() {
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (prefersReduced) {
      setText(fullText)
      return
    }

    let timeoutId: ReturnType<typeof setTimeout>

    if (!isDeleting) {
      if (text.length < fullText.length) {
        timeoutId = setTimeout(() => setText(fullText.slice(0, text.length + 1)), typeMs)
      } else {
        timeoutId = setTimeout(() => setIsDeleting(true), pauseAfterType)
      }
    } else {
      if (text.length > 0) {
        timeoutId = setTimeout(() => setText(fullText.slice(0, text.length - 1)), deleteMs)
      } else {
        setIsDeleting(false)
        timeoutId = setTimeout(() => setText(''), pauseAfterDelete)
      }
    }

    return () => clearTimeout(timeoutId)
  }, [text, isDeleting])

  return (
    <h1 className="font-heading min-h-[1.2em] text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
      <span className="text-slate-800 dark:text-slate-200"> </span>
      <span
        className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-300 dark:to-indigo-300"
        style={{
          textShadow: '0 0 40px rgba(34, 211, 238, 0.25), 0 0 80px rgba(56, 189, 248, 0.15)',
        }}
      >
        {text}
      </span>
      <span
        className="inline-block w-0.5 animate-blink bg-cyan-500 align-baseline"
        aria-hidden="true"
      />
    </h1>
  )
}
