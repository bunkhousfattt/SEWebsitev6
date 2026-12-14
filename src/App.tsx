import { useEffect, useState } from "react"
import AboutPage from "./AboutPage"
import AdultTrips from "./AdultTrips"
import ContactPage from "./ContactPage"
import HeroVideo from "./HeroVideo"
import { type ActivePage, SiteFooter, SiteHeader } from "./SiteChrome"
import YouthTrips from "./YouthTrips"

const assets = `${import.meta.env.BASE_URL}assets`

const heroMedia = {
  video: `${assets}/videos/hero-home-coast.mp4`,
  poster: `${assets}/videos/hero-home-coast-poster.jpg`,
}

const images = {
  mission: `${assets}/real/field-learning.jpg`,
  community: `${assets}/real/expedition-forest.jpg`,
  innovation: `${assets}/real/sf-bay-innovation.jpg`,
  environment: `${assets}/real/mountain-hikers.jpg`,
  marine: `${assets}/real/galapagos-turtle.jpg`,
  cuba: `${assets}/real/cuba-street.jpg`,
  channelIslands: `${assets}/about/sea-kayaking-unsplash.jpg`,
  alumni: `${assets}/real/rachel-alumni-interview.avif`,
}

const icons = {
  arrowDark: `${assets}/0488b.svg`,
  arrowLight: `${assets}/87f08.svg`,
  users: `${assets}/3c68a.svg`,
  lightbulb: `${assets}/2f469.svg`,
  leaf: `${assets}/eb571.svg`,
  shield: `${assets}/a39f1.svg`,
  graduation: `${assets}/05635.svg`,
  diamond: `${assets}/e7315.svg`,
  play: `${assets}/c775c.svg`,
}

type ButtonLinkProps = {
  children: React.ReactNode
  light?: boolean
  outline?: boolean
  external?: boolean
  href: string
}

function ButtonLink({
  children,
  light,
  outline,
  external,
  href,
}: ButtonLinkProps) {
  return (
    <a
      className={`button ${light ? "button-light" : ""} ${
        outline ? "button-outline" : ""
      }`}
      href={href}
      rel={external ? "noopener noreferrer" : undefined}
      target={external ? "_blank" : undefined}
    >
      <span>{children}</span>
      <img
        alt=""
        aria-hidden="true"
        src={light || outline ? icons.arrowDark : icons.arrowLight}
      />
    </a>
  )
}

const themes = [
  {
    title: "Community",
    image: images.community,
    alt: "Students and mentors walking together along a wooded trail",
    icon: icons.users,
    text: "Interdisciplinary in nature, big picture in thought, and ambitious in scope. For students who wish to innovate socially, create change, and make a difference in their world.",
  },
  {
    title: "Innovation",
    image: images.innovation,
    alt: "Golden Gate Bridge rising above coastal fog in the San Francisco Bay Area",
    icon: icons.lightbulb,
    text: "Learn innovation, entrepreneurship, and leadership in the thriving hubs of the San Francisco Bay Area and New England Boston Region.",
  },
  {
    title: "Environment",
    image: images.environment,
    alt: "Travelers hiking through a lush forested mountain trail",
    icon: icons.leaf,
    text: "Providing students the rich and rewarding experience of doing field work that matters alongside active conservationists.",
  },
]

const pillars = [
  {
    title: "Safety",
    icon: icons.shield,
    text: "Safety and security are at the forefront of all SE decisions, from program location to design components and content providers. They are an integral part of our programs and operations.",
  },
  {
    title: "Network",
    icon: icons.users,
    text: "Join a thriving network of educators, students, and professionals. Stay connected through alumni events and keep up with the latest initiatives and programs.",
  },
  {
    title: "Professionalism",
    icon: icons.graduation,
    text: "Academically rigorous programs build the skills to be collaborative, communicative, and competitive in an increasingly globalized world.",
  },
  {
    title: "Unique",
    icon: icons.diamond,
    text: "Meet and work with researchers, scientists, and social entrepreneurs in their fields. Gain hands-on, real-life experience that is transferable to the future.",
  },
]

function LandingPage() {
  return (
    <>
      <section className="hero">
        <HeroVideo poster={heroMedia.poster} src={heroMedia.video} />
        <div className="hero-shade" />
        <div className="hero-inner container">
          <div className="hero-content">
            <p className="eyebrow eyebrow-on-dark">Scholastic Expeditions</p>
            <h1>Beyond the classroom.</h1>
            <p className="hero-description">
              Exceptional learning opportunities for students of all ages.
            </p>
            <div className="button-row">
              <ButtonLink light href="#youth-trips">
                Explore Youth Programs
              </ButtonLink>
              <ButtonLink light href="#adult-trips">
                Explore Adult Programs
              </ButtonLink>
            </div>
          </div>
          <p className="photo-caption">
            Active learning. Real-world experience.
          </p>
        </div>
      </section>

      <section className="section-band" id="about">
        <div className="split-section mission container">
          <img
            alt="Students and field educators in sun hats observing wildlife in a lush green forest"
            className="feature-image"
            src={images.mission}
          />
          <div className="section-copy">
            <p className="eyebrow">At the forefront of education</p>
            <h2>Active learning. In the field.</h2>
            <p>
              Through our programs, students engage in active learning and hone
              skills in the field alongside distinguished professionals,
              dedicated educators, and like-minded peers.
            </p>
            <div className="button-row">
              <ButtonLink href="#contact-page">Join a Program</ButtonLink>
              <ButtonLink outline href="#contact-page">
                Lead a Program
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band section-band-tight-top" id="programs">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Explore programs</p>
            <h2>A world of ways to learn.</h2>
          </div>
          <div className="theme-grid">
            {themes.map((theme) => (
              <article className="theme-card" key={theme.title}>
                <img alt={theme.alt} className="theme-photo" src={theme.image} />
                <span className="icon-box">
                  <img alt="" aria-hidden="true" src={theme.icon} />
                </span>
                <h3>{theme.title}</h3>
                <p>{theme.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="container">
          <p className="eyebrow eyebrow-green-on-dark">
            Education cultivated for the school of modern thought
          </p>
          <h2>
            Discover your passion, pique your curiosity, fuel your imagination,
            and engage critical thinking.
          </h2>
        </div>
      </section>

      <section className="section-band">
        <div className="split-section marine container">
          <img
            alt="A sea turtle gliding underwater through clear blue coastal water"
            className="feature-image"
            src={images.marine}
          />
          <div className="section-copy">
            <p className="eyebrow">Endangered species</p>
            <h2>Protect wildlife. Learn through conservation.</h2>
            <p>
              Explore Costa Rica&apos;s extraordinary biodiversity while
              learning directly from conservationists working to protect
              endangered species and their habitats.
            </p>
            <ButtonLink
              external
              href="https://scholasticexpeditions.org/discover/trip/6yw9rqeygf52qz2apn5sqkl6vyx2t7a"
            >
              Explore the Expedition
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-band section-band-tight-top">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Learning through experience</p>
            <h2>Explore in the field.</h2>
          </div>
          <div className="destination-grid">
            <article className="destination-card">
              <img
                alt="Historic colorful street in Cuba with residents and a Cuban flag overhead"
                src={images.cuba}
              />
              <div>
                <p className="eyebrow eyebrow-green">Community</p>
                <h3>Cuba</h3>
                <p>
                  Walk historic neighborhoods, meet local artists and educators,
                  and examine how history, civic life, and community resilience
                  intersect across Cuba.
                </p>
              </div>
            </article>
            <article className="destination-card">
              <img
                alt="Two travelers sea kayaking across clear turquoise coastal water"
                src={images.channelIslands}
              />
              <div>
                <p className="eyebrow eyebrow-green">Marine science</p>
                <h3>Santa Barbara Channel Islands</h3>
                <p>
                  Explore the Santa Barbara Channel Islands with us and discover
                  the ecological richness of a region often called the “American
                  Galapagos.”
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-band section-bordered-top">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Featured alumni</p>
            <h2>Meet Rachel.</h2>
          </div>
          <article className="video-feature-card">
            <div className="video-feature-preview">
              <img
                alt="Rachel celebrating graduation with fellow alumni"
                src={images.alumni}
              />
              <span className="video-feature-label">Video Interview</span>
              <a
                aria-label="Play Rachel's alumni video on YouTube"
                className="video-feature-play"
                href="https://www.youtube.com/watch?v=chZNDM0-fl8"
                rel="noopener noreferrer"
                target="_blank"
              >
                <img alt="" aria-hidden="true" src={icons.play} />
              </a>
            </div>
            <div className="video-feature-copy">
              <p className="eyebrow">Featured Alumni · Costa Rica</p>
              <h3>Hear From Alumni About The Return</h3>
              <p>
                Meet Rachel, our featured alumni voice. Watch her short video
                interview to see how SE programs shape curiosity, confidence,
                and your future in meaningful ways.
              </p>
              <a
                className="inline-action-link"
                href="https://www.youtube.com/watch?v=chZNDM0-fl8"
                rel="noopener noreferrer"
                target="_blank"
              >
                Watch Rachel&apos;s alumni video interview →
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section-band section-bordered-top">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Our approach</p>
            <h2>The foundations of every expedition.</h2>
          </div>
          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <article key={pillar.title}>
                <span className="icon-box">
                  <img alt="" aria-hidden="true" src={pillar.icon} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="invitation">
        <div className="invitation-inner container">
          <div>
            <p className="eyebrow">Scholastic Expeditions</p>
            <h2>Beyond the classroom.</h2>
          </div>
          <div className="button-row">
            <ButtonLink href="#contact-page">Join a Program</ButtonLink>
            <ButtonLink outline href="#contact-page">
              Lead a Program
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

const ROUTE_TITLES: Record<string, string> = {
  "#home": "Scholastic Expeditions — Beyond the Classroom",
  "#about-page": "About | Scholastic Expeditions",
  "#youth-trips": "Youth Trips | Scholastic Expeditions",
  "#adult-trips": "Adult Trips | Scholastic Expeditions",
  "#contact-page": "Contact | Scholastic Expeditions",
}

const ROUTE_ACTIVE: Record<string, ActivePage> = {
  "#home": "home",
  "#about-page": "about",
  "#youth-trips": "youth",
  "#adult-trips": "adult",
  "#contact-page": "contact",
}

function getPageRoute(hash: string): string {
  if (
    hash === "#about-page" ||
    hash === "#youth-trips" ||
    hash === "#adult-trips" ||
    hash === "#contact-page"
  ) {
    return hash
  }
  return "#home"
}

export default function App() {
  const [route, setRoute] = useState(() => getPageRoute(window.location.hash))

  useEffect(() => {
    const handleRouteChange = () => {
      const hash = window.location.hash
      if (
        hash === "#about-page" ||
        hash === "#youth-trips" ||
        hash === "#adult-trips" ||
        hash === "#contact-page" ||
        hash === "#home" ||
        hash === ""
      ) {
        setRoute(getPageRoute(hash))
      }
    }

    window.addEventListener("hashchange", handleRouteChange)
    return () => window.removeEventListener("hashchange", handleRouteChange)
  }, [])

  useEffect(() => {
    document.title = ROUTE_TITLES[route] ?? ROUTE_TITLES["#home"]
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior })
  }, [route])

  const activePage = ROUTE_ACTIVE[route] ?? "home"

  return (
    <div className="site-shell">
      <SiteHeader active={activePage} />
      <main
        className={`site-main ${
          route === "#about-page"
            ? "about-page"
            : route === "#youth-trips"
              ? "trips-page"
              : route === "#adult-trips"
                ? "trips-page adult-page"
                : route === "#contact-page"
                  ? "contact-page"
                  : "home-page"
        }`}
        id="main-content"
      >
        {route === "#about-page" ? (
          <AboutPage />
        ) : route === "#youth-trips" ? (
          <YouthTrips />
        ) : route === "#adult-trips" ? (
          <AdultTrips />
        ) : route === "#contact-page" ? (
          <ContactPage />
        ) : (
          <LandingPage />
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
