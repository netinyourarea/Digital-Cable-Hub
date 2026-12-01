export const LAUNCH_YEAR = 2026;

export const COMPANY = {
  name: "Digital Cable Hub",
  phone: "(833) 878-1672",
  email: "support@digitalcablehub.example",
  address: "100 Backbone Way, Suite 200",
  whatsappNumber: "",
  supportHours: "Mon–Sat 8am–8pm",
  callGreeting: "Thank you for calling Digital Cable Hub, an independent service assistance platform.",
};

export const PHONE_HREF = `tel:${COMPANY.phone.replace(/[^\d+]/g, "")}`.replace("tel:", "tel:+1");

export const DISCLOSURE = `We are an independent third-party service assistance startup, launched in ${LAUNCH_YEAR}, and are not affiliated with, endorsed by, or sponsored by any cable, internet, or streaming service provider.`;

export const FOOTER_NOTE = `${COMPANY.name} is an independent third-party service assistance startup. All trademarks belong to their respective owners.`;

export const NAVIGATION = [
  { label: "Home", to: "/" },
  { label: "Internet", to: "/internet" },
  { label: "Cable TV", to: "/cable-tv" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function getWhatsAppHref(message: string) {
  const digits = COMPANY.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}