import { characters } from '../data/characters';
import CharactersCard from './charactersCard';


export default function charactersGallery() {
  return (
    <section className="gallery" id="collection">
      <div className="section-heading">
        <p className="eyebrow">THE COLLECTION</p>
        <h2>Find your little companion.</h2>
        <p>Choose a character to bring your GitHub profile to life.</p>
      </div>

      <div className="character-grid">
        {characters.map((character) => (
          <CharactersCard
            key={character.id}
            character={character}
          />
        ))}
      </div>
    </section>
  );
}
