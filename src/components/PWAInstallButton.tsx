import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-white text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 text-[#f0dfac]" />
        <span className="hidden sm:inline">Install App</span>
        <span className="sm:hidden">Install</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f3ede1] hover:bg-[#e7decd] border border-[#d6cbb7] text-[#1a1e1b] text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#1b4d3e]" />
          <span className="hidden sm:inline">Install App</span>
          <span className="sm:hidden">Install</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1e1b]/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-xl bg-white border border-[#dfd6c5] p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-royal text-lg font-bold text-[#1a1e1b]">Install App</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install guide"
                  className="p-1.5 rounded-lg bg-[#f3ede1] hover:bg-[#e7decd] text-[#42443e] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-[#42443e] leading-relaxed">
                <li className="flex items-center gap-2">
                  <span className="text-[#875920] font-mono font-bold">1.</span>
                  <span className="inline-flex items-center gap-1">
                    Tap <Share className="w-3.5 h-3.5 text-[#224f78]" /> <strong className="text-[#1a1e1b]">Share</strong> in Safari.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#875920] font-mono font-bold">2.</span>
                  <span>
                    Tap <strong className="text-[#1a1e1b]">Add to Home Screen</strong>.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-white text-sm font-semibold transition cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
