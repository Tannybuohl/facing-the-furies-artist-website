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
