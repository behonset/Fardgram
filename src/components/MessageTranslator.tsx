import { useState, useEffect } from "react";
import { Languages, X } from "lucide-react";

export function TranslationOverlay() {
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleTranslate = (e: Event) => {
      const detail = (e as CustomEvent<{ text: string }>).detail;
      setText(detail.text);
      setError("Automatic translation is disabled to keep message text on this device.");
    };

    document.addEventListener("fardgram:translate", handleTranslate);
    return () => document.removeEventListener("fardgram:translate", handleTranslate);
  }, []);

  if (!text) return null;

  return (
    <div className="translation-overlay-backdrop" onClick={() => setText(null)}>
      <div className="translation-overlay-card" onClick={(e) => e.stopPropagation()}>
        <div className="translation-overlay-header">
          <div className="translation-overlay-title">
            <Languages size={16} strokeWidth={2} />
            <span>Translation Disabled</span>
          </div>
          <div className="translation-overlay-actions">
            <button type="button" className="icon-button" onClick={() => setText(null)} title="Close">
              <X size={15} />
            </button>
          </div>
        </div>
        <div className="translation-overlay-body">
          {error && <p className="translation-overlay-error">{error}</p>}
        </div>
        <div className="translation-overlay-source">
          <span>Original Text:</span>
          <p dir="auto">{text}</p>
        </div>
      </div>
    </div>
  );
}
