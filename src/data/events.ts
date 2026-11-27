import type { Event } from "@/types";

/** Helper: date N days from today at a given hour (local time → ISO string) */
function daysFromNow(days: number, hour = 18) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

/**
 * 20 sample events — mock "database".
 * Interview tip: in a real app this would come from an API / Postgres.
 * For a fresher portfolio, a typed array is enough and easy to explain.
 */
export const events: Event[] = [
  {
    id: "evt-01",
    title: "Neon Nights Live",
    slug: "neon-nights-live",
    description:
      "An evening of indie and electronic artists under city lights. Food trucks, open seating, and late-night sets.",
    bannerUrl:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80",
    venue: "Harbor Amphitheatre",
    city: "Mumbai",
    startDate: daysFromNow(12),
    endDate: daysFromNow(12, 23),
    capacity: 400,
    price: 1499,
    isFeatured: true,
    categoryId: "cat-music",
    organizerId: "user-organizer",
  },
  {
    id: "evt-02",
    title: "Next.js Builders Meetup",
    slug: "nextjs-builders-meetup",
    description:
      "Talks on App Router, server actions, and shipping portfolio apps. Networking + lightning demos.",
    bannerUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    venue: "WeWork BKC",
    city: "Mumbai",
    startDate: daysFromNow(7),
    endDate: daysFromNow(7, 21),
    capacity: 80,
    price: 0,
    isFeatured: true,
    categoryId: "cat-tech",
    organizerId: "user-organizer",
  },
  {
    id: "evt-03",
    title: "Sunrise Trail Run",
    slug: "sunrise-trail-run",
    description:
      "5K and 10K trails through the hills. Medals for finishers, hydration stations, and post-run brunch.",
    bannerUrl:
      "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1200&q=80",
    venue: "Sanjay Gandhi National Park",
    city: "Mumbai",
    startDate: daysFromNow(21, 6),
    endDate: daysFromNow(21, 10),
    capacity: 200,
    price: 499,
    isFeatured: false,
    categoryId: "cat-sports",
    organizerId: "user-organizer",
  },
  {
    id: "evt-04",
    title: "Canvas & Chai Workshop",
    slug: "canvas-and-chai-workshop",
    description:
      "Beginner acrylic painting with tea tasting. All materials included — leave with your own canvas.",
    bannerUrl:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1200&q=80",
    venue: "Art House Studio",
    city: "Pune",
    startDate: daysFromNow(9),
    endDate: daysFromNow(9, 21),
    capacity: 30,
    price: 899,
    isFeatured: true,
    categoryId: "cat-arts",
    organizerId: "user-organizer",
  },
  {
    id: "evt-05",
    title: "Street Food Carnival",
    slug: "street-food-carnival",
    description:
      "40+ stalls, live cooking battles, and dessert alley. Family-friendly evening under fairy lights.",
    bannerUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80",
    venue: "Phoenix Marketcity Lawn",
    city: "Bengaluru",
    startDate: daysFromNow(15),
    endDate: daysFromNow(15, 22),
    capacity: 1000,
    price: 299,
    isFeatured: true,
    categoryId: "cat-food",
    organizerId: "user-organizer",
  },
  {
    id: "evt-06",
    title: "Founders Fireside Chat",
    slug: "founders-fireside-chat",
    description:
      "Early-stage founders share fundraising lessons and hiring tips. Q&A with a local VC panel.",
    bannerUrl:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80",
    venue: "91springboard Koramangala",
    city: "Bengaluru",
    startDate: daysFromNow(5),
    endDate: daysFromNow(5, 20),
    capacity: 60,
    price: 0,
    isFeatured: false,
    categoryId: "cat-business",
    organizerId: "user-organizer",
  },
  {
    id: "evt-07",
    title: "Jazz Under the Stars",
    slug: "jazz-under-the-stars",
    description:
      "Smooth jazz quartet on the rooftop. Soft seating, mocktails, and city skyline views.",
    bannerUrl:
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&q=80",
    venue: "Skydeck Rooftop",
    city: "Delhi",
    startDate: daysFromNow(18),
    endDate: daysFromNow(18, 22),
    capacity: 120,
    price: 1799,
    isFeatured: false,
    categoryId: "cat-music",
    organizerId: "user-organizer",
  },
  {
    id: "evt-08",
    title: "AI Product Hack Night",
    slug: "ai-product-hack-night",
    description:
      "Build a tiny AI feature in 4 hours. Mentors on site, free pizza, and prizes for top demos.",
    bannerUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    venue: "Innovation Hub",
    city: "Hyderabad",
    startDate: daysFromNow(11),
    endDate: daysFromNow(11, 22),
    capacity: 100,
    price: 0,
    isFeatured: true,
    categoryId: "cat-tech",
    organizerId: "user-organizer",
  },
  {
    id: "evt-09",
    title: "City Cricket League Finals",
    slug: "city-cricket-league-finals",
    description:
      "Watch the season finals live. Food court, live commentary, and fan zone activities.",
    bannerUrl:
      "https://images.unsplash.com/photo-1540747916387-4c69add1bcd8?w=1200&q=80",
    venue: "Municipal Stadium",
    city: "Chennai",
    startDate: daysFromNow(28),
    endDate: daysFromNow(28, 22),
    capacity: 2500,
    price: 399,
    isFeatured: false,
    categoryId: "cat-sports",
    organizerId: "user-organizer",
  },
  {
    id: "evt-10",
    title: "Photography Walk: Old Town",
    slug: "photography-walk-old-town",
    description:
      "Guided street photography walk through heritage lanes. Bring any camera — phones welcome.",
    bannerUrl:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&q=80",
    venue: "Charminar Gate",
    city: "Hyderabad",
    startDate: daysFromNow(6),
    endDate: daysFromNow(6, 11),
    capacity: 25,
    price: 599,
    isFeatured: false,
    categoryId: "cat-arts",
    organizerId: "user-organizer",
  },
  {
    id: "evt-11",
    title: "Craft Beer Tasting Night",
    slug: "craft-beer-tasting-night",
    description:
      "Six local brews with a sommelier guide. Light snacks included. 21+ only.",
    bannerUrl:
      "https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=1200&q=80",
    venue: "The Brewery District",
    city: "Pune",
    startDate: daysFromNow(14),
    endDate: daysFromNow(14, 21),
    capacity: 50,
    price: 1299,
    isFeatured: false,
    categoryId: "cat-food",
    organizerId: "user-organizer",
  },
  {
    id: "evt-12",
    title: "Product Management 101",
    slug: "product-management-101",
    description:
      "Half-day workshop on user stories, prioritization, and roadmaps for aspiring PMs.",
    bannerUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
    venue: "CoWrks Indiranagar",
    city: "Bengaluru",
    startDate: daysFromNow(20),
    endDate: daysFromNow(20, 17),
    capacity: 45,
    price: 1999,
    isFeatured: false,
    categoryId: "cat-business",
    organizerId: "user-organizer",
  },
  {
    id: "evt-13",
    title: "Acoustic Open Mic",
    slug: "acoustic-open-mic",
    description:
      "Sign up for a 10-minute slot or just listen. Friendly crowd, free entry, tip jar for performers.",
    bannerUrl:
      "https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=1200&q=80",
    venue: "Cafe Mocha",
    city: "Delhi",
    startDate: daysFromNow(3),
    endDate: daysFromNow(3, 21),
    capacity: 70,
    price: 0,
    isFeatured: false,
    categoryId: "cat-music",
    organizerId: "user-organizer",
  },
  {
    id: "evt-14",
    title: "DevOps Crash Course",
    slug: "devops-crash-course",
    description:
      "Docker, CI/CD, and deploying a Next.js app to Vercel. Hands-on labs included.",
    bannerUrl:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=1200&q=80",
    venue: "TechPark Auditorium",
    city: "Chennai",
    startDate: daysFromNow(25),
    endDate: daysFromNow(25, 17),
    capacity: 90,
    price: 2499,
    isFeatured: false,
    categoryId: "cat-tech",
    organizerId: "user-organizer",
  },
  {
    id: "evt-15",
    title: "Yoga in the Park",
    slug: "yoga-in-the-park",
    description:
      "Morning outdoor yoga for all levels. Mats provided. Stay for herbal tea after class.",
    bannerUrl:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80",
    venue: "Cubbon Park Lawn",
    city: "Bengaluru",
    startDate: daysFromNow(4, 7),
    endDate: daysFromNow(4, 8),
    capacity: 40,
    price: 199,
    isFeatured: false,
    categoryId: "cat-sports",
    organizerId: "user-organizer",
  },
  {
    id: "evt-16",
    title: "Pottery for Beginners",
    slug: "pottery-for-beginners",
    description:
      "Wheel throwing basics with a local ceramicist. Take home a piece after firing week.",
    bannerUrl:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&q=80",
    venue: "Clay Lab",
    city: "Mumbai",
    startDate: daysFromNow(16),
    endDate: daysFromNow(16, 20),
    capacity: 16,
    price: 1599,
    isFeatured: false,
    categoryId: "cat-arts",
    organizerId: "user-organizer",
  },
  {
    id: "evt-17",
    title: "Farm-to-Table Dinner",
    slug: "farm-to-table-dinner",
    description:
      "Five-course seasonal menu from nearby farms. Chef's table seating only.",
    bannerUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    venue: "Green Acre Farm",
    city: "Pune",
    startDate: daysFromNow(22),
    endDate: daysFromNow(22, 22),
    capacity: 32,
    price: 3499,
    isFeatured: true,
    categoryId: "cat-food",
    organizerId: "user-organizer",
  },
  {
    id: "evt-18",
    title: "Startup Pitch Night",
    slug: "startup-pitch-night",
    description:
      "Ten startups pitch to angels. Audience votes for the People's Choice award.",
    bannerUrl:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=80",
    venue: "T-Hub Stage",
    city: "Hyderabad",
    startDate: daysFromNow(10),
    endDate: daysFromNow(10, 21),
    capacity: 150,
    price: 0,
    isFeatured: false,
    categoryId: "cat-business",
    organizerId: "user-organizer",
  },
  {
    id: "evt-19",
    title: "Retro Vinyl Listening Party",
    slug: "retro-vinyl-listening-party",
    description:
      "Bring a favorite LP or borrow from the house collection. Chill vibes and vinyl trivia.",
    bannerUrl:
      "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=1200&q=80",
    venue: "Record Room",
    city: "Delhi",
    startDate: daysFromNow(8),
    endDate: daysFromNow(8, 22),
    capacity: 35,
    price: 349,
    isFeatured: false,
    categoryId: "cat-music",
    organizerId: "user-organizer",
  },
  {
    id: "evt-20",
    title: "TypeScript Deep Dive",
    slug: "typescript-deep-dive",
    description:
      "Generics, utility types, and typing Next.js apps well. Live coding with Q&A.",
    bannerUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
    venue: "Online + Anna Nagar Hub",
    city: "Chennai",
    startDate: daysFromNow(13),
    endDate: daysFromNow(13, 17),
    capacity: 75,
    price: 999,
    isFeatured: false,
    categoryId: "cat-tech",
    organizerId: "user-organizer",
  },
];

export function getEventBySlug(slug: string) {
  return events.find((e) => e.slug === slug);
}

export function getEventById(id: string) {
  return events.find((e) => e.id === id);
}

export function getFeaturedEvents() {
  return events.filter((e) => e.isFeatured);
}

export function getEventsByOrganizer(organizerId: string) {
  return events.filter((e) => e.organizerId === organizerId);
}
