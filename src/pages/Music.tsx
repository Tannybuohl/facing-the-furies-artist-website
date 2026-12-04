import React from 'react';
import { SONGS, YOUTUBE_VIDEOS, EP_ART_URL } from '../data/bandData';
import { SongPlayerCard } from '../components/SongPlayerCard';
import { Headphones, Disc, Video, Sparkles, Shield, AlertCircle } from 'lucide-react';

interface MusicProps {
  onRouteChange: (route: string) => void;
}

export const Music: React.FC<MusicProps> = () => {
  const epTracks = SONGS.filter((s) => s.isEpTrack);
  const originalSingles = SONGS.filter((s) => !s.isEpTrack && !s.isCover);
  const covers = SONGS.filter((s) => s.isCover);

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F2EDE8] pt-24 pb-20">
      {/* SECTION 1: MUSIC HERO */}
      <section className="py-16 bg-gradient-to-b from-[#15100E] via-[#0D0B0A] to-[#0D0B0A] border-b border-[#723328]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F1715] border border-[#723328] text-[#E8A317] text-xs font-mono uppercase tracking-widest mb-4">
            <Headphones className="w-3.5 h-3.5 text-[#FF6B1A]" /> Complete Catalog • Every Song Plays In-Page
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight mb-6 bg-gradient-to-r from-[#F2EDE8] via-[#FF6B1A] to-[#E8A317] bg-clip-text text-transparent">
            The Sound & Furies
          </h1>
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#F2EDE8]/80 leading-relaxed mb-6">
            Explore all 9 tracks recorded raw and analog by Facing the Furies. From the "Queen of Oblivion" EP narrative arc to the Raw Dawgz 90s alt-rock cover tributes — every single song features an interactive BandLab player right here.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#FF6B1A]">
            <Sparkles className="w-4 h-4" /> Zero plugins • 100% TASCAM DP-32SD Hardware Analog Mixes
          </div>
        </div>
      </section>

      {/* SECTION 2: QUEEN OF OBLIVION EP SECTION */}
      <section className="py-16 bg-[#120E0D] border-b border-[#723328]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12 bg-[#1A1210] border border-[#723328]/70 p-8 rounded-2xl shadow-xl">
            <div className="w-40 h-40 rounded-xl overflow-hidden border-2 border-[#FF6B1A] flex-shrink-0 shadow-lg">
              <img src={EP_ART_URL} alt="Queen of Oblivion EP" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-xs font-mono text-[#E8A317] uppercase tracking-widest block mb-1">
                Released May 19, 2026
              </span>
              <h2 className="text-3xl font-black uppercase text-[#F2EDE8] mb-3">
                "Queen of Oblivion" EP Arc
              </h2>
              <p className="text-sm text-[#F2EDE8]/80 leading-relaxed">
                A four-chapter failed-relationship arc: problems → break-up → "can we be friends?" → she turns cold → reflection on the past. Confirmed tracks #3 "Queen of Oblivion" and #4 "All Along", alongside the original EP version.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {epTracks.map((song) => (
              <SongPlayerCard key={song.id} song={song} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: ORIGINAL SINGLES & FAN FAVOURITES */}
      <section className="py-16 bg-[#0D0B0A] border-b border-[#723328]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B1A] mb-2 block">
              Original Anthems
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8]">
              Original Singles & Mixes
            </h2>
            <div className="w-20 h-1 bg-[#723328] mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {originalSingles.map((song) => (
              <SongPlayerCard key={song.id} song={song} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: RAW DAWGZ COVERS SIDE PROJECT */}
      <section className="py-16 bg-[#120E0D] border-b border-[#723328]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E8A317] mb-2 block">
              Raw Dawgz Covers Side Project
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8]">
              90s Alt-Rock Tributes
            </h2>
            <p className="text-sm text-[#F2EDE8]/70 max-w-2xl mx-auto mt-2">
              Recorded with the same raw Tascam analog setup and zero plugins. Dedicated in loving memory of drummer Peyton Kacho (RIP).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {covers.map((song) => (
              <SongPlayerCard key={song.id} song={song} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: YOUTUBE BACKUP EMBEDS */}
      <section className="py-16 bg-[#0D0B0A] border-b border-[#723328]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B1A] mb-2 block">
              Visual & Audio Archive
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8]">
              Official YouTube Versions
            </h2>
            <div className="w-20 h-1 bg-[#723328] mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {YOUTUBE_VIDEOS.map((vid, idx) => (
              <div key={idx} className="bg-[#15100E] border border-[#723328]/60 rounded-xl overflow-hidden shadow-xl flex flex-col">
                <div className="aspect-video w-full bg-[#070505]">
                  <iframe
                    src={`https://www.youtube.com/embed/${vid.videoId}`}
                    title={vid.title}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-[#F2EDE8] mb-2">{vid.title}</h3>
                    <p className="text-xs text-[#F2EDE8]/70 leading-relaxed">{vid.description}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#723328]/30 flex items-center gap-1 text-[10px] font-mono text-[#E8A317]">
                    <Video className="w-3.5 h-3.5 text-[#FF6B1A]" /> Official YouTube Embed
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: RECORDING ETHOS GUARANTEE */}
      <section className="py-16 bg-[#15100E] text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-black uppercase text-[#E8A317] mb-3">
            Every Song Plays Right Here
          </h3>
          <p className="text-sm text-[#F2EDE8]/80 leading-relaxed">
            Never any broken links or external redirects required. Hit play on any BandLab player or YouTube video above to experience Facing the Furies in full analog glory.
          </p>
        </div>
      </section>
    </div>
  );
};
