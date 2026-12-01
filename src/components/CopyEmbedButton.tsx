
interface CopyEmbedButtonProps {
  markdown: string;
  disabled?: boolean;
}

export default function CopyEmbedButton({
  markdown,
  disabled = false,
}: CopyEmbedButtonProps) {

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      alert('Markdown copied! Add it to your GitHub README.');
    } catch {
      alert('Unable to copy. Please check browser permissions.');
    }
  };

  return (
    <button
      className="copy-button"
      onClick={copyMarkdown}
      disabled={disabled}
    >
      {disabled ? 'Coming Soon' : 'Copy Markdown'}
    </button>
  );
}
