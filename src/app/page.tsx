import Image from 'next/image'
import AnswerSheet from '@/components/AnswerSheet'
import PracticeQuestion from '@/components/PracticeQuestion'
import {
  certificates,
  education,
  experience,
  nav,
  openSource,
  rules,
  site,
  skills,
} from '@/data/site'
import jamesalemLtd from '@/images/jamesalem-ltd.webp'
import swapnaija from '@/images/swapnaija.webp'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: 'Founder and Director',
  worksFor: { '@type': 'Organization', name: 'Jamesalem Ltd', url: site.company },
  sameAs: [site.linkedin, site.github],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
      />
      <a className="skip" href="#main">
        Skip to the content
      </a>

      <div className="hero">
        <header className="wrap top">
          <span className="top-name">{site.name}</span>
          <nav aria-label="Main">
            {nav.map(({ label, href }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </header>

        <main id="main" className="wrap hero-grid">
          <div className="hero-text">
            <h1>Iyanuoluwa Akeju</h1>
            <p className="lead">
              I’m the founder and director of Jamesalem Ltd, and the engineer behind CBTPracticon:
              online exams and practice for schools and tutorial centres.
            </p>
            <p className="actions">
              <a className="button" href="#cbtpracticon">
                See what I’m building
              </a>
              <a href={`mailto:${site.email}`}>Email me</a>
            </p>
          </div>
          <AnswerSheet />
        </main>
      </div>

      <section id="cbtpracticon" className="product">
        <div className="wrap product-grid">
          <div>
            <p className="opens">Opens 29 January 2027</p>
            <h2>CBTPracticon</h2>
            <p className="lead">
              A computer-based testing platform that helps schools, colleges and tutorial centres
              set, run and mark exams online.
            </p>
            <p>
              I designed and built it end to end: the web app, the mobile app, the server, the
              database and the AI services behind it. It belongs to Jamesalem Ltd.
            </p>
            <p className="actions">
              <a className="button" href={site.product}>
                Visit cbtpracticon.com
              </a>
            </p>
          </div>
          <figure>
            <PracticeQuestion />
            <figcaption>An example made for this page. Try it.</figcaption>
          </figure>
        </div>
        <div className="wrap">
          <h3 className="rules-title">Rules it is built on</h3>
          <ul className="rules">
            {rules.map(({ title, text }) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="wrap section">
        <h2>Websites I’ve built</h2>
        <div className="sites">
          <article className="site-main">
            <a href={site.company}>
              <Image
                src={jamesalemLtd}
                alt="The Jamesalem Ltd home page, headed “Software for the moments that count.”"
                sizes="(max-width: 800px) 100vw, 740px"
              />
            </a>
            <h3>
              <a href={site.company}>jamesalem.com</a>
            </h3>
            <p>
              The company site and its client area. Visitors send an enquiry or book a call, then sign
              in to follow it.
            </p>
          </article>
          <article>
            <a href="https://www.swapnaija.com">
              <Image
                src={swapnaija}
                alt="The SwapNaija home page"
                sizes="(max-width: 800px) 100vw, 420px"
              />
            </a>
            <h3>
              <a href="https://www.swapnaija.com">SwapNaija</a>
            </h3>
            <p>A business landing page built to load fast and turn visitors into enquiries.</p>
          </article>
          <article>
            <h3>Jamesalem Nigeria</h3>
            <p>The website for the Nigerian company, coming to jamesalem.ng.</p>
          </article>
          <article>
            <h3>EduCare</h3>
            <p>
              A website for an education service. The code is private, and I can walk you through it.
            </p>
          </article>
        </div>
      </section>

      <section className="open">
        <div className="wrap section">
          <h2>Open source, with the code to read</h2>
          <ul className="repos">
            {openSource.map(({ name, text, stack, code, demo }) => (
              <li key={name}>
                <h3>{name}</h3>
                <div>
                  <p>{text}</p>
                  <p className="stack">{stack}</p>
                </div>
                <p className="repo-links">
                  <a href={code} aria-label={`${name} code on GitHub`}>
                    Code
                  </a>
                  {demo && (
                    <a href={demo} aria-label={`${name} demo`}>
                      Demo
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="experience" className="wrap section">
        <h2>More than five years of building software</h2>
        <ol className="jobs">
          {experience.map(({ role, place, dates, text }) => (
            <li key={place}>
              <p className="dates">{dates}</p>
              <div>
                <h3>{role}</h3>
                <p className="place">{place}</p>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="record">
          <div>
            <h3>What I work with</h3>
            <dl>
              {skills.map(({ area, list }) => (
                <div key={area}>
                  <dt>{area}</dt>
                  <dd>{list}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>Education</h3>
            <dl>
              {education.map(({ title, detail }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>Certificates</h3>
            <dl>
              {certificates.map(({ title, detail }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Exams for your school, or software for your organisation?</h2>
          <p className="lead">Tell me what you need, or write to me about a partnership.</p>
          <p>
            <a className="email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <ul className="links">
            <li>
              <a href={`${site.company}/book`}>Book a call</a>
            </li>
            <li>
              <a href={site.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a href={site.github}>GitHub</a>
            </li>
          </ul>
          <p className="legal">© 2026 Iyanuoluwa Akeju</p>
        </div>
      </footer>
    </>
  )
}
