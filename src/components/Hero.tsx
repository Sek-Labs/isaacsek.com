import { WoodblockScene } from "./WoodblockScene";

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <p className="eyebrow">Software engineer building in public</p>
          <p className="role-badge">Software Engineer at Robinhood</p>
          <h1>Founder shipping small, practical bets in public.</h1>
          <p className="hero-copy">
            I'm Isaac Sek, a software engineer in New York building a portfolio of
            focused consumer products around real friction points I couldn't stop
            thinking about.
          </p>
          <div className="hero-actions">
            <a
              className="button primary"
              href="https://www.linkedin.com/in/isaacsek/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className="button secondary" href="#work">View work</a>
          </div>
        </div>
        <div className="hero-art"><WoodblockScene /></div>
      </div>
    </section>
  );
}

export { Hero };
