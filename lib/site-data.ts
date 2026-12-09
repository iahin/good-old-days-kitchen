export const SITE = {
  name: "Good Old Days by Jason's Kitchen",
  phoneDisplay: "+63 938 214 2520",
  phoneLink: "tel:+639382142520",
  email: "goodolddays.fcs@gmail.com",
  emailLink: "mailto:goodolddays.fcs@gmail.com",
  // TODO: replace with the real Facebook page URL - not guessed, left unset on purpose.
  facebookLink: "",
};

export function whatsappLink(message: string) {
  const number = SITE.phoneLink.replace("tel:+", "");
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
}
