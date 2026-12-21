export const ARTIST_NAME = "KAVIYAZHINI ❤️";

export const ABOUT = {
  text:
    "I turn thread, paint and ink into art you can wear and treasure. " +
    "From Aari embroidery and fabric painting to portraits, mandalas and Mehendi, " +
    "every piece I make begins with a quiet sketch and grows, one stitch and one stroke at a time, " +
    "until it feels truly alive.",
};


export const MENU = [
  { id: "about", label: "About" },
  { id: "artbook", label: "Artbook" },
  { id: "contact", label: "Contact" },
];

const BASE = import.meta.env.BASE_URL;

export const ARTS = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  src: encodeURI(`${BASE}images/art ${i + 1}.jpeg`),
  alt: `Original artwork ${i + 1}`,
}));

export const CONTACT = {
  intro: "Feel free to contact me with any inquiries or questions!",
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/kys_kavieee?lqvp=MWpjMmp5eG1obmJydw==" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/kaviyazhini-m/" },
    { id: "mail", label: "Email", href: "mailto:yazhinikavi807@gmail.com" },
  ],
};