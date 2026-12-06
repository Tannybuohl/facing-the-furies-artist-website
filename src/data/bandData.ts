import { Song, PressQuote } from '../types';

export const BAND_PROFILE_URL = "https://bl-prod-images.azureedge.net/v1.0/users/aadd916a-ff15-4ccf-943b-878752e1b313/";
export const EP_ART_URL = "https://bl-prod-images.azureedge.net/v1.3/albums/ce5be6c4-1308-4280-95d8-a27a86e5cf62/";
export const FAR_BEHIND_COVER = "https://bl-prod-images.azureedge.net/v1.0/songs/7d3fc18b-2b65-453e-9828-4d00ffe7345e/";
export const HEAVY_COVER = "https://bl-prod-images.azureedge.net/v1.0/songs/92f2ff8f-d5e7-468d-8bd6-bf01d3665301/";

export const SOCIAL_LINKS = {
  bandlab: "https://www.bandlab.com/ftf_band",
  youtube: "https://www.youtube.com/@ftfband_official",
  soundcloud: "https://soundcloud.com/facing_the_furies",
  reverbnation: "https://www.reverbnation.com/Facing_the_furies",
  spotify: "https://open.spotify.com/user/31askyoc3y7f4pythmeq5x5qoskq",
};

export const SONGS: Song[] = [
  {
    id: "thorn",
    title: "Thorn",
    version: "(You Drew Blood Vintage Remix)",
    duration: "3:37",
    plays: "564",
    description: "A song about having a person that treats you like crap somehow, going against all logic, become desirable, even after being treated like garbage.",
    bandlabId: "238e3e9a-9f58-4fd9-a175-f22d1b544c79",
    coverUrl: BAND_PROFILE_URL,
    isEpTrack: false,
  },
  {
    id: "open-the-door",
    title: "Open the Door",
    version: "(Change Your Mind Remix)",
    duration: "3:01",
    plays: "554",
    description: "Written by Adam about his wife Danica and their 23-year marriage, overcoming problems and rekindling love.",
    bandlabId: "439e39ec-29cd-49bc-bf1f-2af74e5366fb",
    coverUrl: BAND_PROFILE_URL,
    isEpTrack: false,
  },
  {
    id: "queen-of-oblivion",
    title: "Queen of Oblivion",
    version: "(Punching Down Vintage Remix) ft. Kids Camacho",
    duration: "3:37",
    plays: "513",
    description: "About a failed relationship where the woman caused a break-up but then becomes bitter, calloused, cold-hearted, and self-destructive, but is oblivious to being the cause.",
    bandlabId: "bb652643-b4fe-4170-af1f-948366484372",
    coverUrl: EP_ART_URL,
    isEpTrack: true,
    epChapter: 3,
  },
  {
    id: "all-along",
    title: "All Along",
    version: "(Provoke My Heart Vintage Synth Remix v.3)",
    duration: "3:44",
    plays: "466",
    description: "About a failed relationship where the woman caused the break-up, the man is reflecting in the best parts of the relationship and wanting to get back together. Adam's favourite song.",
    bandlabId: "e624ae57-c64d-4027-8465-5e439ef4dc87",
    coverUrl: EP_ART_URL,
    isEpTrack: true,
    epChapter: 4,
  },
  {
    id: "not-what-you-deserve",
    title: "Not What You Deserve",
    version: "(Much Worse Vintage Remix)",
    duration: "3:46",
    plays: "331",
    description: "180 BPM. About a break-up that was caused by the same girl that's trying to kiss you as a 'friend'.",
    bandlabId: "a8dd8fa2-600e-4f36-8c30-c3098828ba19",
    coverUrl: BAND_PROFILE_URL,
    isEpTrack: false,
  },
  {
    id: "far-behind",
    title: "Far Behind",
    version: "(CandleBox Cover)",
    duration: "5:05",
    plays: "480",
    description: "Raw Dawgz covers side project, recorded with the same raw Tascam setup. Dedicated in loving memory of drummer Peyton Kacho.",
    bandlabId: "ab3f76f1-e57a-4b42-a076-f0aa88a55808",
    coverUrl: FAR_BEHIND_COVER,
    isCover: true,
  },
  {
    id: "slide",
    title: "Slide",
    version: "(Goo Goo Dolls Cover)",
    duration: "3:29",
    plays: "450",
    description: "Raw Dawgz covers side project tribute to the 90s alternative rock pillars that shaped the band's musical foundation.",
    bandlabId: "c795522b-95ec-45f9-9695-d84e2d559e90",
    coverUrl: BAND_PROFILE_URL,
    isCover: true,
  },
  {
    id: "heavy",
    title: "Heavy",
    version: "(Collective Soul Cover)",
    duration: "2:58",
    plays: "6",
    description: "Raw Dawgz covers side project tribute to Collective Soul's driving 90s alternative rock muscle.",
    bandlabId: "e86c0fc0-783c-45b4-a1ec-ea9e492841d7",
    coverUrl: HEAVY_COVER,
    isCover: true,
  },
  {
    id: "all-along-original",
    title: "All Along",
    version: "(Original EP Version)",
    duration: "Unknown",
    plays: "Unknown",
    description: "The raw original EP version capturing the initial analog recording session on the Tascam DP-32SD.",
    bandlabId: "de1b241b-2a0f-4bbc-b5f0-4546a1ed882b",
    coverUrl: EP_ART_URL,
    isEpTrack: true,
    epChapter: 4,
  },
];

export const YOUTUBE_VIDEOS = [
  {
    title: "Queen of Oblivion (Original Radio Edit)",
    videoId: "VZZcojnb1fo",
    description: "The official radio edit capturing the emotional detonation of the title track."
  },
  {
    title: "Open the Door (Remix v.2)",
    videoId: "vj1tmbgleeI",
    description: "An alternate vintage mix exploring the 23-year journey of love and resilience."
  },
  {
    title: "Not What You Deserve",
    videoId: "fp2LpcxwUt4",
    description: "High-octane 180 BPM alternative rock cut with raw analog punch."
  },
];

export const PRESS_QUOTES: PressQuote[] = [
  {
    quote: "Queen of Oblivion is an emotional detonation with raw intensity.",
    author: "Music Editor",
    source: "RockerMag",
    date: "June 2026",
  },
  {
    quote: "All Along is intimate and expansive with heartfelt storytelling.",
    author: "Reviewer",
    source: "RockerMag",
    date: "June 2026",
  },
];

export const BAND_MEMBERS = [
  {
    name: "Fernando \"Fernie\" Camacho",
    role: "Founder, Songwriter, Background Vocals, Lead Guitar, Cover Art",
    bio: "Marine Corps veteran and guitar teacher with over 20 years of experience shaping guitarists in El Paso. Brings fiery 90s guitar riffs and distinctive visual art to Facing the Furies.",
    veteran: "United States Marine Corps Veteran",
  },
  {
    name: "Adam Kacho",
    role: "Songwriter, Lead Vocals, Drums, Bass, Rhythm Guitar, Keyboards, Producer",
    bio: "Army veteran of over a decade. Married to Danica since June 2003 in Army DCUs. Handles all instrumental performances, recording, mixing, mastering, and analog production.",
    veteran: "United States Army Veteran (10+ years)",
  },
];
