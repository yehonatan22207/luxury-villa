export interface NavLink {
  label: string;
  href: string;
}

export interface RoomItem {
  id: number;
  title: string;
  features: string[];
  image: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  icon: "pool" | "jacuzzi" | "view" | "rooms" | "bath" | "guests" | "group";
}

export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  unit: string;
  highlight?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

export interface AvailabilityFormData {
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
  phone: string;
  email: string;
}

export interface AvailabilityFormErrors {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  fullName?: string;
  phone?: string;
  email?: string;
}
