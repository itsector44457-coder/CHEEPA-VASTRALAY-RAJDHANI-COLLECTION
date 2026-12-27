// Central business details. Update here and every section picks up the change.
export const business = {
  name: "CHEEPA VASTRALAY RAJDHANI COLLECTION",
  shortName: "Cheepa Vastralay",
  tagline: "All types of clothes for the whole family, right on Bhopal Road.",
  phoneDisplay: "+91 89591 08511",
  phoneHref: "tel:+918959108511",
  whatsappNumber: "918959108511",
  instagramUrl:
    "https://www.instagram.com/explore/locations/641877601595757/cheepa-vastralay-rajdhani-collection/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=CHEEPA+VASTRALAY+RAJDHANI+COLLECTION+Sada+Colony+Vijaypur+Guna",
  addressLines: [
    "M.I.G 08, Sada Colony",
    "Vijaipur, Raghogarh-Vijaypur",
    "Guna District, Madhya Pradesh 473226",
  ],
  mapEmbedUrl:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("CHEEPA VASTRALAY RAJDHANI COLLECTION, M.I.G 08, Sada Colony, Vijaypur, Madhya Pradesh 473226") +
    "&output=embed",
  landmark: "Next to Reliance Smart Point, Bhopal Road (AH-47)",
  // Opening hours are not published online, so the site asks visitors to confirm via WhatsApp.
  copyrightYear: 2026,
  hoursNote: "Call or WhatsApp us to confirm today’s opening hours.",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
