export interface Post {
  id: string;
  kind: "blog" | "news";
  title: string;
  cat: string;
  body: string;
  paras: string[];
  mins: number;
  views: number;
  published: boolean;
  date: string;
}

export interface ThreadComment {
  author: string;
  rank: string;
  text: string;
  time: string;
}

export interface Thread {
  id: string;
  cat: string;
  title: string;
  author: string;
  body: string;
  pinned: boolean;
  locked: boolean;
  replies: number;
  comments: ThreadComment[];
  time: string;
}

export interface Work {
  id: string;
  title: string;
  tag: string;
  year: string;
}

export interface Settings {
  title: string;
  sub: string;
  links: { name: string; url: string }[];
}

// display a stored ISO date as the Thai short form used across the UI
export const thDate = (iso: string) =>
  new Date(iso).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "2-digit" });
