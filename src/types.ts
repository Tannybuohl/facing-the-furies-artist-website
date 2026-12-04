export interface Song {
  id: string;
  title: string;
  version: string;
  duration: string;
  plays: string;
  description: string;
  bandlabId: string;
  coverUrl: string;
  isCover?: boolean;
  isEpTrack?: boolean;
  epChapter?: number;
}

export interface PressQuote {
  quote: string;
  author: string;
  source: string;
  date: string;
}
