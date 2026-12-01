
import { useEffect, useState } from "react";
import axios from "axios";
import AppointmentPage from "./AppointmentPage.jsx";
import FeedbackPage from "./FeedbackPage.jsx";
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://127.0.0.1:8000/api/" : "/api/");

const works = [
  {
    title: "Fine Line",
    category: "DELICATE DETAILS",
    image:
      "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Blackwork",
    category: "BOLD EXPRESSION",
    image:
      "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Body Art",
    category: "PERSONAL STORIES",
    image:
      "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=900&q=85",
  },
];

export default function App() {
  if (window.location.pathname === "/appointment") return <AppointmentPage />;
  if (window.location.pathname === "/feedback") return <FeedbackPage />;
  return <HomePage />;
}

function HomePage() {
  const [apiMessage, setApiMessage] = useState("Connecting to studio...");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => {
        setApiMessage(response.data.message);
      })
      .catch(() => {
        setApiMessage("Studio API unavailable. Start Django first.");
      });
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      <header className="relative z-20 flex items-center justify-between border-b border-white/15 px-5 py-5 sm:px-10 lg:px-16">
        <a href="#home" className="text-2xl font-black leading-none tracking-tight">
          INK
          <br />
          STORY<span className="text-[#d9ff43]">.</span>
        </a>

        <nav className="hidden items-center gap-9 text-xs font-semibold uppercase tracking-[0.18em] md:flex">
          <a href="#works" className="transition hover:text-[#d9ff43]">
            Our Work
          </a>
          <a href="#about" className="transition hover:text-[#d9ff43]">
            The Studio
          </a>
          <a href="/appointment" className="transition hover:text-[#d9ff43]">
            Booking
          </a>
          <a href="/feedback" className="transition hover:text-[#d9ff43]">
            Feedback
          </a>
        </nav>

        <a
          href="/appointment"
          className="hidden border border-white/40 px-5 py-3 text-xs font-bold uppercase tracking-widest transition hover:bg-white hover:text-black md:block"
        >
          Book a Session ↗
        </a>

        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {menuOpen && (
          <nav className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-white/20 bg-[#080808] p-6 text-sm uppercase tracking-widest md:hidden">
            <a href="#works" onClick={() => setMenuOpen(false)}>Our Work</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>The Studio</a>
            <a href="/appointment" onClick={() => setMenuOpen(false)}>Booking</a>
            <a href="/feedback" onClick={() => setMenuOpen(false)}>Feedback</a>
          </nav>
        )}
      </header>

      <section
        id="home"
        className="relative flex min-h-[680px] items-center px-5 py-24 sm:px-10 lg:min-h-[760px] lg:px-16"
      >
        <div className="absolute inset-0">
          <img
            src={works[0].image}
            alt="Tattoo artwork in a dark editorial studio setting"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-5xl">
          <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d9ff43]">
            <span className="h-px w-9 bg-[#d9ff43]" />
            Independent Tattoo Studio
          </p>

          <h1 className="text-[clamp(4rem,12vw,10rem)] font-black uppercase leading-[0.79] tracking-[-0.085em]">
            YOUR SKIN.
            <br />
            YOUR <span className="text-[#d9ff43]">STORY.</span>
          </h1>

          <div className="mt-10 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-base leading-7 text-white/65 sm:text-lg">
              Art with meaning. Ink with intention. Make something personal,
              permanent, and entirely yours.
            </p>

            <a
              href="#works"
              className="inline-flex w-fit items-center gap-3 border-b border-white/50 pb-3 text-xs font-bold uppercase tracking-[0.2em] transition hover:border-[#d9ff43] hover:text-[#d9ff43]"
            >
              Explore the work <ArrowDownRight size={19} />
            </a>
          </div>
        </div>

        <span className="absolute bottom-8 right-6 hidden text-[10px] uppercase tracking-[0.3em] text-white/50 lg:block">
          Est. in creativity — Built on stories
        </span>
      </section>

      <section id="about" className="grid gap-8 px-5 py-24 sm:px-10 md:grid-cols-2 lg:px-16 lg:py-32">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9ff43]">
          More than ink / 001
        </p>
        <div>
          <h2 className="text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl">
            Every mark
            <br />
            means something.
          </h2>
          <p className="mt-6 max-w-xl leading-7 text-white/60">
            We believe the best tattoos tell a story. From your first idea
            to the final line, Ink Story is about creating artwork that
            feels like you.
          </p>
        </div>
      </section>

      <section id="works" className="px-5 pb-24 sm:px-10 lg:px-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#d9ff43]">
              Selected projects / 002
            </p>
            <h2 className="text-4xl font-black uppercase tracking-tight sm:text-6xl">
              The work<span className="text-[#d9ff43]">.</span>
            </h2>
          </div>
          <span className="hidden text-xs uppercase tracking-widest text-white/50 sm:block">
            A few stories in ink
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work, index) => (
            <article key={work.title} className="group">
              <div className="relative overflow-hidden bg-neutral-900">
                <img
                  src={work.image}
                  alt={`${work.title} tattoo portfolio example`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="absolute left-4 top-4 text-xs font-bold text-white">
                  0{index + 1}
                </span>
                <ArrowUpRight
                  className="absolute bottom-4 right-4 opacity-0 transition group-hover:opacity-100"
                  size={25}
                />
              </div>
              <div className="flex items-center justify-between border-b border-white/20 py-5">
                <h3 className="text-lg font-bold uppercase">{work.title}</h3>
                <span className="text-[10px] tracking-widest text-white/50">
                  {work.category}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="booking" className="bg-[#d9ff43] px-5 py-20 text-black sm:px-10 lg:px-16 lg:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.25em]">
          Your story starts here / 003
        </p>
        <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-3xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            Ready to
            <br />
            make your mark?
          </h2>
          <a
            href="/appointment"
            className="inline-flex w-fit items-center gap-3 border border-black px-6 py-4 text-xs font-black uppercase tracking-widest transition hover:bg-black hover:text-white"
          >
            Start a booking <ArrowUpRight size={18} />
          </a>
        </div>
        <p className="mt-6 text-sm">
          {apiMessage}
        </p>
      </section>

      <footer className="flex flex-col justify-between gap-6 px-5 py-8 text-xs uppercase tracking-widest text-white/50 sm:px-10 md:flex-row lg:px-16">
        <span>INK STORY. © {new Date().getFullYear()}</span>
        <span>Every tattoo tells a story.</span>
        <a href="/feedback" className="hover:text-[#d9ff43]">Leave feedback</a>
        <a href="#home" className="hover:text-[#d9ff43]">Back to top ↑</a>
      </footer>
    </main>
  );
}
