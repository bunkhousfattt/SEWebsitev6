import { useMemo, useState } from "react"
import HeroVideo from "./HeroVideo"

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`

const heroMedia = {
  video: asset("videos/hero-adult-alps.mp4"),
  poster: asset("videos/hero-adult-alps-poster.jpg"),
}

const images = {
  costaRica: asset("real/costa-rica-volcano.jpg"),
  portugal: asset("real/porto-river.jpg"),
  tamarindo: asset("real/tamarindo-sunset.jpg"),
  alsace: asset("real/alsace-colmar.jpg"),
  alumniInterview: asset("real/rachel-alumni-interview.avif"),
}

const icons = {
  shield: asset("24486.svg"),
  users: asset("323ae.svg"),
  star: asset("6bece.svg"),
  diamond: asset("eb378.svg"),
  play: asset("c775c.svg"),
}

type AdultProgram = {
  title: string
  theme: "Adventure" | "Culture & Travel" | "Conservation" | "History & Culture"
  metaTag: string
  durationDays: number
  destination: string
  popularityRank: number
  image: string
  alt: string
  description: string
  url: string
}

const programs: AdultProgram[] = [
  {
    title: "Costa Rica: Top of the World",
    theme: "Adventure",
    metaTag: "10 Days",
    durationDays: 10,
    destination: "Costa Rica",
    popularityRank: 1,
    image: images.costaRica,
    alt: "A rainforest-covered volcanic peak rising beneath clouds in Costa Rica",
    description:
      "Hike toward Costa Rica’s highest peak, Cerro Chirripó, on an unforgettable adults-only expedition that pairs alpine cloud-forest ecology with deep local connection.",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqey3pg2qz2aa5v24lrfure4dxq",
  },
  {
    title: "Portugal & Morocco",
    theme: "Culture & Travel",
    metaTag: "Small Group",
    durationDays: 11,
    destination: "Portugal & Morocco",
    popularityRank: 2,
    image: images.portugal,
    alt: "Traditional boats and colorful buildings along the Douro River in Porto",
    description:
      "Cross from Iberia to North Africa to examine shared history, regional cuisine, architecture, and the enduring cultural ties linking Portugal and Morocco.",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqeyx5rzqz2acvq6svqx6vw26yq",
  },
  {
    title: "Costa Rica: Tamarindo",
    theme: "Conservation",
    metaTag: "9 Days",
    durationDays: 9,
    destination: "Costa Rica",
    popularityRank: 3,
    image: images.tamarindo,
    alt: "A traveler walking along Tamarindo beach at sunset",
    description:
      "Journey for 9 days from the volcanic cloud forests of Arenal and Monteverde to the Pacific shores of Tamarindo, combining wildlife conservation, river rafting, and hands-on field ecology.",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqeyx532qz2anby2ey888bv9mfq",
  },
  {
    title: "Borderlands: Germany & Alsace",
    theme: "History & Culture",
    metaTag: "12 Days",
    durationDays: 12,
    destination: "Germany & France",
    popularityRank: 4,
    image: images.alsace,
    alt: "Colorful half-timbered houses reflected in a canal in Colmar, Alsace",
    description:
      "Explore identity, history, and shared culture across 12 days in Bavaria and Alsace, tracing medieval trade routes along the Danube to the storied vineyards and cathedrals of the Franco-German borderlands.",
    url: "https://scholasticexpeditions.org/discover/trip/6yw9rqeye3d2qz2atr7hsc334snkxtq",
  },
]

const pillars = [
  {
    title: "Small Groups",
    icon: icons.shield,
    text: "Deliberately small group sizes enable meaningful conversation, genuine mentorship, and the kind of observation that large tours cannot offer.",
  },
  {
    title: "Local Knowledge",
    icon: icons.users,
    text: "We partner directly with field scientists, community leaders, and cultural educators who live and work in every destination.",
  },
  {
    title: "Interdisciplinary",
    icon: icons.star,
    text: "Each program draws on science, culture, history, and ethics simultaneously — because the world does not divide into subjects.",
  },
  {
    title: "Full Transparency",
    icon: icons.diamond,
    text: "Travelers receive clear program documentation, itinerary rationale, and open communication from inquiry through return.",
  },
]

type SortOption = "popularity" | "destination" | "duration"

function AdultProgramCard({ program }: { program: AdultProgram }) {
  const isCulture = program.theme.includes("Culture")

  return (
    <article className="program-card adult-program-card">
      <img
        alt={program.alt}
        className="program-card-image"
        src={program.image}
      />
      <div className="program-card-body">
        <div className="program-tags">
          <span
            className={`program-theme ${
              isCulture ? "program-theme-innovation" : "program-theme-community"
            }`}
          >
            {program.theme}
          </span>
          <span className="program-duration">{program.metaTag}</span>
        </div>
        <h3>{program.title}</h3>
        <p className="adult-program-description">{program.description}</p>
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

export default function AdultTrips() {
  const [sortBy, setSortBy] = useState<SortOption>("popularity")

  const sortedPrograms = useMemo(() => {
    const list = [...programs]
    if (sortBy === "destination") {
      return list.sort((a, b) => a.destination.localeCompare(b.destination))
    }
    if (sortBy === "duration") {
      return list.sort((a, b) => a.durationDays - b.durationDays)
    }
    return list.sort((a, b) => a.popularityRank - b.popularityRank)
  }, [sortBy])

  return (
    <>
      <section className="page-hero adult-hero">
        <HeroVideo
          label="Aerial drone flight over green alpine valleys and peaks in the Bavarian Alps"
          poster={heroMedia.poster}
          src={heroMedia.video}
        />
        <div className="page-hero-overlay page-hero-overlay-strong" />
        <div className="page-hero-content container">
          <p className="eyebrow eyebrow-on-dark">Curiosity Is Our Compass</p>
          <h1>Move Through The World. Don&apos;t Just Read About It.</h1>
          <p>
            Our expeditions are curated connections to the world and its people
            — built around local knowledge, small groups, and questions that
            matter more than destinations.
          </p>
        </div>
      </section>

      <section className="section-band" id="adult-programs">
        <div className="container">
          <div className="programs-header-row">
            <div>
              <h2>{sortedPrograms.length} Active Programs</h2>
              <p>
                Small-group adult journeys built around local knowledge and
                direct field experience
              </p>
            </div>
            <label className="sort-control">
              <span>Sort by:</span>
              <select
                aria-label="Sort adult programs"
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                value={sortBy}
              >
                <option value="popularity">Popularity</option>
                <option value="destination">Destination (A–Z)</option>
                <option value="duration">Duration (shortest first)</option>
              </select>
            </label>
          </div>
          <div className="program-grid adult-program-grid">
            {sortedPrograms.map((program) => (
              <AdultProgramCard key={program.title} program={program} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-surface-white section-bordered">
        <div className="container">
          <div className="centered-heading">
            <p className="eyebrow">Why It Works</p>
            <h2>Built On Transparency, Evidence &amp; Strong Partnerships</h2>
            <p>
              Every expedition is shaped by local knowledge, meaningful
              conversation, and a commitment to returning travelers home seeing
              the world differently.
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
            <p className="eyebrow">Expedition Reflections</p>
            <h2>Questions &amp; Ideas Over Destinations</h2>
            <p className="section-lead">
              The measure of a good expedition is not simply what travelers saw,
              but how they think about the world when they return.
            </p>
          </div>
          <article className="video-feature-card">
            <div className="video-feature-preview">
              <img
                alt="Rachel celebrating graduation with fellow alumni"
                src={images.alumniInterview}
              />
              <span className="video-feature-label">Alumni Interview</span>
              <a
                aria-label="Play Rachel's expedition interview on YouTube"
                className="video-feature-play"
                href="https://www.youtube.com/watch?v=chZNDM0-fl8"
                rel="noopener noreferrer"
                target="_blank"
              >
                <img alt="" aria-hidden="true" src={icons.play} />
              </a>
            </div>
            <div className="video-feature-copy">
              <p className="eyebrow">Featured Story · Costa Rica</p>
              <h3>What Shifts When You Return</h3>
              <p>
                Watch our conversation with SE alumna Rachel on what changes
                when you travel with intention, engage deeply with local
                experts, and bring those questions home.
              </p>
              <a
                className="inline-action-link"
                href="https://www.youtube.com/watch?v=chZNDM0-fl8"
                rel="noopener noreferrer"
                target="_blank"
              >
                Watch Rachel&apos;s interview on YouTube →
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section-band" id="adult-request-info">
        <div className="cta-split container">
          <div className="cta-split-copy">
            <p className="eyebrow">For Travelers &amp; Group Leaders</p>
            <h2>Lead A Program Built Around Better Questions</h2>
            <p>
              Shape an expedition around your curiosity and the questions you
              are ready to explore. We connect travelers with local experts and
              experienced partners, then provide clear planning and transparent
              communication from first conversation through return.
            </p>
          </div>
          <div className="cta-panel">
            <h3>Request Program Details</h3>
            <p>
              Reach out for upcoming departure dates, group sizes, or custom
              itinerary options for adult travelers.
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
