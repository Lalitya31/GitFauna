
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
    <article className="character-card" id={character.id}>
      <div className="character-preview">
        {character.available ? (
          <img
            src={imageUrl}
            alt={`${character.name} animated character`}
            loading="lazy"
          />
        ) : (
          <div className="artwork-placeholder">
            <span>✳</span>
            <p>Artwork in progress</p>
          </div>
        )}

        <span className="preview-label">
          {character.available ? 'ANIMATED CHARACTER' : 'COMING SOON'}
        </span>
      </div>

      <div className="character-info">
        <div className="character-category">
          {character.category}
        </div>

        <h3>{character.name}</h3>

        <p className="character-description">
          {character.description}
        </p>

        <div className="card-actions">
          <CopyEmbedButton
            markdown={markdown}
            disabled={!character.available}
          />
        </div>

        <details className="embed-preview">
          <summary>View embed code</summary>
          <pre>
            <code>{markdown}</code>
          </pre>
        </details>
      </div>
    </article>
  );
}
