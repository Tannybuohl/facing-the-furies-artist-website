import React from 'react';
import { SONGS, PRESS_QUOTES, EP_ART_URL, BAND_PROFILE_URL, SOCIAL_LINKS } from '../data/bandData';
import { SongPlayerCard } from '../components/SongPlayerCard';
import { Radio, Headphones, Flame, Shield, Sparkles, ArrowRight, Award, Disc } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { EmberParticles } from '../components/EmberParticles';

interface HomeProps {
  onRouteChange: (route: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onRouteChange }) => {
  const featuredSong = SONGS[0]; // Thorn
  const openTheDoor = SONGS[1];

  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 600], [0, 180]);
  const textOpacity = useTransform(scrollY, [0, 400], [1, 0.2]);

  const titleText = "Facing the Furies";
  const words = titleText.split(" ");
  let letterCounter = 0;

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F2EDE8]">
      {/* SECTION 1: HERO BANNER WITH PARALLAX & SPLIT LETTERS */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden border-b border-[#723328]/40">
        <EmberParticles />
        {/* Parallax Background Glow */}
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#723328]/35 via-[#0D0B0A] to-[#0D0B0A] pointer-events-none"
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#FF6B1A]/12 rounded-full blur-[140px] pointer-events-none" />

        <motion.div
          style={{ opacity: textOpacity }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F1715] border border-[#723328] text-[#E8A317] text-xs font-mono uppercase tracking-widest mb-6 shadow-md"
          >
            <Shield className="w-3.5 h-3.5 text-[#FF6B1A]" /> Military Veteran Founded Alt-Rock • El Paso, Texas
          </motion.div>

          {/* Split-letter Hero Headline Animation with Word Wrapping */}
          <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase mb-6 flex flex-wrap justify-center gap-x-3 sm:gap-x-6 overflow-hidden">
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block whitespace-nowrap">
                {word.split("").map((char) => {
                  const currentIndex = letterCounter++;
                  return (
                    <motion.span
                      key={currentIndex}
                      initial={{ opacity: 0, y: 60, rotate: currentIndex % 2 === 0 ? 8 : -8 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{ duration: 0.8, delay: currentIndex * 0.04, ease: [0.2, 0.65, 0.3, 0.9] }}
                      className="inline-block bg-gradient-to-b from-[#F2EDE8] via-[#FF6B1A] to-[#723328] bg-clip-text text-transparent drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-widest text-[#E8A317] mb-8 font-mono"
          >
            Hard Pop-Rock from El Paso, Texas
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-3xl mx-auto text-base sm:text-lg text-[#F2EDE8]/80 leading-relaxed mb-10"
          >
            Muscular, emotional 90s-rooted alternative rock about failed love, betrayal, and toxic attraction. Recorded raw and analog on a TASCAM DP-32SD with zero plugins or correction software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => {
                onRouteChange('music');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 rounded bg-[#FF6B1A] text-[#0D0B0A] font-black uppercase tracking-widest text-sm hover:bg-[#ff853a] hover:scale-105 transition-all shadow-[0_0_25px_rgba(255,107,26,0.5)] flex items-center gap-2"
            >
              <Headphones className="w-5 h-5" /> Explore All Songs & Players <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={SOCIAL_LINKS.bandlab}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded bg-[#1F1715] text-[#F2EDE8] border-2 border-[#723328] font-bold uppercase tracking-widest text-sm hover:border-[#FF6B1A] hover:scale-105 transition-all"
            >
              BandLab Official Hub
            </a>
          </motion.div>

          {/* EP Art Teaser Banner with Glowing Ember Border */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-[#171110] via-[#1D1412] to-[#171110] border-2 border-[#FF6B1A] animate-ember-glow rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-2xl"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden border-2 border-[#FF6B1A] flex-shrink-0 shadow-lg relative group">
              <img
                src={EP_ART_URL}
                alt="Queen of Oblivion EP"
                className="w-full h-full object-cover animate-ken-burns group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="text-left">
              <span className="text-xs font-mono text-[#E8A317] uppercase tracking-widest block mb-1">
                Released May 19, 2026
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-[#F2EDE8] uppercase tracking-tight mb-2">
                "Queen of Oblivion" EP
              </h3>
              <p className="text-sm text-[#F2EDE8]/80 leading-relaxed mb-4">
                A four-chapter failed-relationship arc: problems → break-up → "can we be friends?" → she turns cold → reflection on the past. Featuring confirmed tracks "Queen of Oblivion" and "All Along".
              </p>
              <button
                onClick={() => {
                  onRouteChange('music');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-bold uppercase tracking-widest text-[#FF6B1A] hover:text-[#E8A317] flex items-center gap-1"
              >
                Listen to EP Tracks Below <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 2: FEATURED TRACK */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-[#120E0D] border-b border-[#723328]/30"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B1A] mb-2 block">
              Featured Track Spotlight
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2EDE8]">
              Thorn (You Drew Blood Vintage Remix)
            </h2>
            <div className="w-24 h-1 bg-[#723328] mx-auto mt-4"></div>
          </div>

          <SongPlayerCard song={featuredSong} featured={true} />
        </div>
      </motion.section>

      {/* SECTION 3: EP STORY ARC TEASER */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-[#0D0B0A] border-b border-[#723328]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#E8A317] mb-2 block">
                The Four-Chapter Arc
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8] mb-6">
                Anatomy of a Failed Relationship
              </h2>
              <p className="text-base text-[#F2EDE8]/80 leading-relaxed mb-6">
                The <span className="text-[#FF6B1A] font-bold">"Queen of Oblivion" EP</span> traces the agonizing breakdown of connection across four distinct chapters:
              </p>
              <ul className="space-y-4 text-sm text-[#F2EDE8]/80 mb-8 font-mono">
                <motion.li
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex items-start gap-3 bg-[#15100E] p-3 rounded border border-[#723328]/50"
                >
                  <span className="text-[#FF6B1A] font-black">01</span>
                  <span>Problems & toxic attraction (Thorn)</span>
                </motion.li>
                <motion.li
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-start gap-3 bg-[#15100E] p-3 rounded border border-[#723328]/50"
                >
                  <span className="text-[#FF6B1A] font-black">02</span>
                  <span>The inevitable break-up & mixed signals</span>
                </motion.li>
                <motion.li
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-start gap-3 bg-[#15100E] p-3 rounded border border-[#723328]/50"
                >
                  <span className="text-[#FF6B1A] font-black">03</span>
                  <span>"Can we be friends?" when she turns cold and bitter ("Queen of Oblivion")</span>
                </motion.li>
                <motion.li
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex items-start gap-3 bg-[#15100E] p-3 rounded border border-[#723328]/50"
                >
                  <span className="text-[#FF6B1A] font-black">04</span>
                  <span>Deep emotional reflection on the past ("All Along")</span>
                </motion.li>
              </ul>
              <button
                onClick={() => {
                  onRouteChange('music');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded bg-[#723328] text-[#F2EDE8] font-bold uppercase tracking-widest text-xs hover:bg-[#8e4033] transition-colors flex items-center gap-2"
              >
                Listen to All EP Chapters <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#15100E] border-2 border-[#723328] rounded-2xl p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF6B1A]/10 rounded-full blur-3xl pointer-events-none"></div>
              <h3 className="text-xl font-black uppercase text-[#E8A317] mb-4">
                Featured Companion Track
              </h3>
              <SongPlayerCard song={openTheDoor} />
            </div>
          </div>
        </div>
      </motion.section>

      {/* SECTION 4: PRESS QUOTE STRIP */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-gradient-to-r from-[#15100E] via-[#1F1412] to-[#15100E] border-y border-[#723328]/60"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Award className="w-6 h-6 text-[#FF6B1A]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#E8A317]">Critical Acclaim</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRESS_QUOTES.map((pq, idx) => (
              <div key={idx} className="bg-[#0D0B0A]/80 p-6 rounded-xl border border-[#723328]/50 shadow-xl">
                <p className="text-lg font-serif italic text-[#F2EDE8] mb-4">
                  "{pq.quote}"
                </p>
                <div className="text-xs font-mono text-[#FF6B1A]">
                  — {pq.source} ({pq.date})
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 5: LATEST SONGS ROW */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-[#0D0B0A]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B1A] mb-2 block">
                Catalog Preview
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8]">
                More Fan Favourites
              </h2>
            </div>
            <button
              onClick={() => {
                onRouteChange('music');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded bg-[#1F1715] border border-[#723328] text-[#F2EDE8] font-bold text-xs uppercase tracking-widest hover:border-[#FF6B1A] transition-all flex items-center gap-2"
            >
              View Full 9-Song Catalog <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SONGS.slice(2, 5).map((song) => (
              <SongPlayerCard key={song.id} song={song} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 6: RECORDING ETHOS */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-[#120E0D] border-t border-[#723328]/40 text-center"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-16 h-16 rounded-full bg-[#723328] border-2 border-[#FF6B1A] flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(255,107,26,0.3)]">
            <Disc className="w-8 h-8 text-[#F2EDE8]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8] mb-4">
            Raw and Real — No Plugins, No Correction
          </h2>
          <p className="text-base sm:text-lg text-[#F2EDE8]/80 leading-relaxed mb-8">
            Recorded, edited, mixed, and mastered entirely on a TASCAM DP-32SD hardware studio. No pitch correction, no synthetic plugins, no artificial gloss — just two military veterans pouring decades of life into raw, unfiltered alternative rock.
          </p>
          <button
            onClick={() => {
              onRouteChange('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded bg-[#FF6B1A] text-[#0D0B0A] font-black uppercase tracking-widest text-sm hover:bg-[#ff853a] transition-all shadow-md"
          >
            Read Our Story & Veteran Roots
          </button>
        </div>
      </motion.section>
    </div>
  );
};
