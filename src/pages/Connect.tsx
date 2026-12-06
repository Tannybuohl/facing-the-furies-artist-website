import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../data/bandData';
import { ExternalLink, MessageSquare, Radio, Shield, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ConnectProps {
  onRouteChange: (route: string) => void;
}

export const Connect: React.FC<ConnectProps> = () => {
  const [messageSent, setMessageSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setMessageSent(true);
      setFormData({ name: '', message: '' });
      setTimeout(() => setMessageSent(false), 6000);
    }
  };

  const platforms = [
    {
      name: 'BandLab',
      handle: '@ftf_band',
      url: SOCIAL_LINKS.bandlab,
      description: 'Official home for all original songs, vintage remixes, and direct fan messaging.',
      badge: 'Primary Hub',
    },
    {
      name: 'YouTube',
      handle: '@ftfband_official',
      url: SOCIAL_LINKS.youtube,
      description: 'Official music videos, radio edits, and alternate visual archives.',
      badge: 'Video Archive',
    },
    {
      name: 'SoundCloud',
      handle: 'facing_the_furies',
      url: SOCIAL_LINKS.soundcloud,
      description: 'Stream additional mixes and raw analog session masters.',
      badge: 'Streaming Audio',
    },
    {
      name: 'ReverbNation',
      handle: 'Facing_the_furies',
      url: SOCIAL_LINKS.reverbnation,
      description: 'Independent artist profile and community charts from El Paso, Texas.',
      badge: 'Indie Hub',
    },
    {
      name: 'Spotify Profile',
      handle: 'User Profile',
      url: SOCIAL_LINKS.spotify,
      description: 'Official Spotify user profile for Facing the Furies.',
      badge: 'User Profile',
      isSpotify: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F2EDE8] pt-24 pb-20">
      {/* SECTION 1: CONNECT HERO */}
      <section className="py-16 bg-gradient-to-b from-[#15100E] via-[#0D0B0A] to-[#0D0B0A] border-b border-[#723328]/40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F1715] border border-[#723328] text-[#E8A317] text-xs font-mono uppercase tracking-widest mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-[#FF6B1A]" /> Official Channels & Direct Contact
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight mb-6 bg-gradient-to-r from-[#F2EDE8] via-[#FF6B1A] to-[#E8A317] bg-clip-text text-transparent">
            Connect With The Furies
          </h1>
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#F2EDE8]/80 leading-relaxed">
            Follow Facing the Furies across verified official networks. Reach out directly via BandLab DM to connect with Fernie and Adam.
          </p>
        </motion.div>
      </section>

      {/* SECTION 2: OFFICIAL PLATFORM CARDS */}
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
              Verified Hubs
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#F2EDE8]">
              Official Online Profiles
            </h2>
            <div className="w-20 h-1 bg-[#723328] mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {platforms.map((p, idx) => (
              <a
                key={idx}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#1A1210] border border-[#723328]/70 hover:border-[#FF6B1A] hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(255,107,26,0.3)] rounded-2xl p-8 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-mono px-3 py-1 rounded bg-[#723328] text-[#E8A317] uppercase tracking-wider">
                      {p.badge}
                    </span>
                    <ExternalLink className="w-5 h-5 text-[#FF6B1A] group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-2xl font-black text-[#F2EDE8] uppercase mb-1 group-hover:text-[#FF6B1A] transition-colors flex items-center gap-2.5">
                    {'isSpotify' in p && p.isSpotify && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="w-6 h-6 text-[#E8A317] shrink-0"
                      >
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.503 17.306a.748.748 0 0 1-1.03.249c-2.82-1.723-6.37-2.112-10.551-1.157a.75.75 0 0 1-.334-1.462c4.576-1.046 8.5-.596 11.666 1.34.354.216.465.678.249 1.03zm1.469-3.268a.937.937 0 0 1-1.289.308c-3.227-1.984-8.148-2.559-11.966-1.4a.937.937 0 1 1-.544-1.793c4.361-1.324 9.782-.682 13.49 1.596.44.27.579.847.309 1.289zm.126-3.403c-3.87-2.299-10.256-2.51-13.95-1.389a1.124 1.124 0 1 1-.653-2.152c4.242-1.287 11.294-1.038 15.752 1.608a1.124 1.124 0 0 1-1.149 1.933z" />
                      </svg>
                    )}
                    {p.name}
                  </h3>
                  <p className="text-xs font-mono text-[#E8A317] mb-4">{p.handle}</p>
                  <p className="text-sm text-[#F2EDE8]/80 leading-relaxed mb-6">
                    {p.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#723328]/40 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF6B1A]">
                  Visit {p.name} <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 3: CONTACT NOTE (BANDLAB DM) */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-[#0D0B0A] border-b border-[#723328]/30"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-[#171110] via-[#1D1412] to-[#171110] border-2 border-[#FF6B1A] animate-ember-glow rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-[#723328] border-2 border-[#FF6B1A] flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="w-8 h-8 text-[#F2EDE8]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#F2EDE8] mb-4">
              Direct Contact Via BandLab DM
            </h2>
            <p className="text-base text-[#F2EDE8]/80 leading-relaxed mb-6">
              Facing the Furies does not maintain a public email address. For direct inquiries, messages, and fan notes, please reach out to Fernie and Adam through the official BandLab messaging system.
            </p>
            <a
              href={SOCIAL_LINKS.bandlab}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded bg-[#FF6B1A] text-[#0D0B0A] font-black uppercase tracking-widest text-sm hover:bg-[#ff853a] hover:scale-105 transition-all shadow-md"
            >
              Send BandLab Message <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.section>

      {/* SECTION 4: QUICK FACTS */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-[#120E0D] border-b border-[#723328]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E8A317] mb-2 block">
              At a Glance
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-[#F2EDE8]">
              Band Quick Facts
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1A1210] p-6 rounded-xl border border-[#723328]/60 text-center hover:border-[#FF6B1A] transition-colors">
              <Shield className="w-8 h-8 text-[#FF6B1A] mx-auto mb-3" />
              <h3 className="font-black uppercase text-[#F2EDE8] mb-1">El Paso, Texas</h3>
              <p className="text-xs text-[#F2EDE8]/70">Based out of West Texas</p>
            </div>
            <div className="bg-[#1A1210] p-6 rounded-xl border border-[#723328]/60 text-center hover:border-[#FF6B1A] transition-colors">
              <Radio className="w-8 h-8 text-[#FF6B1A] mx-auto mb-3" />
              <h3 className="font-black uppercase text-[#F2EDE8] mb-1">Hard Pop-Rock</h3>
              <p className="text-xs text-[#F2EDE8]/70">90s-Rooted Alternative</p>
            </div>
            <div className="bg-[#1A1210] p-6 rounded-xl border border-[#723328]/60 text-center hover:border-[#FF6B1A] transition-colors">
              <Sparkles className="w-8 h-8 text-[#FF6B1A] mx-auto mb-3" />
              <h3 className="font-black uppercase text-[#F2EDE8] mb-1">Zero Plugins</h3>
              <p className="text-xs text-[#F2EDE8]/70">TASCAM DP-32SD Analog</p>
            </div>
            <div className="bg-[#1A1210] p-6 rounded-xl border border-[#723328]/60 text-center hover:border-[#FF6B1A] transition-colors">
              <Shield className="w-8 h-8 text-[#FF6B1A] mx-auto mb-3" />
              <h3 className="font-black uppercase text-[#F2EDE8] mb-1">Veteran Founded</h3>
              <p className="text-xs text-[#F2EDE8]/70">Marine & Army Service</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* SECTION 5: FAN VIBE NOTE / GUESTBOOK */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-[#0D0B0A] border-b border-[#723328]/30"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#15100E] border border-[#723328] rounded-2xl p-8 shadow-xl">
            <h3 className="text-xl font-black uppercase text-[#E8A317] mb-2 text-center">
              Leave a Vibe Note for the Band
            </h3>
            <p className="text-xs text-[#F2EDE8]/70 text-center mb-6">
              Share your thoughts on the "Queen of Oblivion" EP or your favourite track!
            </p>

            {messageSent ? (
              <div className="bg-[#723328]/30 border border-[#FF6B1A] p-6 rounded-xl text-center animate-fadeIn">
                <CheckCircle2 className="w-10 h-10 text-[#FF6B1A] mx-auto mb-2" />
                <h4 className="font-black uppercase text-[#F2EDE8] mb-1">Note Recorded Locally!</h4>
                <p className="text-xs text-[#F2EDE8]/80">
                  Thanks for supporting Facing the Furies. Send your full note via BandLab DM to connect with Fernie & Adam!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#E8A317] mb-1">Your Name / Handle</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. 90s Rock Fan"
                    className="w-full bg-[#0D0B0A] border border-[#723328] rounded-lg px-4 py-3 text-[#F2EDE8] text-sm focus:outline-none focus:border-[#FF6B1A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-[#E8A317] mb-1">Your Message / Note</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Loving 'Thorn' and the analog Tascam mix..."
                    className="w-full bg-[#0D0B0A] border border-[#723328] rounded-lg px-4 py-3 text-[#F2EDE8] text-sm focus:outline-none focus:border-[#FF6B1A]"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded bg-[#FF6B1A] text-[#0D0B0A] font-black uppercase tracking-widest text-sm hover:bg-[#ff853a] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Submit Vibe Note
                </button>
              </form>
            )}
          </div>
        </div>
      </motion.section>

      {/* SECTION 6: FINAL CTA */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-[#120E0D] text-center"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-black uppercase text-[#F2EDE8] mb-3">
            Ready to Dive Into the Music?
          </h3>
          <p className="text-sm text-[#F2EDE8]/70 mb-6">
            Head over to our official BandLab page to stream every track, follow our releases, and message the band directly.
          </p>
          <a
            href={SOCIAL_LINKS.bandlab}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded bg-[#723328] text-[#F2EDE8] font-bold uppercase tracking-widest text-xs hover:bg-[#8e4033] hover:scale-105 transition-all border border-[#FF6B1A]/50"
          >
            Open BandLab Hub <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </motion.section>
    </div>
  );
};
