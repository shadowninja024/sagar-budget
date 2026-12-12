'use client'

import { useEffect } from 'react'

export function SoundEffects() {
  useEffect(() => {
    let ctx: AudioContext | undefined

    const play = (e: MouseEvent) => {
      if (!(e.target as Element).closest('button, a')) return
      ctx ??= new AudioContext()
      void ctx.resume()
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.frequency.setValueAtTime(600, now)
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.08)
      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12)
      osc.connect(gain).connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.12)
    }

    document.addEventListener('click', play, true)
    return () => document.removeEventListener('click', play, true)
  }, [])

  return null
}
