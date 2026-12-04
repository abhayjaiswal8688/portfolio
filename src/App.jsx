import { links, projects, experience, skills, achievements } from "./data.js";

function Diagram() {
  return (
    <figure className="diagram" aria-label="Diagram of the AI Code Editor architecture">
      <svg viewBox="0 0 400 330" role="img" aria-label="A request flows from the browser through a gateway to an agent and then a Docker sandbox, with Redis alongside">
        <path className="edge" d="M80 40 H320" />
        <path className="edge" d="M200 70 V130" />
        <path className="edge" d="M200 190 V250" />
        <path className="edge" d="M270 160 H320" />
        <rect className="node" x="20" y="14" width="120" height="52" rx="8" />
        <text className="t" x="80" y="45" textAnchor="middle">Browser (React)</text>
        <rect className="node" x="260" y="14" width="120" height="52" rx="8" />
        <text className="t" x="320" y="45" textAnchor="middle">Socket.IO gateway</text>
        <rect className="node hot" x="130" y="130" width="140" height="60" rx="8" />
        <text className="t w" x="200" y="165" textAnchor="middle">LangGraph agent</text>
        <rect className="node" x="320" y="134" width="70" height="52" rx="8" />
        <text className="t" x="355" y="165" textAnchor="middle">Redis</text>
        <rect className="node" x="120" y="250" width="160" height="56" rx="8" />
        <text className="t" x="200" y="283" textAnchor="middle">Docker sandbox on AWS</text>
        <circle className="pkt" r="5">
          <animateMotion dur="3s" repeatCount="indefinite" path="M80 40 H320 M320 66 V100 H200 V130" />
        </circle>
        <circle className="pkt" r="5">
          <animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" path="M200 190 V250" />
        </circle>
      </svg>
      <p>The architecture behind my AI Code Editor: a prompt travels from the browser to an agent, which runs code in an isolated container and streams results back.</p>
    </figure>
  );
}

const Bullets = ({ items }) => (
  <ul>{items.map((p) => <li key={p}>{p}</li>)}</ul>
);

export default function App() {
  return (
    <div className="wrap">
      <nav>
        <strong>Abhay Jaiswal</strong>
        <div className="links">
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <div>
          <h1>I build backends that stay up and agents that do real work.</h1>
          <p className="lede">
            I’m Abhay, a third-year B.Tech student at SMVDU studying Electronics &amp; Communication with a
            specialization in AI &amp; ML. I design microservices, real-time systems and AI agent workflows,
            and I solve algorithm problems for fun.
          </p>
          <div className="cta">
            <a className="btn main" href={`mailto:${links.email}`}>Email me</a>
            <a className="btn" href="#work">See projects</a>
          </div>
        </div>
        <Diagram />
      </header>

      <section id="work">
        <h2>Projects</h2>
        {projects.map((p) => (
          <article className="proj" key={p.name}>
            <div>
              <h3>{p.name}</h3>
              <p className="kind">{p.kind}</p>
              <a href={p.repo}>GitHub</a>
            </div>
            <div>
              <Bullets items={p.points} />
              <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>

      <section id="experience">
        <h2>Experience</h2>
        {experience.map((e) => (
          <div className="exp" key={e.org}>
            <div>
              <h3>{e.org}</h3>
              <p className="when">{e.role}<br />{e.when}</p>
            </div>
            <Bullets items={e.points} />
          </div>
        ))}
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(([k, v]) => (
            <div className="row" key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Beyond coursework</h2>
        <div className="ach">
          {achievements.map(([t, d]) => (
            <div key={t}><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p className="contact"><a href={`mailto:${links.email}`}>{links.email}</a></p>
        <p>Phone: <a href={`tel:${links.phone}`}>{links.phone}</a>. Open to internships and backend or AI roles.</p>
      </section>

      <footer>
        <span>Abhay Jaiswal, Jammu, India</span>
        <span><a href={links.linkedin}>LinkedIn</a> &nbsp; <a href={links.github}>GitHub</a></span>
      </footer>
    </div>
  );
}
