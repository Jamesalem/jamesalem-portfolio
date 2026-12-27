'use client'

import { useState } from 'react'

const options = [
  { letter: 'A', label: '£4' },
  { letter: 'B', label: '£6' },
  { letter: 'C', label: '£20' },
  { letter: 'D', label: '£26' },
]
const correct = 'B'

export default function PracticeQuestion() {
  const [chosen, setChosen] = useState<string | null>(null)

  return (
    <div className="practice">
      <p className="practice-top">
        <span>Mathematics</span>
        <span>Profit and loss</span>
      </p>
      <fieldset>
        <legend>
          A shop buys 40 pens for £20 and sells every pen for 65p. How much profit does it make?
        </legend>
        {options.map(({ letter, label }) => (
          <label
            key={letter}
            className="choice"
            data-state={
              chosen && letter === correct ? 'right' : chosen === letter ? 'wrong' : undefined
            }
          >
            <input
              type="radio"
              name="practice"
              value={letter}
              checked={chosen === letter}
              onChange={() => setChosen(letter)}
            />
            <span className="choice-letter" aria-hidden="true">
              {letter}
            </span>
            {label}
          </label>
        ))}
      </fieldset>
      <p className="practice-result" aria-live="polite">
        {chosen === null
          ? 'Choose an answer to see it marked.'
          : `${chosen === correct ? 'Correct.' : 'Not quite. The answer is £6.'} 40 pens at 65p bring in £26, and £26 less the £20 cost leaves £6.`}
      </p>
    </div>
  )
}
