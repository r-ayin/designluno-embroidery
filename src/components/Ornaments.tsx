import { useEffect } from 'react'
import { boot } from '../lib'

export function useBoot() {
  useEffect(() => {
    boot()
  }, [])
}

export function Star({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c.6 5.6 1.4 8.4 2.6 9.4 1.2 1 4.3 1.9 9.4 2.6-5.1.7-8.2 1.6-9.4 2.6-1.2 1-2 3.8-2.6 9.4-.6-5.6-1.4-8.4-2.6-9.4C8.2 13.6 5.1 12.7 0 12c5.1-.7 8.2-1.6 9.4-2.6C10.6 8.4 11.4 5.6 12 0z"
        fill="currentColor"
      />
    </svg>
  )
}

/** 编织盘结绳饰（参考图中的蓝/黄/粉绳结） */
export function CordKnot({ color = 'var(--thread-gold)' }: { color?: string }) {
  return (
    <svg className="cord" viewBox="0 0 76 36" aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="5.5" strokeLinecap="round">
        <path d="M26 18c-9-10-20-8-20 0s11 10 20 0z" />
        <path d="M50 18c9-10 20-8 20 0s-11 10-20 0z" />
        <path d="M38 18c-6 6-6 14 0 14s6-8 0-14z" />
        <path d="M38 18c6-6 6-14 0-14s-6 8 0 14z" />
      </g>
      <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 4">
        <path d="M26 18c-9-10-20-8-20 0s11 10 20 0z" />
        <path d="M50 18c9-10 20-8 20 0s-11 10-20 0z" />
      </g>
      <rect x="33" y="4" width="10" height="28" rx="3" fill={color} />
      <rect x="33" y="4" width="10" height="28" rx="3" fill="rgba(255,255,255,.28)" />
    </svg>
  )
}

/** 御守轮廓的缝线框（SVG 针脚路径，可做走线动画） */
export function StitchFrame({
  radius = 20,
  inset = 10,
  color = 'currentColor',
  className = '',
}: {
  radius?: number
  inset?: number
  color?: string
  className?: string
}) {
  return (
    <svg className={`stitch-frame ${className}`} aria-hidden="true" preserveAspectRatio="none">
      <rect
        className="stitch-path"
        x={inset}
        y={inset}
        width={`calc(100% - ${inset * 2}px)`}
        height={`calc(100% - ${inset * 2}px)`}
        rx={Math.max(0, radius - inset)}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="9 7"
      />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="logo-mark" aria-hidden="true">
      lunö
    </span>
  )
}
