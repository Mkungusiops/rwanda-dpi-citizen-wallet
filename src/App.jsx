import { useEffect, useRef } from 'react'
import bodyHtml from './body.html?raw'

/**
 * Rwanda DPI 2.0 — Citizen Wallet
 *
 * The original prototype is a self-contained mobile UI built with vanilla
 * HTML/CSS/JS. To preserve every page, animation, and visualization exactly
 * as designed, we mount the markup via dangerouslySetInnerHTML and run the
 * original imperative script (which exposes onclick handlers like nav(),
 * goBack(), kp(), etc. on window) after the DOM is in place.
 *
 * All pages included:
 *   • Splash      • Login (biometric + PIN)   • Home / Citizen Wallet
 *   • Identity    • BISE Scores (radar + history)
 *   • Wallet      • Marketplace               • Credentials
 *   • AI Advisor  • Government Dashboard      • rSWITCH network
 */
export default function App() {
  const mounted = useRef(false)

  useEffect(() => {
    if (mounted.current) return
    mounted.current = true

    // Load the original app script as a classic (non-module) script so its
    // top-level function declarations become globals available to inline
    // onclick="..." handlers in the markup.
    const s = document.createElement('script')
    s.src = `${import.meta.env.BASE_URL}app.js`
    s.async = false
    document.body.appendChild(s)

    return () => {
      document.body.removeChild(s)
    }
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
}
