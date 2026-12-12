const LINKS = [
  ["Journey", "#journey"],
  ["Services", "#services"],
  ["Videos", "#videos"],
  ["FAQ", "#faq"],
];

export function navLinks(hasVideos) {
  return LINKS.filter(([, href]) => href !== "#videos" || hasVideos);
}
