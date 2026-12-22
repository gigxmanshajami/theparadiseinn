import resortJson from "./resort.json";

export type ImageScene =
  | "valley"
  | "hills"
  | "reservoir"
  | "room"
  | "suite"
  | "dining"
  | "exterior"
  | "moments";

export interface ResortImage {
  src: string;
  alt: string;
  placeholderLabel: string;
  scene: ImageScene;
  caption?: string;
}

export interface MenuItem {
  name: string;
  description: string;
  category: string;
  priceInr: number | null;
  dietary: "vegetarian" | "nonVegetarian" | "unconfirmed";
  image?: ResortImage;
  featured?: boolean;
  sample: boolean;
}

export interface RoomCategory {
  name: string;
  description: string;
  amenities: string[];
  capacity: number | null;
  priceInr: number | null;
  sample: boolean;
  image: ResortImage;
}

export interface ResortConfig {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    location: string;
    description: string;
  };
  logo: {
    wordmarkTop: string;
    wordmarkBottom: string;
    compactBottom: string;
    accentColor: string;
    lightAccentColor: string;
    motif: string;
  };
  navigation: { label: string; href: string }[];
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryAction: string;
    note: string;
    details: string[];
    image: ResortImage;
  };
  about: {
    eyebrow: string;
    heading: string;
    body: string;
    highlights: string[];
    linkLabel: string;
    image: ResortImage;
  };
  destination: {
    eyebrow: string;
    heading: string;
    body: string;
    experiences: { number: string; title: string; description: string }[];
    images: ResortImage[];
  };
  rooms: {
    eyebrow: string;
    heading: string;
    description: string;
    currency: string;
    categories: RoomCategory[];
  };
  amenities: { title: string; description: string; icon?: string }[];
  experiences: {
    eyebrow: string;
    heading: string;
    description: string;
    items: { number: string; title: string; description: string; icon: string }[];
  };
  dining: {
    eyebrow: string;
    heading: string;
    description: string;
    featuredEyebrow: string;
    featuredHeading: string;
    featuredNote: string;
    categories: string[];
    menu: MenuItem[];
    image: ResortImage;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    description: string;
    images: ResortImage[];
  };
  location: {
    eyebrow: string;
    heading: string;
    address: string;
    latitude: number | null;
    longitude: number | null;
    googleMapsEmbedUrl: string;
    directionsUrl: string;
    nearbyAttractions: string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    reservationEyebrow: string;
    reservationHeading: string;
    phone: string;
    whatsapp: string;
    email: string;
    checkIn: string;
    checkOut: string;
  };
  reservation: {
    endpointUrl: string;
    roomPreferences: string[];
    note: string;
  };
  socialLinks: { label: string; url: string }[];
  footer: { closingLine: string; copyright: string };
}

const resortData = resortJson as ResortConfig;

export default resortData;

