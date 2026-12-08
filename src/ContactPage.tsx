import { type FormEvent, useState } from "react"
import HeroVideo from "./HeroVideo"

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`

const heroMedia = {
  video: asset("videos/hero-contact-catalina.mp4"),
  poster: asset("videos/hero-contact-catalina-poster.jpg"),
}

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [interest, setInterest] = useState("Youth Group Expedition")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(
      `[Scholastic Expeditions] ${interest} — ${name || "Inquiry"}`,
    )
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\n${message}`,
    )
    setSubmitted(true)
    window.location.href = `mailto:info@scholasticexpeditions.org?subject=${subject}&body=${body}`
  }

  return (
    <>
      <section className="page-hero contact-hero">
        <HeroVideo
          label="Aerial drone view overlooking Catalina Island cove and Pacific coastline in California"
          poster={heroMedia.poster}
          src={heroMedia.video}
        />
        <div className="page-hero-overlay page-hero-overlay-strong" />
        <div className="page-hero-content container">
          <p className="eyebrow eyebrow-on-dark">
            Contact Scholastic Expeditions
          </p>
          <h1>Start A Conversation.</h1>
          <p>
            Connect with our expedition team to plan a youth group itinerary,
            inquire about adult departures, or ask a question about upcoming
            programs.
          </p>
        </div>
      </section>

      <section className="section-band contact-section">
        <div className="contact-layout container">
          <div className="contact-details">
            <p className="eyebrow">Direct Details</p>
            <h2>Reach Our Expedition Team.</h2>
            <p className="contact-intro">
              Whether you are an educator planning a school expedition, a
              student or parent asking about upcoming departures, or an adult
              traveler curious about small-group programs, we&apos;d love to
              hear from you.
            </p>

            <address className="contact-address-card">
              <div className="contact-address-block">
                <span className="contact-label">Office</span>
                <strong>Scholastic Expeditions</strong>
                <span>5610 Scotts Valley Drive, Suite 313</span>
                <span>Scotts Valley, CA 95066</span>
              </div>
              <div className="contact-address-block">
                <span className="contact-label">Direct Contact</span>
                <a href="tel:+18314401041">(831) 440-1041</a>
                <a href="mailto:info@scholasticexpeditions.org">
                  info@scholasticexpeditions.org
                </a>
              </div>
            </address>

            <div className="contact-quick-links">
              <a className="button button-outline" href="#youth-trips">
                Browse Youth Trips
              </a>
              <a className="button button-outline" href="#adult-trips">
                Browse Adult Trips
              </a>
            </div>
          </div>

          <form className="contact-form-card" onSubmit={handleSubmit}>
            <h2>Request Information</h2>
            <p>
              Fill out the details below to draft an email directly to our
              expedition team.
            </p>

            <label className="form-field">
              <span>Full name</span>
              <input
                autoComplete="name"
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                required
                type="text"
                value={name}
              />
            </label>

            <label className="form-field">
              <span>Email address</span>
              <input
                autoComplete="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                type="email"
                value={email}
              />
            </label>

            <label className="form-field">
              <span>Program interest</span>
              <select
                onChange={(event) => setInterest(event.target.value)}
                value={interest}
              >
                <option value="Youth Group Expedition">
                  Youth Group Expedition
                </option>
                <option value="Adult Expedition">Adult Expedition</option>
                <option value="Lead a Program">
                  Lead a Program / Educator
                </option>
                <option value="General Question">General Question</option>
              </select>
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Share your goals, approximate dates, or questions..."
                required
                rows={4}
                value={message}
              />
            </label>

            <button className="contact-submit-button" type="submit">
              Send Inquiry <span aria-hidden="true">→</span>
            </button>

            {submitted && (
              <p className="contact-status" role="status">
                Your email client should open with your drafted inquiry. If it
                didn&apos;t open automatically, email us directly at{" "}
                <a href="mailto:info@scholasticexpeditions.org">
                  info@scholasticexpeditions.org
                </a>
                .
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  )
}
