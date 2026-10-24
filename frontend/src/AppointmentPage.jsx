import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import "./AppointmentPage.css";

const localDate = new Date();
const minDate = [
  localDate.getFullYear(),
  String(localDate.getMonth() + 1).padStart(2, "0"),
  String(localDate.getDate()).padStart(2, "0"),
].join("-");

const steps = ["Your idea", "Your artist", "Your details"];

export default function AppointmentPage() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceName, setReferenceName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="appointment-page">
      <header className="appointment-header">
        <a className="appointment-wordmark" href="/" aria-label="Ink Story home">
          INK<br />STORY<span>.</span>
        </a>
        <a className="appointment-back" href="/">
          <ArrowLeft size={16} /> <span>Back to studio</span>
        </a>
        <span className="appointment-header-label">BOOKING / 001</span>
      </header>

      <div className="appointment-shell">
        <aside className="appointment-intro">
          <div className="appointment-kicker"><span /> LET’S MAKE IT PERSONAL</div>
          <h1>Start with<br />an <em>idea.</em></h1>
          <p className="appointment-lede">
            Tell us what you’re imagining. We’ll find the right artist and take it from there.
          </p>

          <div className="appointment-steps" aria-label="Booking steps">
            {steps.map((step, index) => (
              <div className="appointment-step" key={step}>
                <span className={index === 0 ? "step-number active" : "step-number"}>
                  {index === 0 ? <Sparkles size={14} /> : `0${index + 1}`}
                </span>
                <span>{step}</span>
                {index < steps.length - 1 && <span className="step-line" />}
              </div>
            ))}
          </div>

          <div className="appointment-note">
            <div className="note-icon"><Clock3 size={18} /></div>
            <div>
              <strong>Thoughtful work takes time.</strong>
              <p>We usually reply within 2–3 studio days.</p>
            </div>
          </div>

          <div className="appointment-location">
            <MapPin size={15} /> <span>INDEPENDENT TATTOO STUDIO</span>
          </div>
          <span className="intro-index">BOOKING / 001</span>
        </aside>

        <section className="appointment-form-panel">
          {submitted ? (
            <div className="appointment-success" role="status">
              <div className="success-mark"><Check size={28} /></div>
              <p className="form-eyebrow">DESIGN PREVIEW</p>
              <h2>Your idea<br />is taking shape.</h2>
              <p className="success-copy">
                The appointment form is ready to connect to the studio. This preview did not send or save your details.
              </p>
              <a className="success-back" href="/">Back to Ink Story <ArrowUpRight size={17} /></a>
              <button className="start-over" type="button" onClick={() => setSubmitted(false)}>Start another request</button>
            </div>
          ) : (
            <>
              <div className="form-topline">
                <div>
                  <p className="form-eyebrow">APPOINTMENT REQUEST</p>
                  <h2>Tell us about<br />your <em>tattoo.</em></h2>
                </div>
                <span className="form-count">01 <i>/</i> 03</span>
              </div>

              <form className="appointment-form" onSubmit={handleSubmit}>
                <div className="form-section-heading">
                  <span>01</span><h3>The idea</h3><span className="heading-rule" />
                </div>

                <div className="field-row">
                  <label className="form-field">
                    <span>Style you’re drawn to <b>*</b></span>
                    <select name="style" defaultValue="" required>
                      <option value="" disabled>Select a style</option>
                      <option>Fine line</option>
                      <option>Blackwork</option>
                      <option>Traditional</option>
                      <option>Japanese</option>
                      <option>Lettering</option>
                      <option>Still exploring</option>
                    </select>
                  </label>
                  <label className="form-field">
                    <span>Placement on your body <b>*</b></span>
                    <input name="placement" placeholder="e.g. upper arm" required />
                  </label>
                </div>

                <div className="field-row field-row-size">
                  <label className="form-field">
                    <span>Approximate size <b>*</b></span>
                    <select name="size" defaultValue="" required>
                      <option value="" disabled>Choose a size</option>
                      <option>Small · under 5 cm</option>
                      <option>Medium · 5–15 cm</option>
                      <option>Large · over 15 cm</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                  <label className="form-field">
                    <span>Preferred artist</span>
                    <select name="artist" defaultValue="Any artist">
                      <option>Any artist</option>
                      <option>I’ll discuss this with the studio</option>
                    </select>
                  </label>
                </div>

                <label className="form-field form-field-full">
                  <span>Describe what you have in mind <b>*</b></span>
                  <textarea name="description" rows="4" placeholder="The story, the details, the feeling — start anywhere." required />
                  <small>A few sentences are perfect. You can work out the finer details with your artist.</small>
                </label>

                <label className="reference-upload">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(event) => setReferenceName(event.target.files?.[0]?.name ?? "")}
                  />
                  <span className="upload-icon"><ArrowUpRight size={18} /></span>
                  <span><strong>{referenceName || "Add a reference image"}</strong><small>{referenceName ? "Image selected for this preview" : "Optional · JPG, PNG or WEBP"}</small></span>
                  <span className="upload-action">{referenceName ? "CHANGE" : "BROWSE"}</span>
                </label>

                <div className="form-section-heading timing-heading">
                  <span>02</span><h3>Timing</h3><span className="heading-rule" />
                </div>
                <div className="field-row">
                  <label className="form-field">
                    <span>First choice date</span>
                    <span className="input-with-icon"><input type="date" name="preferred_date" min={minDate} /><CalendarDays size={17} /></span>
                  </label>
                  <label className="form-field">
                    <span>Time of day</span>
                    <select name="preferred_time" defaultValue="Flexible">
                      <option>Flexible</option>
                      <option>Morning</option>
                      <option>Afternoon</option>
                      <option>Evening</option>
                    </select>
                  </label>
                </div>

                <div className="form-section-heading contact-heading">
                  <span>03</span><h3>Your details</h3><span className="heading-rule" />
                </div>
                <div className="field-row">
                  <label className="form-field">
                    <span>Your name <b>*</b></span>
                    <input name="name" autoComplete="name" placeholder="How should we address you?" required />
                  </label>
                  <label className="form-field">
                    <span>Email address <b>*</b></span>
                    <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                  </label>
                </div>
                <label className="form-field form-field-full phone-field">
                  <span>Phone number</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="For a quick follow-up, if needed" />
                </label>

                <div className="form-submit-row">
                  <p><ShieldCheck size={16} /> Details aren’t sent in this preview.</p>
                  <button type="submit">Send request <ArrowRight size={17} /></button>
                </div>
                <p className="form-disclaimer">This is a design preview. Your request won’t be sent or saved yet.</p>
              </form>
            </>
          )}
        </section>
      </div>

      <footer className="appointment-footer">
        <a href="/" className="footer-wordmark">INK STORY<span>.</span></a>
        <span>Every tattoo tells a story.</span>
        <a href="/feedback" className="footer-home">LEAVE FEEDBACK <ArrowUpRight size={14} /></a>
        <a href="/" className="footer-home">STUDIO HOME <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}
