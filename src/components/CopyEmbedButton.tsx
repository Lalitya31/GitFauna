
import { useState } from 'react';

interface CopyEmbedButtonProps {
  markdown: string;
  disabled?: boolean;
}

export default function CopyEmbedButton({
  markdown,
  disabled = false,
}: CopyEmbedButtonProps) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setError(false);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError(true);
      setCopied(false);
    }
  };

  return (
    <div>
      <button
        className="copy-button"
        onClick={copyMarkdown}
        disabled={disabled}
      >
        {disabled
          ? 'Coming Soon'
          : copied
          ? '✓ Copied!'
          : 'Copy Markdown'}
      </button>

      {error && (
        <p className="copy-error">
          Unable to copy. Check browser permissions.
        </p>
      )}
    </div>
  );
}
