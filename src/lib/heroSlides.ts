/**
 * Homepage banner slides. Edit the wording, links or photos here.
 *
 * Photos are free under the Unsplash License (commercial use allowed, no credit required).
 * To swap one, copy the photo's images.unsplash.com address (the part up to "photo-…") into `image.src`.
 */
export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  image: { src: string; alt: string; credit: string; page: string };
};

export const heroSlides: HeroSlide[] = [
  {
    id: "karislab",
    eyebrow: "Technology · Intelligence · Impact",
    title: "Building intelligent solutions for a changing world.",
    text: "We bring together technology, data and human insight to solve meaningful problems and create lasting value.",
    primary: { label: "Explore our solutions", href: "/solutions" },
    secondary: { label: "Who we are", href: "/about" },
    image: {
      src: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4",
      alt: "A team working together around a table with laptops",
      credit: "Christina @ wocintechchat.com",
      page: "https://unsplash.com/photos/group-of-people-sitting-beside-rectangular-wooden-table-with-laptops-faEfWCdOKIg",
    },
  },
  {
    id: "infrastructure",
    eyebrow: "Digital infrastructure",
    title: "Practical solutions for real-world systems.",
    text: "We bring technology and better data to essential services, starting with water utilities: fewer losses, more reliable data and smarter networks.",
    primary: { label: "See our water utility work", href: "/consulting#water-utility" },
    image: {
      src: "https://images.unsplash.com/photo-1533163238111-4a7ced54f2e4",
      alt: "Aerial view of water treatment tanks",
      credit: "Unsplash",
      page: "https://unsplash.com/photos/water-treatment-tanks-from-above-6wSevhW1Dzc",
    },
  },
  {
    id: "consulting",
    eyebrow: "Consulting",
    title: "Strategy, structure and performance, built with your team.",
    text: "Hands-on advisory work that takes leadership teams from an honest view of where they stand to a plan they can carry out.",
    primary: { label: "Explore consulting", href: "/consulting" },
    secondary: { label: "Talk to us", href: "/contact" },
    image: {
      src: "https://images.unsplash.com/photo-1758873269035-aae0e1fd3422",
      alt: "A colleague presenting at a whiteboard to a team in a modern office",
      credit: "Vitaly Gariev",
      page: "https://unsplash.com/photos/team-collaborating-around-a-whiteboard-in-a-modern-office-K0aM-ztA76Q",
    },
  },
];
