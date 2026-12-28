import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://sahajasolar.vercel.app';
const SITE_NAME = 'Sahaja Solar';
const DEFAULT_IMAGE = `${SITE_URL}/brandLogo.png`;
const DEFAULT_IMAGE_ALT = 'Sahaja Solar Official Brand Logo';
const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

interface RouteSEOConfig {
  title: string;
  description: string;
  canonicalPath?: string;
}

const DEFAULT_SEO: RouteSEOConfig = {
  title: 'Sahaja Solar | Solar Panel Installation in AP & Telangana',
  description:
    'Rooftop solar panel installation in Andhra Pradesh & Telangana. Residential & commercial solar systems with PM Surya Ghar subsidy up to ₹78,000.',
  canonicalPath: '/',
};

const ROUTE_SEO: Record<string, RouteSEOConfig> = {
  '/': DEFAULT_SEO,
  '/about': {
    title: 'About Sahaja Solar | Solar Energy Solutions in AP & Telangana',
    description:
      'Sahaja Solar is a solar company in AP & Telangana offering rooftop solar, net metering & renewable energy services in Vijayawada, Guntur & Hyderabad.',
    canonicalPath: '/about',
  },
  '/services': {
    title: 'Residential & Commercial Solar Installation | Sahaja Solar',
    description:
      'Residential, commercial, on-grid, off-grid & hybrid rooftop solar installation across Andhra Pradesh & Telangana with complete net metering support.',
    canonicalPath: '/services',
  },
  '/subsidies': {
    title: 'PM Surya Ghar Scheme & Rooftop Solar Subsidy | Sahaja Solar',
    description:
      'PM Surya Ghar solar scheme subsidies up to ₹78,000: check eligibility, application steps, and estimate solar panel installation cost online.',
    canonicalPath: '/subsidies',
  },
  '/products': {
    title: 'Solar Panels, Inverters, Batteries & Pricing | Sahaja Solar',
    description:
      'Compare Tier-1 solar panels, inverters, batteries, street lights, water heaters & solar pumps. Request a clear solar system price quote today.',
    canonicalPath: '/products',
  },
  '/gallery': {
    title: 'Solar Panel Installation Projects & Photos | Sahaja Solar',
    description:
      'View completed rooftop solar installation projects and photos across Vijayawada, Pamarru, Guntur, Amaravathi, Gudivada, Nuzividu, Tanuku, and Hyderabad.',
    canonicalPath: '/gallery',
  },
  '/why-solar': {
    title: 'Benefits of Solar Energy & Electricity Savings | Sahaja Solar',
    description:
      'Explore the benefits of solar energy, calculate monthly solar electricity savings, check payback period, and switch to clean renewable energy solutions.',
    canonicalPath: '/why-solar',
  },
  '/contact': {
    title: 'Contact Sahaja Solar | Solar Installation Consultation',
    description:
      'Contact Sahaja Solar for solar installation enquiries & free consultation in Vijayawada, Pamarru (Krishna district), Guntur & Hyderabad.',
    canonicalPath: '/contact',
  },
};

export interface SEOHeadProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function normalizePath(rawPath: string): string {
  const withoutTrailing = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  return withoutTrailing.startsWith('/') ? withoutTrailing : `/${withoutTrailing}`;
}

export default function SEOHead({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
  noindex = false,
}: SEOHeadProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = normalizePath(path ?? pathname);
    const routeConfig = ROUTE_SEO[normalizedPath] ?? DEFAULT_SEO;

    const resolvedTitle = title ?? routeConfig.title;
    const resolvedDescription = description ?? routeConfig.description;
    const resolvedCanonicalPath =
      path !== undefined ? normalizePath(path) : (routeConfig.canonicalPath ?? '/');
    const canonicalUrl = `${SITE_URL}${resolvedCanonicalPath}`;
    const resolvedImage = image ?? DEFAULT_IMAGE;
    const resolvedImageAlt = imageAlt ?? DEFAULT_IMAGE_ALT;

    document.title = resolvedTitle;

    setMetaTag('name', 'title', resolvedTitle);
    setMetaTag('name', 'description', resolvedDescription);
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : DEFAULT_ROBOTS);
    setLinkTag('canonical', canonicalUrl);

    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:locale', 'en_IN');
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:site_name', SITE_NAME);
    setMetaTag('property', 'og:title', resolvedTitle);
    setMetaTag('property', 'og:description', resolvedDescription);
    setMetaTag('property', 'og:image', resolvedImage);
    setMetaTag('property', 'og:image:alt', resolvedImageAlt);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', resolvedTitle);
    setMetaTag('name', 'twitter:description', resolvedDescription);
    setMetaTag('name', 'twitter:image', resolvedImage);
  }, [title, description, path, pathname, image, imageAlt, type, noindex]);

  return null;
}
