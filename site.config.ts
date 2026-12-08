import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "KIS Kitchen and Pastries",
  shortName: "KIS Kitchen",
  tagline: "Catering and styled dessert and food table setups for birthdays and milestones in Toronto.",
  category: "Catering and dessert table setups",
  schemaType: "FoodEstablishment",
  area: "Toronto, ON",
  siteUrl: "https://kis-kitchen-and-pastries-ca.vercel.app",

  theme: {
    preset: "catering-events",
    colors: { accent: "#c8373f" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Catering and table setups in Toronto",
    headline: "Catering and dessert table setups",
    subhead: "KIS Kitchen and Pastries creates elegant cuisine, signature pastries and styled catering and dessert table setups for birthdays, milestones and celebrations in Toronto, and travels for events. Send your event details through the order and inquiry form.",
    primaryCta: { label: "Order or inquire", href: "https://docs.google.com/forms/d/e/1FAIpQLSd5PegX1GHq5b7EqdTYp9CjUcqSGYNFKNTrAEn8QuIUypMJ9g/viewform" },
    images: [
      { src: "/images/post-4.jpg", alt: "A grazing table of appetizers and desserts set up for an evening event by KIS Kitchen and Pastries", width: 540, height: 960 },
      { src: "/images/post-5.jpg", alt: "A rustic themed grazing table with pastries, fruit and flowers by KIS Kitchen and Pastries", width: 640, height: 1136 },
      { src: "/images/post-8.jpg", alt: "A colourful fruit and appetizer display on a styled table by KIS Kitchen and Pastries", width: 540, height: 960 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Catering and dessert table setups",
    "Styled milestone birthday tables, including black and gold 50th birthdays",
    "Rustic themed table setups",
    "Toronto based, and we travel for events",
  ],

  about: {
    title: "Welcome to KIS Kitchen and Pastries",
    body: [
      "KIS Kitchen and Pastries is a Toronto catering business known for elegant cuisine, signature pastries, and catering and dessert table setups. Based in Toronto, we also travel for events.",
      "Recent setups include a timeless black and gold table for a 50th birthday, a rustic themed table with every little detail in place, and freshly prepared, neatly packed meals for event catering. We do not just set tables, we create unforgettable experiences.",
    ],
    image: { src: "/images/post-9.jpg", alt: "A black and gold themed 50th birthday table setup by KIS Kitchen and Pastries", width: 640, height: 1136 },
  },

  menu: {
    label: "Offerings",
    title: "Catering and table setups",
    variant: "list",
    showPrices: false,
    priceNote: "Send your event date, guest count and theme through the order and inquiry form.",
    groups: [
      {
        title: "Tables and catering",
        items: [
          { name: "Catering and dessert table setups", description: "Styled food and dessert tables for celebrations." },
          { name: "Milestone birthday tables", description: "Elegant themed tables, such as a black and gold 50th birthday setup." },
          { name: "Rustic themed tables", description: "Rustic and boho inspired table setups with thoughtful details." },
          { name: "Event catering", description: "Freshly prepared and neatly packed meals, ready to enjoy." },
          { name: "Signature pastries", description: "Signature pastries as part of our elegant cuisine." },
        ],
      },
    ],
    footnote: "Toronto, and we travel for events. Order or inquire through the form.",
  },

  gallery: {
    title: "Recent setups",
    items: [
      { src: "/images/post-4.jpg", width: 540, height: 960, alt: "A grazing table of appetizers and desserts set up for an evening event by KIS Kitchen and Pastries", caption: "An evening grazing table", href: "https://www.instagram.com/p/DgDU2CSvvvF/" },
      { src: "/images/post-5.jpg", width: 640, height: 1136, alt: "A rustic themed grazing table with pastries, fruit and flowers by KIS Kitchen and Pastries", caption: "A rustic themed table", href: "https://www.instagram.com/p/Df0aVL7spEG/" },
      { src: "/images/post-8.jpg", width: 540, height: 960, alt: "A colourful fruit and appetizer display on a styled table by KIS Kitchen and Pastries", caption: "A colourful fruit display", href: "https://www.instagram.com/p/Dfht_qyhFw8/" },
      { src: "/images/post-9.jpg", width: 640, height: 1136, alt: "A black and gold themed 50th birthday table setup by KIS Kitchen and Pastries", caption: "A black and gold 50th birthday table", href: "https://www.instagram.com/p/DfhSBbcPiT4/" },
      { src: "/images/post-12.jpg", width: 540, height: 960, alt: "A long styled dessert and appetizer table for a double celebration by KIS Kitchen and Pastries", caption: "A double celebration table", href: "https://www.instagram.com/p/DdkH94FJGT8/" },
      { src: "/images/post-2.jpg", width: 640, height: 1136, alt: "Containers of freshly prepared catering meals with vegetables by KIS Kitchen and Pastries", caption: "Freshly prepared catering meals", href: "https://www.instagram.com/p/Dgm63jxt0pP/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "kispastries",
    embeds: ["https://www.instagram.com/p/DgDU2CSvvvF/", "https://www.instagram.com/p/Df0aVL7spEG/", "https://www.instagram.com/p/DfhSBbcPiT4/"],
  },

  order: {
    label: "How to order",
    title: "Order or inquire",
    intro: "Planning a birthday, milestone or celebration? Send your event details through our order and inquiry form, or send us a message on Instagram. Toronto, and we travel for events.",
    headerCtaLabel: "Order or inquire",
    dmMessage: "Hi KIS Kitchen and Pastries! I would like to inquire about a catering or dessert table setup.\nEvent date:\nGuest count:\nTheme:",
    links: [
      { label: "Order or inquiry form", href: "https://docs.google.com/forms/d/e/1FAIpQLSd5PegX1GHq5b7EqdTYp9CjUcqSGYNFKNTrAEn8QuIUypMJ9g/viewform" },
      { label: "Message on Instagram", href: "https://ig.me/m/kispastries" },
    ],
    note: "Toronto, and we travel for events.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I place an order or inquiry?", a: "Fill in our order and inquiry form, or send us a message on Instagram." },
    { q: "Do you travel for events?", a: "Yes. We are based in Toronto and travel for events." },
    { q: "What can you set up?", a: "Catering and dessert table setups, themed milestone birthday tables, rustic themed tables, and event catering with freshly prepared meals." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/kispastries/" },
      { label: "TikTok", href: "https://www.tiktok.com/@kis.pastries" },
    ],
  },

  seo: {
    title: "KIS Kitchen and Pastries | Catering and dessert tables in Toronto",
    description: "Toronto catering and styled dessert and food table setups for birthdays and milestones. Elegant cuisine and signature pastries. Order or inquire through the form.",
    keywords: ["KIS Kitchen and Pastries", "Toronto dessert table", "Toronto catering", "milestone birthday table Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
