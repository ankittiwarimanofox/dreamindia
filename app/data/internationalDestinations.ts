// Cards in the "International Destinations" scroller on the home page.
// Edit prices here. Set price to null to show "Price on request".
// Photos: free Unsplash photos in /public/images as intl-<id>-400.webp and intl-<id>-800.webp (4:5).
export type InternationalDestination = {
  id: string;
  name: string;
  alt: string;
  highlights: string;
  nights: number | null;
  days: number | null;
  /** Starting price per person in INR */
  price: number | null;
};

export const internationalDestinations: InternationalDestination[] = [
  { id: "vietnam", name: "Vietnam", alt: "Cruise boats among the limestone islands of Ha Long Bay, Vietnam", highlights: "Hanoi • Halong Bay • Da Nang", nights: 5, days: 6, price: 28000 },
  { id: "thailand", name: "Thailand", alt: "Longtail boats on a beach near Krabi, Thailand", highlights: "Bangkok • Pattaya • Coral Island", nights: 4, days: 5, price: 14000 },
  { id: "bali", name: "Bali", alt: "Ulun Danu Beratan temple on the lake in Bali, Indonesia", highlights: "Temples • Beaches • Waterfalls", nights: 4, days: 5, price: 15500 },
  { id: "dubai", name: "Dubai", alt: "Burj Khalifa and the Dubai skyline at sunset", highlights: "Dubai • Abu Dhabi", nights: 5, days: 6, price: 60000 },
  { id: "singapore", name: "Singapore", alt: "Marina Bay Sands and the ArtScience Museum in Singapore", highlights: "Singapore city tour", nights: 3, days: 4, price: 42000 },
  { id: "maldives", name: "Maldives", alt: "Overwater villas on a turquoise lagoon in the Maldives", highlights: "Island resorts • Water villas", nights: null, days: null, price: null },
];
