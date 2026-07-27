import { useEffect, useState } from 'react'

// Event kickoff — set ~5 weeks out from a fixed reference so the
// countdown always shows a believable "weeks away" state on first load.
export const EVENT_DATE = new Date('2026-09-12T09:00:00')

function getParts(target) {
  const diff = Math.max(0, target.getTime() - Date.now())
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds, done: diff === 0 }
}

export default function useCountdown(target = EVENT_DATE) {
  const [parts, setParts] = useState(() => getParts(target))

  useEffect(() => {
    const id = setInterval(() => setParts(getParts(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return parts
}
