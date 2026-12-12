
import { characters } from '../data/characters';
import CharactersCard from './CharactersCard';

export default function CharactersGallery() {
  const availableCount = characters.filter(
    (character) => character.available
  ).length;

  return (
    <section className="collection-section" id="collection">
      <div className="collection-heading">
        <div>
          <p className="eyebrow">THE COLLECTION</p>
          <h2>Find your little companion.</h2>
        </div>

        <div className="collection-description">
          <p>
            Each one has a personality of its own.
            Pick the one that belongs on your profile.
          </p>

          <span>
            {String(availableCount).padStart(2, '0')} CHARACTERS AVAILABLE
          </span>
        </div>
      </div>

      <div className="character-grid">
        {characters.map((character) => (
          <CharactersCard
            key={character.id}
            character={character}
          />
        ))}
      </div>

      {availableCount < characters.length && (
        <p className="coming-soon">
          More little creatures are finding their way here...
        </p>
      )}
    </section>
  );
}
