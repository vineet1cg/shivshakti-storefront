export interface PhoneContact {
  label: string;
  display: string;
  digits: string;
  telHref: string;
  whatsappHref: string;
}

export const BUSINESS = {
  name: "Maha Shiv Shakti Special Bhajipav",
  shortName: "Maha Shiv Shakti",
  listingTitle: "Maha Shiv Shakti Bhajipav GH-5",
  proprietor: "R. M. Prajapati",
  tagline: "Pure Veg Chopati Dining — Bhajipav, Dosas, Chinese, Dalbati & Pizza",
  description:
    "Pure vegetarian family restaurant at GH-5 Chopati, Sector 16, Gandhinagar. Known for authentic Bhajipav, Veg Pulav, South Indian Dosas, Indo-Chinese starters & noodles, Hot & Sour and Manchow Soups, Special Tadka Dalbati, and Italian Pizza freshly prepared with Amul Butter and Amul Paneer.",
  establishedYear: 1996,
  dietaryLabel: "100% Pure Vegetarian",
  ingredients: ["Amul Butter", "Amul Paneer"],
  prepTimeNote: "Every order is prepared fresh — please allow a minimum of 20 minutes.",
  seatingNote: "Open-air Chopati seating and takeaway available daily.",
  address: {
    shopNumber: "Shop No-78",
    area: "GH-5 Chopati, GH Road, Sector 16",
    city: "Gandhinagar",
    state: "Gujarat",
    postalCode: "382016",
    country: "India",
    full: "Shop No-78, GH-5 Chopati, GH Road, Sector 16, Gandhinagar, Gujarat 382016",
  },
  coordinates: {
    lat: 23.232235,
    lng: 72.6496723,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=23.2322350,72.6496723",
    embedUrl: "https://maps.google.com/maps?q=23.2322350,72.6496723&z=17&output=embed",
  },
  hours: {
    summary: "Monday – Sunday, 3:30 PM – 11:00 PM",
    openTime: "15:30",
    closeTime: "23:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  priceRange: "₹200–400 per person",
  phones: [
    {
      label: "Primary",
      display: "+91 70414 60078",
      digits: "7041460078",
      telHref: "tel:+917041460078",
      whatsappHref: "https://wa.me/917041460078",
    },
    {
      label: "Secondary",
      display: "+91 97231 63540",
      digits: "9723163540",
      telHref: "tel:+919723163540",
      whatsappHref: "https://wa.me/919723163540",
    },
  ] satisfies PhoneContact[],
  socials: {
    instagram: {
      label: "Instagram",
      handle: "@mahashivshaktigh5",
      url: "https://www.instagram.com/mahashivshaktigh5/",
    },
    youtube: {
      label: "YouTube",
      handle: "@mahashivshaktigh5",
      url: "https://www.youtube.com/@mahashivshaktigh5",
    },
    facebook: {
      label: "Facebook",
      handle: "Maha Shiv Shakti Bhajipav GH-5",
      url: "https://www.facebook.com/profile.php?id=61597472435858",
    },
  },
} as const;
