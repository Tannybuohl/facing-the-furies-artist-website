import React from 'react';
import { Song } from '../types';
import { Play, Disc, Headphones, Sparkles, ArrowDown } from 'lucide-react';
import { CountUpNumber } from './CountUpNumber';

interface SongPlayerCardProps {
  song: Song;
  featured?: boolean;
  onJumpToRemix?: () => void;
}

export const SongPlayerCard: React.FC<SongPlayerCardProps> = ({ song, featured = false, onJumpToRemix }) => {
  const isOriginalEpVersion = song.id === 'all-along-original';

  return (
    <div
      id={song.id === 'all-along' ? 'remix-track-card' : song.id}
      className={`relative rounded-xl border transition-all duration-300 overflow-hidden transform hover:-translate-y-1.5 hover:rotate-[0.5deg] hover:shadow-[0_15px_35px_rgba(255,107,26,0.35)] ${
        featured || song.isEpTrack
          ? 'bg-gradient-to-br from-[#1A1210] via-[#120D0C] to-[#0D0B0A] border-[#FF6B1A] animate-ember-glow p-6 md:p-8'
          : 'bg-[#130F0E] border-[#723328]/60 hover:border-[#FF6B1A]/70 shadow-lg p-5'
      }`}
    >
      {/* Top Badge / Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#FF6B1A]/40 bg-[#070505] flex-shrink-0 relative group">
            <img
              src={song.coverUrl}
              alt={song.title}
              className="w-full h-full object-cover animate-ken-burns group-hover:scale-125 transition-transform duration-700"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=150&q=80";
              }}
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#723328]/60 text-[#E8A317] border border-[#723328]">
                {song.isCover ? 'Raw Dawgz Cover' : song.isEpTrack ? `EP Chapter ${song.epChapter}` : 'Original Track'}
              </span>
              {song.plays !== "Unknown" && (
                <span className="text-[10px] uppercase font-mono text-[#F2EDE8]/60 flex items-center gap-1">
                  <Headphones className="w-3 h-3 text-[#FF6B1A]" /> <CountUpNumber value={song.plays} /> plays
                </span>
              )}
            </div>
            <h3 className="font-black text-lg md:text-xl text-[#F2EDE8] tracking-tight mt-0.5">
              {song.title}
            </h3>
            <p className="text-xs text-[#FF6B1A] font-semibold">{song.version}</p>
          </div>
        </div>

        {/* VU Meter / Equalizer Bars & Duration */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-end gap-0.5 h-5 bg-[#0D0B0A]/80 px-2 py-1 rounded border border-[#723328]/50">
            <div className="w-1 bg-[#FF6B1A] rounded-full vu-bar" style={{ animationDelay: '0s' }}></div>
            <div className="w-1 bg-[#E8A317] rounded-full vu-bar" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1 bg-[#FF6B1A] rounded-full vu-bar" style={{ animationDelay: '0.4s' }}></div>
            <div className="w-1 bg-[#E8A317] rounded-full vu-bar" style={{ animationDelay: '0.1s' }}></div>
          </div>

          {song.duration !== "Unknown" && (
            <div className="text-xs font-mono text-[#E8A317] bg-[#1F1715] px-3 py-1 rounded border border-[#723328]/40">
              {song.duration}
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-[#F2EDE8]/80 leading-relaxed mb-4 italic">
        "{song.description}"
      </p>

      {/* Player or Notice */}
      {isOriginalEpVersion ? (
        <div className="rounded-lg border border-[#723328]/70 bg-[#171110] p-4 text-center">
          <p className="text-xs font-mono text-[#E8A317] mb-2 uppercase tracking-wide">
            Original EP Version Notice
          </p>
          <p className="text-sm text-[#F2EDE8]/90 mb-4 leading-relaxed">
            The original EP version is not publicly streaming on BandLab yet.
          </p>
          {onJumpToRemix && (
            <button
              onClick={onJumpToRemix}
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#723328] text-[#F2EDE8] font-bold uppercase tracking-widest text-xs hover:bg-[#8e4033] transition-colors border border-[#FF6B1A]/40 shadow-sm"
            >
              <span>Listen to the Provoke My Heart Remix</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#FF6B1A]" />
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-lg overflow-hidden border border-[#723328]/50 bg-[#070505] shadow-inner">
          <iframe
            src={`https://www.bandlab.com/embed/?id=${song.bandlabId}`}
            width="100%"
            height="202"
            frameBorder="0"
            allowFullScreen
            title={`${song.title} ${song.version}`}
            className="w-full block"
          ></iframe>
        </div>
      )}
    </div>
  );
};
