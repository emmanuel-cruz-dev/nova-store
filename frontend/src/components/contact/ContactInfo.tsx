import { motion } from "motion/react";
import { Mail, Clock, MapPin, type LucideIcon } from "lucide-react";

import { CONTACT_INFO } from "../../constants";

type InfoItem = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

const info: InfoItem[] = [
  {
    icon: Mail,
    label: "Email",
    value: "Contactanos por email o a través del formulario.",
    href: `mailto:${CONTACT_INFO.email}`,
  },
  {
    icon: Clock,
    label: "Tiempo de respuesta",
    value: CONTACT_INFO.responseTime,
  },
  { icon: MapPin, label: "Ubicación", value: CONTACT_INFO.location },
];

export function ContactInfo() {
  return (
    <motion.article
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="d-flex flex-column gap-4"
    >
      <header>
        <h2 className="h4 fw-bold mb-2 custom__text-primary">Hablemos</h2>
        <p className="text-body-secondary mb-0">
          ¿Tenés una consulta, una sugerencia o querés saber más sobre Nova
          Store? No dudes en escribirnos.
        </p>
      </header>

      <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
        {info.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="d-flex align-items-center gap-3">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary-subtle text-primary-emphasis flex-shrink-0"
              style={{ width: 44, height: 44 }}
            >
              <Icon size={20} />
            </span>
            <div>
              <div className="fw-medium">{label}</div>
              {href ? (
                <a
                  href={href}
                  className="text-body-secondary"
                  style={{ textDecoration: "none" }}
                >
                  {value}
                </a>
              ) : (
                <div className="text-body-secondary">{value}</div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
