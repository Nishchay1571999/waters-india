export const SITE_URL = "https://waters-india.vercel.app";
export const PHONE = "+91 97408 90400";
export const PHONE_HREF = "tel:+919740890400";
export const EMAIL = "watersindia2019@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/waters_india_shashi/";
export const MAP_HREF =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("7th Main Road, Muneshwara Nagar, Hosapalya, Bangalore, Karnataka");

export const whatsapp = (text: string) =>
  `https://wa.me/919740890400?text=${encodeURIComponent(text)}`;

export const HELLO = whatsapp(
  "Hello Waters India, I would like to know more about your services."
);
