import React from 'react';
import { SOCIAL_LINKS } from '../data/bandData';
import { Radio, Heart, ExternalLink } from 'lucide-react';

interface FooterProps {
  onRouteChange: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onRouteChange }) => {
  return (
    <footer className="bg-[#070505] border-t border-[#723328]/40 text-[#F2EDE8]/70 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Col 1: Brand & Ethos */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded bg-[#723328] border border-[#FF6B1A] flex items-center justify-center">
                <Radio className="w-4 h-4 text-[#FF6B1A]" />
              </div>
              <span className="font-black text-lg text-[#F2EDE8] tracking-wider uppercase">
                Facing the Furies
              </span>
            </div>
            <p className="text-sm text-[#F2EDE8]/70 leading-relaxed mb-4">
              Hard Pop-Rock from El Paso, Texas. Muscular, emotional 90s-rooted alternative rock about failed love, betrayal and toxic attraction. Recorded raw and analog on a TASCAM DP-32SD with zero plugins.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#E8A317] font-mono">
              <span>Marine & Army Veteran Founded</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-black text-sm uppercase tracking-widest text-[#FF6B1A] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {['home', 'music', 'about', 'connect'].map((route) => (
                <li key={route}>
                  <button
                    onClick={() => {
                      onRouteChange(route);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#FF6B1A] uppercase tracking-wider transition-colors capitalize"
                  >
                    {route}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Platforms */}
          <div>
            <h3 className="font-black text-sm uppercase tracking-widest text-[#FF6B1A] mb-4">
              Official Hubs
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SOCIAL_LINKS.bandlab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#FF6B1A] transition-colors font-semibold"
                >
                  <ExternalLink className="w-4 h-4 text-[#E8A317]" /> BandLab Profile
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#FF6B1A] transition-colors font-semibold"
                >
                  <ExternalLink className="w-4 h-4 text-[#E8A317]" /> YouTube Channel
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.soundcloud}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#FF6B1A] transition-colors font-semibold"
                >
                  <ExternalLink className="w-4 h-4 text-[#E8A317]" /> SoundCloud
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.reverbnation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#FF6B1A] transition-colors font-semibold"
                >
                  <ExternalLink className="w-4 h-4 text-[#E8A317]" /> ReverbNation
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#FF6B1A] transition-colors font-semibold"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-4 h-4 text-[#E8A317] shrink-0"
                  >
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.503 17.306a.748.748 0 0 1-1.03.249c-2.82-1.723-6.37-2.112-10.551-1.157a.75.75 0 0 1-.334-1.462c4.576-1.046 8.5-.596 11.666 1.34.354.216.465.678.249 1.03zm1.469-3.268a.937.937 0 0 1-1.289.308c-3.227-1.984-8.148-2.559-11.966-1.4a.937.937 0 1 1-.544-1.793c4.361-1.324 9.782-.682 13.49 1.596.44.27.579.847.309 1.289zm.126-3.403c-3.87-2.299-10.256-2.51-13.95-1.389a1.124 1.124 0 1 1-.653-2.152c4.242-1.287 11.294-1.038 15.752 1.608a1.124 1.124 0 0 1-1.149 1.933z" />
                  </svg>
                  Spotify Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#723328]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#F2EDE8]/60">
          <p>Facing the Furies, El Paso Texas, © 2026</p>
          <div className="flex items-center gap-4">
            <a
              href={SOCIAL_LINKS.bandlab}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6B1A] hover:underline font-bold flex items-center gap-1"
            >
              BandLab Official <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-[#723328]">•</span>
            <span className="flex items-center gap-1 text-[#E8A317]">
              Zero Plugins <Heart className="w-3 h-3 text-[#FF6B1A] fill-current" /> Pure Analog
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
