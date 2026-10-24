import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import "./FeedbackPage.css";

const ratingLabels = ["Poor", "Fair", "Good", "Very good", "Excellent"];

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [ratingError, setRatingError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!rating) {
      setRatingError(true);
      return;
    }
    setRatingError(false);
    setSubmitted(true);
  }

  return (
    <main className="feedback-page">
      <header className="feedback-header">
        <a className="feedback-wordmark" href="/" aria-label="Ink Story home">
          INK<br />STORY<span>.</span>
        </a>
        <a className="feedback-back" href="/">
          <ArrowLeft size={16} /> <span>Back to studio</span>
        </a>
        <a className="feedback-header-link" href="/appointment">BOOK A SESSION <ArrowUpRight size={14} /></a>
      </header>

      <div className="feedback-shell">
        <aside className="feedback-intro">
          <div className="feedback-kicker"><span /> YOUR VOICE / 002</div>
          <h1>Good work<br />happens <em>together.</em></h1>
          <p className="feedback-lede">
            Your thoughts help us make the studio, the art, and every visit a little better.
          </p>
          <div className="feedback-promise">
            <Heart size={18} />
            <p><strong>Every note matters.</strong><br />A few honest words go a long way.</p>
          </div>
          <div className="feedback-location"><MapPin size={15} /><span>INK STORY / STUDIO</span></div>
        </aside>

        <section className="feedback-panel">
          {submitted ? (
            <div className="feedback-success" role="status">
              <div className="feedback-success-mark"><Check size={28} /></div>
              <p className="feedback-eyebrow">THANK YOU FOR THE NOTE</p>
              <h2>We appreciate<br />your <em>honesty.</em></h2>
              <p className="feedback-success-copy">
                This feedback page is a design preview. Your response wasn’t sent or saved.
              </p>
              <a href="/" className="feedback-submit-link">Back to the studio <ArrowRight size={17} /></a>
            </div>
          ) : (
            <>
              <div className="feedback-panel-heading">
                <div>
                  <p className="feedback-eyebrow">A QUICK CHECK-IN</p>
                  <h2>How did we<br />do <em>today?</em></h2>
                </div>
                <span className="feedback-index">INK / 002</span>
              </div>

              <form className="feedback-form" onSubmit={handleSubmit}>
                <fieldset className="rating-fieldset">
                  <legend>How was your experience? <b>*</b></legend>
                  <div className="rating-control" role="group" aria-label="Rate your experience from 1 to 5">
                    {ratingLabels.map((label, index) => {
                      const value = index + 1;
                      return (
                        <button
                          className={value <= rating ? "rating-star selected" : "rating-star"}
                          key={label}
                          type="button"
                          aria-label={`${value} out of 5, ${label}`}
                          aria-pressed={rating === value}
                          onClick={() => { setRating(value); setRatingError(false); }}
                        >
                          <Star size={25} fill={value <= rating ? "currentColor" : "none"} />
                        </button>
                      );
                    })}
                    <span className="rating-caption">{rating ? ratingLabels[rating - 1] : "Select a rating"}</span>
                  </div>
                  {ratingError && <p className="rating-error">Choose a rating to continue.</p>}
                </fieldset>

                <label className="feedback-field">
                  <span>What would you like to share? <b>*</b></span>
                  <select name="topic" defaultValue="" required>
                    <option value="" disabled>Choose a topic</option>
                    <option>My studio visit</option>
                    <option>The booking experience</option>
                    <option>My tattoo and artwork</option>
                    <option>Something else</option>
                  </select>
                </label>

                <label className="feedback-field feedback-message-field">
                  <span>Your feedback <b>*</b></span>
                  <textarea name="feedback" rows="6" placeholder="What went well? What could we do better?" required />
                  <small>Share only what you’re comfortable telling us.</small>
                </label>

                <div className="feedback-contact-title"><span>OPTIONAL</span><i /></div>
                <div className="feedback-field-row">
                  <label className="feedback-field">
                    <span>Your name</span>
                    <input name="name" autoComplete="name" placeholder="Name" />
                  </label>
                  <label className="feedback-field">
                    <span>Email address</span>
                    <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
                  </label>
                </div>

                <div className="feedback-submit-row">
                  <p><ShieldCheck size={16} /> This preview keeps your response in the browser.</p>
                  <button type="submit">Share feedback <ArrowRight size={17} /></button>
                </div>
                <p className="feedback-disclaimer">Your feedback won’t be sent or saved until the form is connected.</p>
              </form>
            </>
          )}
        </section>
      </div>

      <footer className="feedback-footer">
        <a href="/" className="feedback-footer-wordmark">INK STORY<span>.</span></a>
        <span>Every tattoo tells a story.</span>
        <a href="/appointment">BOOK A SESSION <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}
