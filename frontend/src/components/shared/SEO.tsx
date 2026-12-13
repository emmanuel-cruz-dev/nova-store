import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_NAME = "NovaStore";
const SITE_URL = "https://nova-store-shop.vercel.app";
const DEFAULT_DESCRIPTION = "NovaStore es un e-commerce online de alta calidad";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
}

function upsert(
  selector: string,
  tag: "meta" | "link",
  attrs: Record<string, string>
) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  image,
  noIndex = false,
}: SEOProps) {
  const { pathname } = useLocation();
  const fullTitle = title
    ? `${title} | ${SITE_NAME} - Online Shop`
    : `${SITE_NAME} - Online Shop`;
  const url = `${SITE_URL}${pathname}`;

  useEffect(() => {
    document.title = fullTitle;
    upsert('meta[name="description"]', "meta", {
      name: "description",
      content: description,
    });
    upsert('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    upsert('meta[property="og:title"]', "meta", {
      property: "og:title",
      content: fullTitle,
    });
    upsert('meta[property="og:description"]', "meta", {
      property: "og:description",
      content: description,
    });
    upsert('meta[property="og:url"]', "meta", {
      property: "og:url",
      content: url,
    });
    if (image)
      upsert('meta[property="og:image"]', "meta", {
        property: "og:image",
        content: image,
      });

    const robots = document.head.querySelector('meta[name="robots"]');
    if (noIndex)
      upsert('meta[name="robots"]', "meta", {
        name: "robots",
        content: "noindex, nofollow",
      });
    else robots?.remove();
  }, [fullTitle, description, url, image, noIndex]);

  return null;
}

export default SEO;
