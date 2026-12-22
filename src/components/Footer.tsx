import { profile } from "@/data/profile";
import { GateButton } from "./RobotGate";
import { CarSvg } from "./ScrollCar";

// Footer as a little rqt_graph: one node (/hari) publishing to a topic per link.
// Packets run down each edge on a stagger; hovering a topic sends one straight away.
const topics: { topic: string; note: string; href: string }[] = [
  { topic: "/email", note: "fastest reply", href: `mailto:${profile.email}` },
  { topic: "/resume", note: "one page, pdf", href: profile.links.resume },
  { topic: "/github", note: "the code", href: profile.links.github },
  { topic: "/linkedin", note: "the formal one", href: profile.links.linkedin },
  { topic: "/deepspeed", note: "f1tenth team", href: profile.links.team },
  { topic: "/mecatron", note: "boats & subs", href: profile.links.mecatron },
  { topic: "/medium", note: "writing", href: profile.links.medium },
];

// side-on sub for the water strip, nose to the left
function SideSub() {
  return (
    <svg viewBox="0 0 120 44" className="h-full w-full" aria-hidden="true">
      {/* searchlight */}
      <path d="M14 26 L-40 12 L-40 44 Z" fill="rgba(0,210,190,0.14)" />
      <g stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M14 26 C14 16 30 12 60 12 C88 12 98 18 102 26 C98 34 88 38 60 38 C30 38 14 34 14 26 Z" fill="#f0b43c" />
        <path d="M46 12 V4 H66 L70 12" fill="#e3a52e" />
        <path d="M56 4 V-2 H62" fill="none" />
        <circle cx="34" cy="25" r="4.5" fill="var(--teal-bright)" />
        <circle cx="50" cy="25" r="4.5" fill="var(--teal-bright)" />
        <circle cx="66" cy="25" r="4.5" fill="var(--teal-bright)" />
        <path d="M102 26 L112 18 V34 Z" fill="var(--ink)" />
        <path d="M84 36 L92 42 H80 Z" fill="#e3a52e" />
      </g>
    </svg>
  );
}

function Scene() {
  return (
    <div className="foot-scene" aria-hidden="true">
      <div className="foot-kerb" />
      <div className="foot-road">
        <div className="foot-car">
          <svg viewBox="0 0 60 40" className="foot-lidar">
            <path d="M0 20 L60 0 L60 40 Z" />
          </svg>
          <div className="foot-car-body">
            <CarSvg className="h-full w-full" />
          </div>
        </div>
      </div>
      <div className="foot-water">
        <svg className="foot-waves" viewBox="0 0 1200 20" preserveAspectRatio="none">
          <path d="M0 10 Q 25 0 50 10 T 100 10 T 150 10 T 200 10 T 250 10 T 300 10 T 350 10 T 400 10 T 450 10 T 500 10 T 550 10 T 600 10 T 650 10 T 700 10 T 750 10 T 800 10 T 850 10 T 900 10 T 950 10 T 1000 10 T 1050 10 T 1100 10 T 1150 10 T 1200 10 V20 H0 Z" />
        </svg>
        <div className="foot-sub">
          <div className="foot-sub-bob">
            <SideSub />
            <i className="foot-bubble" />
            <i className="foot-bubble" />
            <i className="foot-bubble" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-foot mt-24">
      <Scene />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-28">
        <div className="grid gap-10 pt-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] text-teal-bright">$ ros2 launch hari contact.launch.py</p>
            <h2 className="display mt-3 text-4xl leading-[1.05] text-paper sm:text-5xl">
              let&apos;s build something that <span className="text-teal-bright">moves</span>.
            </h2>
            <p className="foot-dim mt-4 flex items-center gap-2 font-mono text-xs">
              <span className="rosg-live" aria-hidden="true" />
              open to robotics internships · may – dec 2027
            </p>
            <a href={`mailto:${profile.email}`} className="link-under mt-3 inline-block font-mono text-sm text-paper hover:text-teal-bright">
              {profile.email}
            </a>
          </div>

          <nav aria-label="links" className="md:col-span-7 md:pl-6">
            <div className="rosg">
              <div className="rosg-node">
                <span className="font-mono text-sm">/hari</span>
              </div>
              <ul className="rosg-topics">
                {topics.map((t, i) => (
                  <li key={t.topic} style={{ ["--i" as string]: i }}>
                    <i className="rosg-pkt" aria-hidden="true" />
                    <a href={t.href} target={t.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className="rosg-topic">
                      {t.topic}
                    </a>
                    <span className="foot-faint ml-3 hidden font-mono text-[11px] sm:inline">{t.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="foot-rule foot-faint mt-12 flex flex-col gap-2 pt-5 pb-8 font-mono text-[11px] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} hari · built with next.js, too much teal</p>
          <p className="flex items-center gap-2">
            <GateButton className="hover:text-paper" />
            <span className="hidden md:inline">
              · press <kbd className="rounded border border-teal-bright/50 px-1 text-teal-bright">/</kbd> for a fun surprise
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
