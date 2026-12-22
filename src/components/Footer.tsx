import { profile } from "@/data/profile";
import { GateButton } from "./RobotGate";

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

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto max-w-6xl px-5 pt-16 pb-8 sm:px-8 lg:pl-28">
      <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5">
          <p className="font-mono text-[11px] text-teal">$ ros2 launch hari contact.launch.py</p>
          <h2 className="display mt-3 text-4xl leading-[1.05] text-ink sm:text-5xl">
            let&apos;s build something that <span className="hl">moves</span>.
          </h2>
          <p className="mt-4 flex items-center gap-2 font-mono text-xs text-graphite">
            <span className="rosg-live" aria-hidden="true" />
            open to robotics internships · may – dec 2027
          </p>
          <a href={`mailto:${profile.email}`} className="link-under mt-3 inline-block font-mono text-sm text-ink hover:text-teal">
            {profile.email}
          </a>
        </div>

        <nav aria-label="links" className="md:col-span-7 md:pl-6">
          <div className="rosg">
            <div className="rosg-node">
              <span className="font-mono text-sm text-ink">/hari</span>
            </div>
            <ul className="rosg-topics">
              {topics.map((t, i) => (
                <li key={t.topic} style={{ ["--i" as string]: i }}>
                  <i className="rosg-pkt" aria-hidden="true" />
                  <a href={t.href} target={t.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className="rosg-topic">
                    {t.topic}
                  </a>
                  <span className="ml-3 hidden font-mono text-[11px] text-dim sm:inline">{t.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[11px] text-dim sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} hari · built with next.js, too much teal</p>
        <p className="flex items-center gap-2">
          <GateButton />
          <span className="hidden md:inline">
            · <span className="hl">press <kbd className="rounded border border-line-strong bg-paper px-1 text-teal">/</kbd> for a fun surprise</span>
          </span>
        </p>
      </div>
    </footer>
  );
}
