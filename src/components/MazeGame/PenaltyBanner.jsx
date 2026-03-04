import { useEffect, useState } from 'react'
import './PenaltyBanner.css'

// Fake countdown rendered inside announcement for the fakeCountdown prank
const FakeCountdown = () => {
  const [n, setN] = useState(3)
  useEffect(() => {
    if (n <= 0) return
    const t = setTimeout(() => setN(n - 1), 800)
    return () => clearTimeout(t)
  }, [n])
  return (
    <span className='penalty-countdown'>
      {n > 0 ? n : 'BOOM💥'}
    </span>
  )
}

export const PenaltyBanner = ({ announcement, activeEffects }) => {
  return (
    <>
      {/* ── Big announcement popup ── */}
      {announcement && (
        <div
          className={`penalty-popup${
            announcement.isPrank
              ? ' penalty-popup--prank'
              : ' penalty-popup--malus'
          }`}
        >
          <div className='penalty-popup__inner'>
            <p className='penalty-popup__label'>{announcement.label}</p>
            <p className='penalty-popup__msg'>
              {announcement.msg.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
            {announcement.label.includes('AUTODESTRUCTION') && (
              <FakeCountdown />
            )}
          </div>
        </div>
      )}

      {/* ── Active permanent effect badges ── */}
      {activeEffects.length > 0 && (
        <div className='penalty-active-list'>
          {activeEffects.map(e => (
            <span key={e.id} className='penalty-badge'>
              {e.label}
            </span>
          ))}
        </div>
      )}
    </>
  )
}
