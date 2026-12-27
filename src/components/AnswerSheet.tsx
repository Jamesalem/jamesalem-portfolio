'use client'

import Image from 'next/image'
import { useState } from 'react'
import { answers, site } from '@/data/site'
import portrait from '@/images/iyanuoluwa-akeju.webp'

export default function AnswerSheet() {
  const [chosen, setChosen] = useState('D')
  const note = answers.find((a) => a.letter === chosen)?.note

  return (
    <div className="sheet">
      <div className="sheet-head">
        <Image src={portrait} alt={site.name} priority sizes="132px" className="sheet-photo" />
        <dl>
          <div>
            <dt>Candidate</dt>
            <dd>{site.name}</dd>
          </div>
          <div>
            <dt>Subject</dt>
            <dd>Software</dd>
          </div>
        </dl>
      </div>
      <fieldset>
        <legend>Which of these is Iyanuoluwa?</legend>
        {answers.map(({ letter, label }) => (
          <label key={letter} className="option">
            <input
              type="radio"
              name="who"
              value={letter}
              checked={chosen === letter}
              onChange={() => setChosen(letter)}
            />
            <span className="bubble" aria-hidden="true">
              {letter}
            </span>
            {label}
          </label>
        ))}
      </fieldset>
      <p className="sheet-note" aria-live="polite">
        {note}
      </p>
    </div>
  )
}
