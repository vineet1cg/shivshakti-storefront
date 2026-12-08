export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  relativeTime: string;
  quote: string;
}

export const REVIEW_SUMMARY = {
  rating: 5.0,
  totalCount: 10,
  source: "Google Reviews",
  pricePerPerson: "₹200–400",
} as const;

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-srikkant",
    author: "Srikkant Nair",
    rating: 5,
    relativeTime: "Recent",
    quote: "Excellent food — I have been coming here for the last five years. Great food and nice people.",
  },
  {
    id: "rev-gourav",
    author: "Gourav Prajapat",
    rating: 5,
    relativeTime: "Recent",
    quote: "Best food in Gandhinagar.",
  },
  {
    id: "rev-ae-gaming",
    author: "AE gaming is live",
    rating: 5,
    relativeTime: "Recent",
    quote: "Best service and best foods.",
  },
  {
    id: "rev-nilesh",
    author: "Nilesh Prajapati",
    rating: 5,
    relativeTime: "Recent",
    quote: "Excellent response.",
  },
  {
    id: "rev-fiza",
    author: "Fiza S",
    rating: 5,
    relativeTime: "Recent",
    quote: "Best food corner.",
  },
  {
    id: "rev-anil",
    author: "Anil Prajapati",
    rating: 5,
    relativeTime: "Recent",
    quote: "Best food.",
  },
];
