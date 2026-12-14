export interface ActivityItem {
  id: string;
  slug: string;
  title: string;
  category: "social" | "religious";
  categoryLabel: string;
  date: string;
  location: string;
  image: string;
  summary: string;
  content: string[];
  highlights: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "orphanage" | "food-drive" | "community-aid" | "fellowship";
  categoryLabel: string;
}

export const TRUST_INFO = {
  name: "Loving Hands Charitable Trust",
  shortName: "LHCT",
  tagline: "Loving God, Serving People",
  quote:
    "Love is a fruit in season at all times, and within reach of every hand.",
  scripture:
    "Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction, and to keep himself unspotted from the world.",
  scriptureRef: "James 1:27",
  foundedYear: "2018",
  address:
    "8-2-293/82/BNN/200, Ground Floor, Babu Naidu Nagar, Film Nagar, Shaikpet, Hyderabad - 500096, Telangana, India",
  shortAddress: "Film Nagar, Shaikpet, Hyderabad - 500096",
  phones: [
    { display: "040-20010087", href: "tel:040-20010087" },
    { display: "+91 97043 14487", href: "tel:+919704314487" },
  ],
  email: "lhctrust2018@gmail.com",
  founder: {
    name: "Dr. B. Peter",
    role: "Founder & Chairman",
    image: "/images/pages/founder-dr-b-peter.jpeg",
  },
  bankDetails: {
    accountName: "Loving Hands Charitable Trust",
    bankName: "State Bank of India (SBI)",
    accountNumber: "40209767666",
    ifscCode: "SBIN0016524",
    googlePay: "9491218787",
    qrImage: "/images/pages/donate-qr.jpeg",
  },
} as const;

export const HERO_SLIDES = [
  {
    id: "orphanage-care",
    image: "/images/hero/hero-1.jpeg",
    badge: "Children's Care & Orphanage",
    title: "Nurturing Young Lives with Love & Dignity",
    subtitle:
      "Providing safe shelter, nutritious meals, education support, and a loving family environment for children in need at our Film Nagar home.",
    primaryCta: { label: "Support a Child", href: "/donate" },
    secondaryCta: { label: "Our Story", href: "/about" },
  },
  {
    id: "orphanage-opening",
    image: "/images/hero/hero-3.jpeg",
    badge: "Milestone • 09 March 2025",
    title: "LHCT Orphanage Grand Opening & Community Outreach",
    subtitle:
      "Rooted in Christian faith and compassion since 2018, reaching families, widows, the elderly, and vulnerable children across Hyderabad.",
    primaryCta: { label: "View Activities", href: "/activities" },
    secondaryCta: { label: "Explore Gallery", href: "/gallery" },
  },
  {
    id: "medical-aid",
    image: "/images/hero/hero-2.jpeg",
    badge: "Direct Family & Medical Aid",
    title: "Standing Beside Families in Times of Crisis",
    subtitle:
      "Extending practical financial relief, hospital assistance, and heartfelt prayer to individuals facing illness and hardship.",
    primaryCta: { label: "Get Involved", href: "/donate" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },
] as const;

export const ACTIVITIES: ActivityItem[] = [
  {
    id: "1",
    slug: "community-food-support-drive",
    title: "Community Food Support Drive",
    category: "social",
    categoryLabel: "Social",
    date: "25 Jul 2026",
    location: "Shaikpet & Film Nagar, Hyderabad",
    image: "/images/gallery/gallery-05.jpeg",
    summary:
      "Providing food essentials and daily necessities to underprivileged families in and around Shaikpet, Hyderabad.",
    content: [
      "Providing food essentials and daily necessities to underprivileged families in and around Shaikpet, Hyderabad.",
      "Through regular ration kit distributions and hot meal outreach near hospitals and neighborhoods across Jubilee Hills and Shaikpet, Loving Hands Charitable Trust ensures that daily-wage earners, widows, and struggling households receive timely nourishment with respect and care.",
      "Each care package includes staple grains, groceries, and essential supplies prepared with the generous support of community donors and volunteers.",
    ],
    highlights: [
      "Essential dry ration kits distributed to families & widows",
      "Freshly prepared food packets shared with street-side & hospital-visiting families",
      "Direct outreach across Babu Naidu Nagar, Film Nagar, and Shaikpet",
    ],
  },
  {
    id: "2",
    slug: "sunday-fellowship-prayer-meeting",
    title: "Sunday Fellowship & Prayer Meeting",
    category: "religious",
    categoryLabel: "Religious",
    date: "25 Jul 2026",
    location: "Babu Naidu Nagar, Film Nagar, Hyderabad",
    image: "/images/gallery/gallery-08.jpeg",
    summary:
      "A weekly gathering for prayer, worship and Christian fellowship, open to all who wish to join.",
    content: [
      "A weekly gathering for prayer, worship and Christian fellowship, open to all who wish to join.",
      "Led by Dr. B. Peter and our ministry team, our fellowship brings neighbors, families, and believers together in worship, scripture encouragement, and intercessory prayer for the sick, the elderly, and the broken-hearted.",
      "Every gathering reflects our guiding motto — Loving God, Serving People — pairing spiritual encouragement with practical care for anyone walking through a difficult season.",
    ],
    highlights: [
      "Weekly scripture teaching, worship, and community prayer",
      "Open doors for families, elders, and youth in Film Nagar",
      "Pastoral counseling and fellowship support for households in distress",
    ],
  },
  {
    id: "3",
    slug: "lhct-orphanage-home-care",
    title: "LHCT Orphanage & Children's Care Home",
    category: "social",
    categoryLabel: "Social",
    date: "09 Mar 2025",
    location: "Film Nagar, Jubilee Hills, Hyderabad",
    image: "/images/hero/hero-1.jpeg",
    summary:
      "Inaugurated on March 9, 2025, our children's home provides daily meals, care, schooling support, and warmth for orphaned and vulnerable children.",
    content: [
      "On March 9, 2025, Loving Hands Charitable Trust celebrated the Grand Opening Ceremony of the LHCT Orphanage in Film Nagar, Hyderabad — fulfilling a long-held vision to give fatherless and underprivileged children a safe, joyful home.",
      "Every day, children at the home share nutritious meals together, receive educational guidance, celebrate festivals in community, and grow up surrounded by mentors who care deeply for their well-being and future.",
    ],
    highlights: [
      "Daily nutritious meals and safe residential care",
      "Schooling, study mentorship, and personal growth activities",
      "Joyful community celebrations and moral values formation",
    ],
  },
  {
    id: "4",
    slug: "medical-and-widow-relief-assistance",
    title: "Medical & Widow Welfare Assistance",
    category: "social",
    categoryLabel: "Social",
    date: "14 Mar 2026",
    location: "Hyderabad, Telangana",
    image: "/images/gallery/gallery-04.jpeg",
    summary:
      "Extending direct financial aid, medical equipment, and essential support to patients, widows, and elderly community members.",
    content: [
      "Inspired by James 1:27, Loving Hands Charitable Trust stands alongside widows, senior citizens, and families confronting sudden medical emergencies.",
      "Our team personally visits homes and families to hand over financial assistance cheques, therapeutic and health equipment, clothing, and household provisions so no one feels forgotten during illness or bereavement.",
    ],
    highlights: [
      "Direct cheque & financial relief for urgent medical treatments",
      "Dedicated support kits for widows and senior citizens",
      "Home visits offering encouragement, care, and prayer",
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g-01",
    src: "/images/gallery/gallery-01.jpeg",
    alt: "Volunteers distributing food packets to community members in Hyderabad",
    caption: "Street-side food packet distribution for daily-wage workers and elderly citizens",
    category: "food-drive",
    categoryLabel: "Food & Relief Drives",
  },
  {
    id: "g-02",
    src: "/images/gallery/gallery-02.jpeg",
    alt: "Dr. B. Peter handing over a Loving Hands Charitable Trust relief kit to a woman",
    caption: "Monthly grocery & essentials kit handed over at our Film Nagar centre",
    category: "food-drive",
    categoryLabel: "Food & Relief Drives",
  },
  {
    id: "g-03",
    src: "/images/gallery/gallery-03.jpeg",
    alt: "Trust volunteer presenting an essential provision kit to an elderly woman",
    caption: "Widow & senior welfare outreach with essential household provisions",
    category: "community-aid",
    categoryLabel: "Medical & Family Aid",
  },
  {
    id: "g-04",
    src: "/images/gallery/gallery-04.jpeg",
    alt: "Dr. B. Peter and community elders presenting a medical aid cheque to a family",
    caption: "Direct financial assistance cheque presented to a family for medical care",
    category: "community-aid",
    categoryLabel: "Medical & Family Aid",
  },
  {
    id: "g-05",
    src: "/images/gallery/gallery-05.jpeg",
    alt: "Loving Hands team distributing food packets from a vehicle near Sudha Hospitals",
    caption: "Food support drive reaching patients' families and passersby near local hospitals",
    category: "food-drive",
    categoryLabel: "Food & Relief Drives",
  },
  {
    id: "g-06",
    src: "/images/gallery/gallery-06.jpeg",
    alt: "Children seated together sharing a freshly cooked meal at the children's home",
    caption: "Daily hot meals shared together by the children at our care home",
    category: "orphanage",
    categoryLabel: "Orphanage & Children",
  },
  {
    id: "g-07",
    src: "/images/gallery/gallery-07.jpeg",
    alt: "Dr. B. Peter presenting a festive gift pack to a family",
    caption: "Festive season clothing & family gift outreach in Hyderabad",
    category: "community-aid",
    categoryLabel: "Medical & Family Aid",
  },
  {
    id: "g-08",
    src: "/images/gallery/gallery-08.jpeg",
    alt: "Evening community fellowship and relief distribution led by Dr. B. Peter",
    caption: "Evening community fellowship, prayer, and ration kit distribution",
    category: "fellowship",
    categoryLabel: "Events & Fellowship",
  },
  {
    id: "g-09",
    src: "/images/gallery/gallery-09.jpeg",
    alt: "Dr. B. Peter gifting a therapeutic health device to a community beneficiary",
    caption: "Health & wellness assistance provided to a beneficiary in Film Nagar",
    category: "community-aid",
    categoryLabel: "Medical & Family Aid",
  },
  {
    id: "g-10",
    src: "/images/gallery/gallery-10.jpeg",
    alt: "Dr. B. Peter distributing a Loving Hands grocery support bag to a man",
    caption: "Direct family ration assistance at the Trust office in Babu Naidu Nagar",
    category: "food-drive",
    categoryLabel: "Food & Relief Drives",
  },
  {
    id: "g-11",
    src: "/images/gallery/gallery-11.jpeg",
    alt: "Children enjoying a special meal together at the orphanage",
    caption: "Children enjoying a festive meal together at the LHCT Orphanage",
    category: "orphanage",
    categoryLabel: "Orphanage & Children",
  },
  {
    id: "g-12",
    src: "/images/gallery/gallery-12.jpeg",
    alt: "Children lighting sparklers together in celebration at the home",
    caption: "Joyful evening festival celebrations with sparklers at the children's home",
    category: "orphanage",
    categoryLabel: "Orphanage & Children",
  },
  {
    id: "g-13",
    src: "/images/gallery/gallery-13.jpeg",
    alt: "Volunteer sharing treats and spending time with boys seated on a colorful mat",
    caption: "Visiting well-wishers sharing snacks and fellowship with the children",
    category: "orphanage",
    categoryLabel: "Orphanage & Children",
  },
  {
    id: "g-14",
    src: "/images/gallery/gallery-14.jpeg",
    alt: "Dr. B. Peter with children during an educational and fellowship session",
    caption: "Classroom learning, mentoring, and prayer time with the children",
    category: "fellowship",
    categoryLabel: "Events & Fellowship",
  },
  {
    id: "g-15",
    src: "/images/gallery/gallery-15.jpeg",
    alt: "Loving Hands Charitable Trust official scripture and support details card",
    caption: "Our guiding scripture (James 1:27) and direct support channels",
    category: "fellowship",
    categoryLabel: "Events & Fellowship",
  },
  {
    id: "g-16",
    src: "/images/gallery/gallery-16.jpeg",
    alt: "Children gathered attentively in a classroom session",
    caption: "Children gathered for evening study and values education",
    category: "orphanage",
    categoryLabel: "Orphanage & Children",
  },
];
