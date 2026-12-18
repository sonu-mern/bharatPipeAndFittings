// Central business details for RK Metals.
// Everything shown on the website (phone, email, address, stats...) is read from here,
// so update this file first when the client shares new details.

export const constantValue = {
  companyName: "RK Metals",
  tagline: "Buy & Sell",
  businessLine:
    "Stainless Steel 304 & 316 Pipes, Plates, Flanges, Fittings and Scrap Materials",

  // Contact person (taken from the email on the business card - confirm with client)
  contactPerson: "Rajkumar Mahto",

  // Phone numbers: `number` = digits with country code (used for tel: / WhatsApp links)
  phones: [
    { label: "Primary", number: "918369004485", display: "+91 83690 04485" },
    { label: "Alternate", number: "919867759561", display: "+91 98677 59561" },
  ],
  whatsappNumber: "918369004485",
  companyEmail: "rajkumarmahto925@gmail.com",

  // TODO: replace with the full shop / godown address when available
  city: "Mumbai",
  companyAddress: "Mumbai, Maharashtra, India",

  // TODO: confirm working hours with client
  businessHours: [
    { days: "Monday - Saturday", time: "10:00 AM - 7:00 PM" },
    { days: "Sunday", time: "WhatsApp enquiries only" },
  ],

  // TODO: replace with the real domain once purchased (no trailing slash)
  siteUrl: "https://www.rkmetals.in",

  // Put a PDF in /public (e.g. "/catalog.pdf") to show a "Catalogue" link in the navbar
  catalogUrl: "",

  // Add profile URLs to show social icons in the footer (empty = hidden)
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  whatsAppMessage:
    "Hello RK Metals, I visited your website and would like to know more about your Stainless Steel 304 & 316 products, rates and availability.",
  scrapWhatsAppMessage:
    "Hello RK Metals, I have stainless steel scrap to sell.\nGrade (304 / 316): \nType (sheet cuttings / pipes / turnings / other): \nApprox. weight: \nLocation: ",

  // TODO: confirm these numbers with the client before going live
  // Labels are translated in src/i18n/locales/*.js under stats.labels.<key>
  stats: [
    { key: "years", value: 10, suffix: "+", label: "Years in the Steel Trade" },
    { key: "clients", value: 500, suffix: "+", label: "Satisfied Clients" },
    { key: "tonnes", value: 1000, suffix: "+", label: "Tonnes Traded" },
    { key: "categories", value: 7, suffix: "", label: "Product Categories" },
  ],

  // Shown on the Accessibility Statement page (YYYY-MM) - update after each accessibility review
  accessibilityReviewedOn: "2026-11",

  // Hardcoded expiry date (ISO format). Update this to extend the subscription.
  // Example: "2027-11-25" means the site shows the expiry screen from 25 Nov 2027.
  expiryDateISO: "2027-11-25",
  expiryMessage: "Your server subscription is down. Please contact support.",
};
