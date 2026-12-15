const businessNumber = "919016815103";
export const instagram = "https://www.instagram.com/twistyy.craft/";
export function whatsapp(
  message = "Hi Twistyy.craft! I'd love to know more about your handmade flowers.",
) {
  // A field length limit can cut an emoji in half. URLSearchParams safely
  // replaces isolated surrogates instead of throwing during checkout.
  const query = new URLSearchParams({ text: message });
  return "https://wa.me/" + businessNumber + "?" + query.toString();
}
export const products = [
  { slug: "blush-tulip", name: "Blush Tulip", kind: 2, cat: 2, price: 50 },
  { slug: "rosy-meadow", name: "Rosy Meadow", kind: 3, cat: 3, price: null },
  { slug: "daisy-charm", name: "Daisy Charm", kind: 1, cat: 1, price: 18 },
  { slug: "vanilla-daisy", name: "Vanilla Daisy", kind: 5, cat: 2, price: 50 },
  { slug: "lilac-garden", name: "Lilac Garden", kind: 4, cat: 3, price: null },
];
export type Product = (typeof products)[number];
export const priceLabel = (product: Product) =>
  product.price === null ? "Price on enquiry" : "From ₹" + product.price;
