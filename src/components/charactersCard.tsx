
import type { Character } from '../data/characters';
import CopyEmbedButton from './CopyEmbedButton';

interface CharactersCardProps {
  character: Character;
}

export default function CharactersCard({
  character,
}: CharactersCardProps) {
  const siteUrl = 'https://lalitya31.github.io/GitFauna';

  const imageUrl = `${import.meta.env.BASE_URL}${character.image}`;

  const markdown =
    `[![${character.name}](${siteUrl}/${character.image})]` +
    `(${siteUrl}/#${character.id})`;

  return (
    <article className="character-card">
      <div className="character-preview">
        {character.available ? (
          <img
            src={imageUrl}
            alt={`${character.name} animated character`}
          />
        ) : (
          <div className="artwork-placeholder">
            <span>✳</span>
            <p>Artwork in progress</p>
          </div>
        )}
      </div>

      <div className="character-info">
        <div className="character-category">
          {character.category}
        </div>

        <h3>{character.name}</h3>

        <p>{character.description}</p>

        <CopyEmbedButton
          markdown={markdown}
          disabled={!character.available}
        />

        <details className="embed-preview">
          <summary>Preview embed code</summary>
          <pre>
            <code>{markdown}</code>
          </pre>
        </details>

      </div>
    </article>
  );
}
