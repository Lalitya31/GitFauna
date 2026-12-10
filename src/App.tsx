
import CharactersGallery from './components/CharactersGallery';
import { characters } from './data/characters';

function App() {
  const featuredCharacters = characters
    .filter((character) => character.available)
    .slice(0, 3);

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          <a href="#" className="logo">
            <span className="logo-mark">✳</span>
            GitFauna
          </a>

          <div className="nav-links">
            <a href="#collection">Collection</a>
            <a href="#how-it-works">How it works</a>
            <a
              href="https://github.com/Lalitya31/GitFauna"
              target="_blank"
              rel="noreferrer"
              className="github-link"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">
              A LITTLE LIFE FOR YOUR GITHUB PROFILE
            </p>

            <h1>
              Your profile,
              <br />
              <span>a little more alive.</span>
            </h1>

            <p className="hero-description">
              Tiny animated companions for your GitHub profile.
              Find a character that feels like you, copy its
              embed code, and give your README a little life.
            </p>

            <div className="hero-actions">
              <a href="#collection" className="primary-button">
                Meet the characters <span>↗</span>
              </a>

              <a
                href="https://github.com/Lalitya31/GitFauna"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Explore the project →
              </a>
            </div>

            <div className="hero-note">
              <span className="status-dot" />
              Small characters. Big personality.
            </div>
          </div>

          <div className="hero-showcase">
            <div className="showcase-heading">
              <span>THE LITTLE ECOSYSTEM</span>
              <span>EST. 2026</span>
            </div>

            <div className="showcase-stage">
              <div className="showcase-orbit orbit-one" />
              <div className="showcase-orbit orbit-two" />

              {featuredCharacters.map((character, index) => (
                <div
                  className={`showcase-character showcase-character-${index + 1}`}
                  key={character.id}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${character.image}`}
                    alt={character.name}
                  />
                  <span>{character.name}</span>
                </div>
              ))}

              <span className="showcase-spark spark-one">✳</span>
              <span className="showcase-spark spark-two">✦</span>
              <span className="showcase-spark spark-three">·</span>
            </div>

            <div className="showcase-footer">
              <span>YOUR README, REIMAGINED</span>
              <span>✳</span>
            </div>
          </div>
        </section>

        <CharactersGallery />

        <section className="how-section" id="how-it-works">
          <div className="how-heading">
            <p className="eyebrow">NO SETUP. NO COMPLICATIONS.</p>
            <h2>Three steps to a livelier profile.</h2>
            <p>
              Your new companion is just a copy and paste away.
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <span className="step-icon">✳</span>
              <h3>Find your fauna</h3>
              <p>
                Explore the collection and choose the character
                you want on your GitHub profile.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">02</span>
              <span className="step-icon">⌘</span>
              <h3>Copy the code</h3>
              <p>
                Click the copy button to get your character's
                ready-to-use Markdown embed.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">03</span>
              <span className="step-icon">♡</span>
              <h3>Make it yours</h3>
              <p>
                Paste the code into your GitHub README
                and let your little companion come alive.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <a href="#" className="footer-brand">
            <span>✳</span> GitFauna
          </a>

          <p>A little life for your GitHub profile.</p>

          <a
            href="https://github.com/Lalitya31/GitFauna"
            target="_blank"
            rel="noreferrer"
          >
            Made for the GitHub community ↗
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
