import React, { useEffect, useState } from 'react';
import { X, RotateCcw, Check, Copy, Download } from 'lucide-react';
import {
  DEFAULT_PROFILE,
  PortfolioProfile,
  SPECIALIZATION_PRESETS,
} from '../data/portfolioData';

interface CustomizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PortfolioProfile;
  onUpdateProfile: (next: PortfolioProfile) => void;
  onResetProfile: () => void;
}

export const CustomizeModal: React.FC<CustomizeModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
  onResetProfile,
}) => {
  const [draft, setDraft] = useState<PortfolioProfile>(profile);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(profile);
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const applyPreset = (presetId: string) => {
    const preset = SPECIALIZATION_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const updated = {
      ...draft,
      kicker: preset.kicker,
      headline: preset.headline,
      headlineItalic: preset.headlineItalic,
      bio: preset.bio,
    };
    setDraft(updated);
    onUpdateProfile(updated);
  };

  const handleCopyDeployCommands = async () => {
    const cmds = `npm install\nnpm run build\n# Push the generated dist/ contents (or configure GitHub Actions) to github.com/Khadizanitol/Khadizanitol.github.io`;
    try {
      await navigator.clipboard.writeText(cmds);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'khadizanitol-portfolio-profile.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white text-zinc-950 rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur border-b border-zinc-200">
          <div>
            <h2 id="customize-modal-title" className="text-base font-bold text-zinc-950">
              Portfolio Studio &amp; GitHub Pages Setup
            </h2>
            <p className="text-xs text-zinc-500">
              Customize your bio or copy deployment steps for {DEFAULT_PROFILE.domain}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close studio"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-zinc-950">
                Publish to Khadizanitol.github.io
              </h3>
              <button
                type="button"
                onClick={handleCopyDeployCommands}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-800 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap"
              >
                {copiedCmd ? <Check className="w-3.5 h-3.5 text-blue-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCmd ? 'Copied Commands' : 'Copy Build Commands'}</span>
              </button>
            </div>
            <ol className="text-xs text-zinc-600 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>
                Create a public GitHub repository named <strong className="text-zinc-900">Khadizanitol.github.io</strong> under your <code className="font-mono text-zinc-800">Khadizanitol</code> GitHub account.
              </li>
              <li>
                Push this project to GitHub and enable <strong className="text-zinc-900">Settings → Pages → GitHub Actions</strong> (using Vite build output <code className="font-mono text-zinc-800">dist/</code>), or run <code className="font-mono text-zinc-800">npm run build</code> and upload the <code className="font-mono text-zinc-800">dist/</code> contents.
              </li>
              <li>
                Your portrait at <code className="font-mono text-zinc-800">/assets/aistudio/Nitol_Pic_54262d55.jpeg</code> is bundled inside <code className="font-mono text-zinc-800">public/</code> so it resolves cleanly on <strong className="text-zinc-900">https://khadizanitol.github.io</strong>.
              </li>
            </ol>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold text-zinc-700">Quick Focus Presets</div>
            <div className="flex flex-wrap gap-2">
              {SPECIALIZATION_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className="px-3 py-1.5 text-xs font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="edit-name" className="block text-xs font-medium text-zinc-700 mb-1">
                  Display Name
                </label>
                <input
                  id="edit-name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label htmlFor="edit-email" className="block text-xs font-medium text-zinc-700 mb-1">
                  Contact Email
                </label>
                <input
                  id="edit-email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div>
              <label htmlFor="edit-kicker" className="block text-xs font-medium text-zinc-700 mb-1">
                Role &amp; Availability Line
              </label>
              <input
                id="edit-kicker"
                type="text"
                value={draft.kicker}
                onChange={(e) => setDraft({ ...draft, kicker: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="edit-headline" className="block text-xs font-medium text-zinc-700 mb-1">
                  Hero Headline
                </label>
                <input
                  id="edit-headline"
                  type="text"
                  value={draft.headline}
                  onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label htmlFor="edit-headline-italic" className="block text-xs font-medium text-zinc-700 mb-1">
                  Headline Serif Accent
                </label>
                <input
                  id="edit-headline-italic"
                  type="text"
                  value={draft.headlineItalic}
                  onChange={(e) => setDraft({ ...draft, headlineItalic: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div>
              <label htmlFor="edit-bio" className="block text-xs font-medium text-zinc-700 mb-1">
                Executive Bio
              </label>
              <textarea
                id="edit-bio"
                rows={3}
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-700"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetProfile();
                    setDraft(DEFAULT_PROFILE);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Config</span>
                </button>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-zinc-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
              >
                {savedNotice && <Check className="w-4 h-4" />}
                <span>{savedNotice ? 'Saved Locally' : 'Apply Changes'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
