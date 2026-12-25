import data from "../public-profile.json";
export const { profile, experience, education, linkedin, github, sourceLinks } =
  data;
export const email = "irahulkv@gmail.com";
const assets = [
  ["storage-discovery", "storTrack.png", "Map search"],
  ["earning-beats", "earningBeats.jpeg", "Financial analytics"],
  ["zamplia", "zamplia.jpeg", "Market research"],
  ["game-dashboard", "gameDashboard.png", "Admin tools"],
  ["sarkari-filing", "sarkarifiling.jpeg", "Public services"],
];
export const projects = [1, 0, 3, 2, 4].map((i) => {
  const [slug, image, category] = assets[i];
  return {
    ...data.projects[i],
    slug,
    image: "/" + image,
    category,
    url: "/work/" + slug + "/",
  };
});
export function dateLabel(value: string | null) {
  if (!value) return "Present";
  return new Date(value + "-01T00:00:00Z").toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
