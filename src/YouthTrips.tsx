import { useMemo, useState } from "react"
import HeroVideo from "./HeroVideo"

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`

const heroMedia = {
  video: asset("videos/hero-youth-forest.mp4"),
  poster: asset("videos/hero-youth-forest-poster.jpg"),
}

const images = {
  costaRica: asset("real/galapagos-turtle.jpg"),
  caribbean: asset("real/beach-travelers.jpg"),
  epicCostaRica: asset("real/costa-rica-volcano.jpg"),
  santaRosa: asset("about/coastal-learning-unsplash.jpg"),
  catalina: asset("real/galapagos-sealion.jpg"),
  alumniInterview: asset("real/rachel-alumni-interview.avif"),
}

const icons = {
  shield: asset("24486.svg"),
  users: asset("323ae.svg"),
  star: asset("6bece.svg"),
  diamond: asset("eb378.svg"),
  play: asset("c775c.svg"),
}

type Program = {
  title: string
  theme: "Environment" | "Innovation" | "Community" | "Marine Science"
  duration: string
  durationDays: number
  grades: string
  departure: string
  departureOrder: number
  popularityRank: number
  image: string
  alt: string
  url: string
}

const programs: Program[] = [
  {
    title: "Costa Rica Endangered Species Expedition",
    theme: "Environment",
    duration: "9 Days",
    durationDays: 9,
    grades: "Grades 9–12",
    departure: "July 2027",
    departureOrder: 202707,
    popularityRank: 1,
    image: images.costaRica,
    alt: "A sea turtle gliding underwater through clear coastal water",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqeygf52qz2apn5sqkl6vyx2t7a",
  },
  {
    title: "Costa Rica Caribbean Adventure",
    theme: "Marine Science",
    duration: "11 Days",
    durationDays: 11,
    grades: "Grades 8–12",
    departure: "June 2027",
    departureOrder: 202706,
    popularityRank: 2,
    image: images.caribbean,
    alt: "Young travelers walking onto a palm-lined tropical beach",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqeygfp2qz2apse3sx7unu8y35a",
  },
  {
    title: "The Epic Expedition: Costa Rica",
    theme: "Environment",
    duration: "8 Days",
    durationDays: 8,
    grades: "Grades 9–12",
    departure: "April 2027",
    departureOrder: 202704,
    popularityRank: 3,
    image: images.epicCostaRica,
    alt: "Lush rainforest canopy below a volcanic peak in Costa Rica",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqeybfrzqz2a6bjwf36h3bmepra",
  },
  {
    title: "Channel Islands: Santa Rosa",
    theme: "Marine Science",
    duration: "7 Days",
    durationDays: 7,
    grades: "Grades 7–10",
    departure: "August 2027",
    departureOrder: 202708,
    popularityRank: 4,
    image: images.santaRosa,
    alt: "Travelers overlooking a sweeping coastal cliff and ocean shoreline",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqeys78zqz2afcy67l3d9a4fd3q",
  },
  {
    title: "Channel Islands: Catalina",
    theme: "Marine Science",
    duration: "10 Days",
    durationDays: 10,
    grades: "Grades 8–12",
    departure: "July 2027",
    departureOrder: 202707,
    popularityRank: 5,
    image: images.catalina,
    alt: "A sea lion resting on a sandy beach beside dark volcanic coastal rocks",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqeys5h2qz2a4vqfasp4wl9w69a",
  },
]

const pillars = [
  {
    title: "Safety First",
    icon: icons.shield,
    text: "Strict risk assessments, continuous monitoring, and local support teams ensure optimal safety standards for all schools.",
  },
  {
    title: "Elite Network",
    icon: icons.users,
    text: "Direct access to global universities, prominent biologists, local service associations, and accredited academic educators.",
  },
  {
    title: "Professionalism",
    icon: icons.star,
    text: "Highly rigorous travel coursework designed to fit school credit standards and enhance student application profiles.",
  },
  {
    title: "Unique Access",
    icon: icons.diamond,
    text: "Gain entry to exclusive field reserves, wildlife hatcheries, and unique local community initiatives.",
  },
]

type SortOption = "popularity" | "departure" | "duration"

function ProgramCard({ program }: { program: Program }) {
  const themeClass = program.theme.toLowerCase().replace(" ", "-")

  return (
    <article className="program-card">
      <img
        alt={program.alt}
        className="program-card-image"
        src={program.image}
      />
      <div className="program-card-body">
        <div className="program-tags">
          <span className={`program-theme program-theme-${themeClass}`}>
            {program.theme}
          </span>
          <span className="program-duration">{program.duration}</span>
        </div>
        <h3>{program.title}</h3>
        <div className="program-specs">
          <div>
            <span>Ages / Grades</span>
            <strong>{program.grades}</strong>
          </div>
          <div>
            <span>Next Departure</span>
            <strong>{program.departure}</strong>
          </div>
        </div>
      </div>
      <div className="program-card-actions">
        <a
          className="program-primary-action"
          href={program.url}
          rel="noopener noreferrer"
          target="_blank"
        >
          See Itinerary <span aria-hidden="true">→</span>
        </a>
        <a className="program-secondary-action" href="#contact-page">
          Inquire
        </a>
      </div>
    </article>
  )
}

export default function YouthTrips() {
  const [sortBy, setSortBy] = useState<SortOption>("popularity")

  const sortedPrograms = useMemo(() => {
    const list = [...programs]
    if (sortBy === "departure") {
      return list.sort((a, b) => a.departureOrder - b.departureOrder)
    }
    if (sortBy === "duration") {
      return list.sort((a, b) => a.durationDays - b.durationDays)
    }
    return list.sort((a, b) => a.popularityRank - b.popularityRank)
  }, [sortBy])

  return (
    <>
      <section className="page-hero">
        <HeroVideo
          label="Aerial drone shot soaring over a lush forest canopy and cascading mountain waterfall"
          poster={heroMedia.poster}
          src={heroMedia.video}
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-content container">
          <p className="eyebrow eyebrow-on-dark">Expedition Registry</p>
          <h1>Step Out Of The Classroom. Step Into The World.</h1>
          <p>
            Transformative outdoor educational travel experiences tailored for
            middle school and high school groups. Led by expert field scientists
            and cultural mentors.
          </p>
        </div>
      </section>

      <section className="section-band" id="programs">
        <div className="container">
          <div className="programs-header-row">
            <div>
              <h2>{sortedPrograms.length} Active Programs</h2>
              <p>Matched programs for youth academic group travel</p>
            </div>
            <label className="sort-control">
              <span>Sort by:</span>
              <select
                aria-label="Sort youth programs"
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                value={sortBy}
              >
                <option value="popularity">Popularity</option>
                <option value="departure">Departure date</option>
                <option value="duration">Duration (shortest first)</option>
              </select>
            </label>
          </div>
          <div className="program-grid">
            {sortedPrograms.map((program) => (
              <ProgramCard key={program.title} program={program} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-surface-white section-bordered">
        <div className="container">
          <div className="centered-heading">
            <p className="eyebrow">The Scholastic Standard</p>
            <h2>Educating With Absolute Trust &amp; Integrity</h2>
            <p>
              We combine rigorous academic curriculum with industry-leading
              safety operations to provide absolute peace of mind.
            </p>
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

      <section className="section-band section-bordered-bottom">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Alumni Voices</p>
            <h2>Curiosity Is Our Compass</h2>
            <p className="section-lead">
              These trips are not just destinations. They are a way to learn
              through experience, build curiosity, and return home seeing the
              world differently.
            </p>
          </div>
          <article className="video-feature-card">
            <div className="video-feature-preview">
              <img
                alt="Rachel celebrating graduation with fellow alumni"
                src={images.alumniInterview}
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
                Watch a short video interview with Rachel to hear how field
                expeditions shape curiosity, confidence, and a lasting sense of
                purpose.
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

      <section className="section-band" id="request-info">
        <div className="cta-split container">
          <div className="cta-split-copy">
            <p className="eyebrow">Custom Group Expeditions</p>
            <h2>Are You A Teacher Or Educator Ready To Plan?</h2>
            <p>
              We design customized curriculum itineraries to match your
              school&apos;s target learning objectives. Connect directly with
              our expedition specialists to begin crafting a proposal.
            </p>
          </div>
          <div className="cta-panel">
            <h3>Start Your School Proposal</h3>
            <p>
              Tell us your grade level, preferred dates, and academic focus and
              we&apos;ll prepare a custom itinerary.
            </p>
            <a className="cta-panel-button" href="#contact-page">
              Request More Information <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
