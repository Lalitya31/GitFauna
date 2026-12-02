import CharactersGallery from './components/CharactersGallery';

function App() {
  return (
    <>
      <nav className="navbar">
        <a href="#" className="logo">GitFauna</a>
        <a href="#collection" className="nav-link">Explore collection ↗</a>
      </nav>

      <main>
        <section className="hero">
          <p className="eyebrow">A LITTLE LIFE FOR YOUR GITHUB PROFILE</p>
          <h1>Your profile deserves<br />a little personality.</h1>
          <p className="hero-description">
            Meet tiny animated companions that make your GitHub profile
            a little more alive. Pick one, copy the code, and let it live
            in your README.
          </p>
          <a href="#collection" className="explore-button">
            Explore the collection ↓
          </a>
        </section>

        <CharactersGallery />
      </main>

      <footer>
        <p>Made with care by GitFauna.</p>
      </footer>
    </>
  );
}

export default App;