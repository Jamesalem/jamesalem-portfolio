'use client'

import { useState } from 'react'
import { systems } from '@/data/site'

export default function Systems() {
  const [open, setOpen] = useState(0)
  const { name, note, rows } = systems[open]

  return (
    <div className="systems">
      <fieldset>
        <legend>How three of my systems fit together</legend>
        <div className="switch">
          {systems.map((system, i) => (
            <label key={system.name}>
              <input
                type="radio"
                name="system"
                checked={open === i}
                onChange={() => setOpen(i)}
              />
              <span>{system.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <ol className="flow" aria-label={`Parts of ${name}, from top to bottom`}>
        {rows.map((row) => (
          <li key={row[0].part}>
            {row.map(({ part, tech }) => (
              <div key={part} className="part">
                <strong>{part}</strong>
                <span>{tech}</span>
              </div>
            ))}
          </li>
        ))}
      </ol>
      <p aria-live="polite">{note}</p>
    </div>
  )
}
