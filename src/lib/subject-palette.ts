// Matches the app's subject-colors.ts palette and name-based module assignment.
const gradients = [
  ["#CE936D", "#F0CFAC"], ["#A480D9", "#DAC8F5"],
  ["#45A9B7", "#ADDDE6"], ["#4FAF98", "#B9E4DB"],
  ["#D184A5", "#F2C8DA"], ["#DDA555", "#F5DBA1"],
  ["#62ABBE", "#BFE7EF"], ["#CC8E70", "#EFCDB5"],
  ["#839BE0", "#C9D6F5"], ["#B184CA", "#E5C9ED"],
  ["#A4AA66", "#DDE2B3"], ["#D58B83", "#EFC8C1"],
  ["#70AA90", "#BFE3CF"], ["#A18FC9", "#D9CFF0"],
  ["#BA9C70", "#E5D5B7"], ["#83AAB0", "#C9E1E4"],
  ["#B58DAD", "#E5CDDF"],
] as const;

const subjects: Readonly<Record<string, number>> = {
  mathematik: 0, mathe: 0, deutsch: 1, englisch: 2, biologie: 3, bio: 3,
  chemie: 4, physik: 5, geographie: 6, geografie: 6, erdkunde: 6,
  geschichte: 7, informatik: 8, französisch: 9, latein: 10, spanisch: 11,
  sport: 12, musik: 13, kunst: 14, ethik: 15, religion: 16,
};

export function subjectPalette(subject: string) {
  const key = subject.normalize("NFKC").trim().toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
  const index = (Object.hasOwn(subjects, key) ? subjects[key] : undefined) ??
    Array.from(key).reduce((hash, character) => (hash * 31 + character.codePointAt(0)!) >>> 0, 0) % 16;
  const gradient = gradients[index] ?? gradients[0];
  // The app's pathMaterial saturation, darkened for a clear icon on its gradient.
  const value = Number.parseInt(gradient[0].slice(1), 16);
  const channels = [16, 8, 0].map((shift) => (value >>> shift) & 255);
  const middle = (Math.min(...channels) + Math.max(...channels)) / 2;
  const icon = `#${channels.map((channel) =>
    Math.round(Math.max(0, Math.min(255, middle + (channel - middle) * 1.45)) * 0.55)
      .toString(16).padStart(2, "0"),
  ).join("")}`;
  return { gradient, icon };
}
