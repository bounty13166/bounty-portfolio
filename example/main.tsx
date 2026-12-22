import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'

// Simulate three network speeds. The result should follow the last click,
// even when earlier requests finish later.
const options = [
  { name: 'Amber', color: '#ff994d', ms: 1500 },
  { name: 'Mint', color: '#6ee6b8', ms: 600 },
  { name: 'Sky', color: '#8cc6ff', ms: 150 },
] as const
type Choice = (typeof options)[number]

function PaletteDemo() {
  const [selected, setSelected] = useState<Choice | null>(null)
  const [pending, setPending] = useState<Choice | null>(null)
  const latest = useRef(0)

  useEffect(() => () => { latest.current++ }, [])

  async function choose(choice: Choice) {
    const request = ++latest.current
    setPending(choice)
    await new Promise<void>(resolve => window.setTimeout(resolve, choice.ms))
    if (request !== latest.current) return
    setSelected(choice)
    setPending(null)
  }

  return (
    <main>
      <p>BOUNTY / REACT + TYPESCRIPT</p>
      <h1>Last click wins</h1>
      <p>Try Amber, then immediately pick Sky. The slower result should never replace Sky.</p>
      <div role="group" aria-label="Choose a color">
        {options.map(choice => (
          <button key={choice.name} onClick={() => choose(choice)}
            aria-pressed={(pending ?? selected) === choice}>
            {choice.name} <small>{choice.ms} ms</small>
          </button>
        ))}
      </div>
      <output style={{ background: selected?.color }}>
        {pending ? 'Loading ' + pending.name + '…' : selected?.name ?? 'Choose a color'}
      </output>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<PaletteDemo />)
