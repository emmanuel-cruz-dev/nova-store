export const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
export const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
export const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

export const MAX_PER_DAY = 3;
export const RATE_LIMIT_KEY = "nova-store:contact-rate-limit";

export const CONTACT_INFO = {
  email: "emmanuelgerr@gmail.com",
  responseTime: "Respondemos en menos de 24 horas.",
  location: "Buenos Aires, Argentina.",
};
