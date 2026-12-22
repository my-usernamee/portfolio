export type Trip = { slug: "marina-bay" | "albert-park" | "sepang"; gp: string; circuit: string; city: string; year: string; note: string; radio: string; image: string };

export const trips: Trip[] = [
  {
    slug: "marina-bay",
    gp: "Singapore Grand Prix",
    circuit: "Marina Bay Street Circuit",
    city: "Singapore",
    year: "2024 · 2025",
    note: "==Home race==. Watched ==George win it== in 2025, under the lights in humidity you can chew.",
    radio: "george is leading. i repeat, george is leading. nobody wake me up.",
    image: "/images/f1/singapore.jpg",
  },
  {
    slug: "albert-park",
    gp: "Australian Grand Prix",
    circuit: "Albert Park Circuit",
    city: "Melbourne",
    year: "2025",
    note: "Season opener. Saw Hadjar ==crash on the formation lap== of his first ever F1 race, before it had even started.",
    radio: "did he just… on the formation lap? copy. that's racing.",
    image: "/images/f1/melbourne.jpg",
  },
  {
    slug: "sepang",
    gp: "Bahrain Grand Prix in Malaysia",
    circuit: "Sepang International Circuit",
    city: "Kuala Lumpur",
    year: "2026",
    note: "==F1's first race at Sepang since 2017==, standing in as host for Bahrain. I was ==soaking wet== before the race even started.",
    radio: "box box, i'm soaked. the lights haven't even gone out.",
    image: "/images/f1/sepang.jpg",
  },
];

export const wishlist = ["Monza", "Spa-Francorchamps", "Istanbul Park"];

export const fan = {
  team: "Mercedes-AMG Petronas",
  driver: "George Russell",
  number: 63,
  line: "Yes, the teal on this site is ==Petronas teal==. I watch qualifying more carefully than most people watch the race.",
};
