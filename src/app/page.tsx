import Image from 'next/image'
import Systems from '@/components/Systems'
import { certificates, experience, nav, openSource, services, site } from '@/data/site'
import portrait from '@/images/iyanuoluwa-akeju.webp'
import jamesalemLtd from '@/images/jamesalem-ltd.webp'
import swapnaija from '@/images/swapnaija.webp'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: 'Full-stack and AI engineer, founder',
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

      <main id="main">
        <div className="wrap hero">
          <div>
            <Image
              src={portrait}
              alt="Portrait of Iyanuoluwa Akeju"
              className="portrait"
              priority
              unoptimized
            />
            <h1>Iyanuoluwa Akeju</h1>
            <p className="role">
              Full-stack and AI engineer.
              <br />
              Founder of Jamesalem Ltd.
            </p>
            <p className="lead">
              I design, build and run web apps, mobile apps and AI systems, from the first screen to
              the servers behind it.
            </p>
            <p className="actions">
              <a className="button" href="#work">
                See my work
              </a>
              <a href={`mailto:${site.email}`}>Email me</a>
              <a href={site.linkedin}>LinkedIn</a>
            </p>
          </div>
          <Systems />
        </div>

        <section className="wrap services" aria-label="What I do">
          {services.map(({ title, text, tools }) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
              <p className="tools">{tools}</p>
            </div>
          ))}
        </section>

        <section id="work" className="work">
          <div className="wrap section">
            <h2>Selected work</h2>
            <article className="feature">
              <a className="feature-mark" href={site.product}>
                <Image src="/cbtpracticon.svg" alt="CBTPracticon" width={498} height={150} />
              </a>
              <div>
                <p className="kind">Product, opens 29 January 2027</p>
                <h3>
                  <a href={site.product}>CBTPracticon</a>
                </h3>
                <p>
                  An online testing platform where people set, sit and mark exams in one place. I
                  designed and built all of it: the web and mobile apps, the server, the database
                  and the AI services. It belongs to Jamesalem Ltd.
                </p>
              </div>
            </article>
            <div className="projects">
              <article>
                <a href="https://www.swapnaija.com">
                  <Image
                    src={swapnaija}
                    alt="The SwapNaija home page"
                    sizes="(max-width: 700px) 100vw, 580px"
                  />
                </a>
                <p className="kind">Client website</p>
                <h3>
                  <a href="https://www.swapnaija.com">SwapNaija</a>
                </h3>
                <p>A landing page built to load fast and turn visitors into enquiries.</p>
              </article>
              <article>
                <a href={site.company}>
                  <Image
                    src={jamesalemLtd}
                    alt="The Jamesalem Ltd home page"
                    sizes="(max-width: 700px) 100vw, 580px"
                  />
                </a>
                <p className="kind">Company website and client area</p>
                <h3>
                  <a href={site.company}>jamesalem.com</a>
                </h3>
                <p>Visitors send an enquiry or book a call, then sign in to follow it.</p>
              </article>
              <article>
                <p className="kind">Website</p>
                <h3>EduCare</h3>
                <p>
                  A site for a tutoring service. The code is private, and I can walk you through it.
                </p>
              </article>
              <article>
                <p className="kind">Company website, coming soon</p>
                <h3>Jamesalem Nigeria</h3>
                <p>The Nigerian company’s site, which will open at jamesalem.ng.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="open-source" className="wrap section">
          <h2>Open source</h2>
          <ul className="repos">
            {openSource.map(({ name, text, stack, code, demo }) => (
              <li key={name}>
                <h3>{name}</h3>
                <div>
                  <p>{text}</p>
                  <p className="tools">{stack}</p>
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
        </section>

        <section id="experience" className="work">
          <div className="wrap section">
            <h2>Experience</h2>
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
              <li>
                <p className="dates">Certificates</p>
                <dl>
                  {certificates.map(({ title, detail }) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            </ol>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Have software to build?</h2>
          <p className="lead">Tell me what you need, or ask me about my work.</p>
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
