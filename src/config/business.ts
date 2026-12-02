import stage from "@/assets/hero/stage.jpg";
import wedding from "@/assets/gallery/wedding.jpg";
import power from "@/assets/gallery/power.jpg";
import corporate from "@/assets/gallery/corporate.jpg";
import lights from "@/assets/equipment/lights.jpg";
import koelGenerator from "@/assets/equipment/koel-generator.webp";
import logo from "@/assets/vs-lights-logo.png";
export const business = {
  name: "VS Lights & Generators",
  siteUrl: "https://www.vslightsandgenerators.com/",
  yearsOfExperience: 10,
  phone: "+91 7840951518",
  additionalPhones: ["+91 9881408248", "+91 9923560100"],
  whatsapp: "917840951518",
  email: "vslightsandgenerators@gmail.com",
  address: "A/P, Uruli Kanchan, Pune-412202",
  locations: "",
  logo,
  socials: [] as { name: string; url: string }[],
};
function toPhoneHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}
export const phoneHref = toPhoneHref(business.phone);
export const footerPhones = [business.phone, ...business.additionalPhones]
  .filter(Boolean)
  .map((phone) => ({ label: phone, href: toPhoneHref(phone) }));
export const whatsAppHref = business.whatsapp
  ? `https://wa.me/${business.whatsapp.replace(/\D/g, "")}`
  : "";
export const images = { stage, wedding, power, corporate, lights };
export const services = [
  {
    name: "Event Lighting",
    image: stage,
    description: "Set the mood. Shape the atmosphere. Make every celebration feel extraordinary.",
    icon: "light",
  },
  {
    name: "Stage Lighting",
    image: lights,
    description:
      "Sharpy moving-head lights and LED stage lighting for concerts, performances and live shows.",
    icon: "stage",
  },
  {
    name: "Generator Rental",
    image: power,
    description: "Ask about genset rentals from 35 to 250 kVA for indoor and outdoor events.",
    icon: "power",
  },
  {
    name: "Wedding & Decorative Lighting",
    image: wedding,
    description:
      "Decorative lighting for wedding venues, reception stages and outdoor celebrations.",
    icon: "light",
  },
  {
    name: "Corporate & Exhibition Lighting",
    image: corporate,
    description: "Purposeful lighting for conferences, exhibitions and brand experiences.",
    icon: "stage",
  },
  {
    name: "Event Power Solutions",
    image: power,
    description: "Thoughtful power planning and backup arrangements tailored to your event.",
    icon: "power",
  },
];
export const serviceOptions = [
  "Event Lighting",
  "Stage Lighting",
  "Generator Rental",
  "Wedding Lighting",
  "Corporate Event Lighting",
  "Lighting and Generator Package",
  "Other",
];
export const equipment = [
  {
    id: "lights",
    title: "Lights",
    photos: [{ src: lights, alt: "Two moving-head stage lights and a round LED light" }],
    items: ["Sharpy", "Halogen Lights", "LED Lights", "Rice Maal", "Light Tower"],
    service: "Event Lighting",
  },
  {
    id: "generators",
    title: "Generators",
    photos: [{ src: koelGenerator, alt: "KOEL Green generator" }],
    items: ["35 kVA", "62 kVA", "82 kVA", "125 kVA", "250 kVA"],
    service: "Generator Rental",
  },
];
export const faqs = [
  [
    "What types of events do you provide lighting for?",
    "We plan lighting for weddings, receptions, corporate events, exhibitions, live performances and private celebrations. Share your event details to discuss a suitable arrangement.",
  ],
  [
    "Do you provide generators for outdoor events?",
    "Outdoor generator arrangements can be discussed as part of your enquiry. Availability and the appropriate setup depend on your event requirements and location.",
  ],
  [
    "Can I book lighting and generator services together?",
    "Yes, you can request a lighting and generator package. We will discuss the lighting plan and power requirements together.",
  ],
  [
    "How can I request a quotation?",
    "Complete the enquiry form with your event date, location and required services so we can understand your requirements.",
  ],
  [
    "How early should I book my event requirements?",
    "Enquire as soon as your date and venue are decided. Equipment availability and setup arrangements can then be discussed.",
  ],
  [
    "Can lighting arrangements be customized?",
    "Tell us about your venue, theme and preferred atmosphere. The proposed lighting arrangement can be tailored to these requirements.",
  ],
  [
    "How do I know what generator capacity my event requires?",
    "Share the equipment and power needs of your event. Capacity should be assessed against the actual connected load and setup, rather than guessed.",
  ],
  [
    "Which locations do you serve?",
    "Include your venue location in your enquiry. We will confirm whether your event can be supported.",
  ],
];
