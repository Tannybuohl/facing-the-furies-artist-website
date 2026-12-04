import React from 'react';
import { BAND_MEMBERS, BAND_PROFILE_URL } from '../data/bandData';
import { Shield, Disc, Radio, Heart, Sparkles, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutProps {
  onRouteChange: (route: string) => void;
}

export const About: React.FC<AboutProps> = ({ onRouteChange }) => {
  const influences = [
    "Goo Goo Dolls",
    "Radiohead",
    "Nirvana",
    "Collective Soul",
    "Rage Against The Machine",
    "Candlebox",
    "The Black Crowes",
    "Free",
    "Soundgarden",
    "Anberlin"
  ];

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F2EDE8] pt-24 pb-20">
      {/* SECTION 1: ABOUT HERO */}
      <section className="py-16 bg-gradient-to-b from-[#15100E] via-[#0D0B0A] to-[#0D0B0A] border-b border-[#723328]/40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F1715] border border-[#723328] text-[#E8A317] text-xs font-mono uppercase tracking-widest mb-4">
            <Shield className="w-3.5 h-3.5 text-[#FF6B1A]" /> Veteran Founders • El Paso, Texas
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight mb-6 bg-gradient-to-r from-[#F2EDE8] via-[#FF6B1A] to-[#E8A317] bg-clip-text text-transparent">
            The Story of the Furies
          </h1>
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#F2EDE8]/80 leading-relaxed font-serif italic">
            "We are Facing the Furies, an Alternative Rock band based out of El Paso, Texas and we write, record, and produce our own original music."
          </p>
        </motion.div>
      </section>

      {/* SECTION 2: BAND MEMBERS */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-[#120E0D] border-b border-[#723328]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B1A] mb-2 block">
              The Lineup
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8]">
              Band Members & Roles
            </h2>
            <div className="w-20 h-1 bg-[#723328] mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {BAND_MEMBERS.map((member, idx) => (
              <div key={idx} className="bg-[#1A1210] border-2 border-[#FF6B1A] animate-ember-glow rounded-2xl p-8 shadow-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-[#FF6B1A] flex-shrink-0">
                      <img src={BAND_PROFILE_URL} alt={member.name} className="w-full h-full object-cover animate-ken-burns" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-[#723328] text-[#E8A317] inline-block mb-1">
                        {member.veteran}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-[#F2EDE8] uppercase">{member.name}</h3>
                      <p className="text-xs text-[#FF6B1A] font-semibold mt-0.5">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#F2EDE8]/80 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 3: VETERANS & JOURNEY */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-[#0D0B0A] border-b border-[#723328]/30"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#171110] via-[#1D1412] to-[#171110] border border-[#723328] rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-[#FF6B1A]" />
              <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#F2EDE8]">
                From Military Service to Hard Pop-Rock
              </h2>
            </div>
            <p className="text-base text-[#F2EDE8]/80 leading-relaxed mb-6">
              Facing the Furies started its musical life as a YouTube cover band before forging a resolute identity as a self-contained original songwriting powerhouse. Founded by two military veterans — Fernando "Fernie" Camacho (Marine Corps veteran and guitar teacher of 20+ years) and Adam Kacho (Army veteran of over a decade) — the band channels the muscular, emotional urgency of 90s alternative rock.
            </p>
            <p className="text-base text-[#F2EDE8]/80 leading-relaxed">
              Adam has been married to Danica since June 2003, their bond forged during his service in Army DCUs. That resilience, fidelity, and emotional depth permeate every chord and lyric the band creates.
            </p>
          </div>
        </div>
      </motion.section>

      {/* SECTION 4: TASCAM DP-32SD ZERO-PLUGINS RECORDING ETHOS */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-[#120E0D] border-b border-[#723328]/30"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 rounded-full bg-[#723328] border-2 border-[#FF6B1A] flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(255,107,26,0.3)]">
            <Disc className="w-8 h-8 text-[#F2EDE8]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8] mb-4">
            The TASCAM DP-32SD Analog Ethos
          </h2>
          <p className="text-base sm:text-lg text-[#F2EDE8]/80 leading-relaxed max-w-3xl mx-auto mb-8">
            In an era of over-produced digital perfection, Facing the Furies takes a radically pure approach. Every song is recorded, edited, mixed, and mastered entirely on a TASCAM DP-32SD with <span className="text-[#FF6B1A] font-bold">ZERO plugins or correction software</span>. What you hear is genuine hardware analog grit, human timing, and unvarnished emotion.
          </p>
        </div>
      </motion.section>

      {/* SECTION 5: INFLUENCES ROW */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-[#0D0B0A] border-b border-[#723328]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black uppercase tracking-tight text-[#F2EDE8] mb-4">
            Musical Influences & Roots
          </h2>
          <p className="text-sm text-[#F2EDE8]/70 mb-10">
            The pillars of 90s alternative rock and post-grunge that shaped the Furies' sonic DNA:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {influences.map((inf, idx) => (
              <span
                key={idx}
                className="px-5 py-2.5 rounded-lg bg-[#15100E] border border-[#723328]/70 text-[#E8A317] font-mono text-sm uppercase tracking-wider shadow-md hover:border-[#FF6B1A] hover:scale-105 transition-all"
              >
                {inf}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 6: YOU MATTER ENCOURAGEMENT */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-gradient-to-r from-[#171110] via-[#1D1412] to-[#171110] text-center border-t border-[#723328]/50"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#723328] text-[#F2EDE8] text-xs font-mono uppercase tracking-widest mb-6">
            <Heart className="w-4 h-4 text-[#FF6B1A] fill-current" /> A Note From The Band
          </div>
          <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2EDE8] mb-6">
            "You Matter, Don't Give Up"
          </h3>
          <p className="text-base sm:text-lg text-[#F2EDE8]/80 leading-relaxed mb-8 font-serif italic">
            "Through every trial, failed relationship, and hard season of life — keep pushing forward. Music is our outlet, and we hope these songs remind you that you are never alone in the fight."
          </p>
          <button
            onClick={() => {
              onRouteChange('connect');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded bg-[#FF6B1A] text-[#0D0B0A] font-black uppercase tracking-widest text-sm hover:bg-[#ff853a] transition-all shadow-md"
          >
            Connect With Us on BandLab
          </button>
        </div>
      </motion.section>
    </div>
  );
};
