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
  title: 'Sahaja Solar | Rooftop Solar Installation in AP & Telangana',
  description:
    'PM Surya Ghar approved rooftop solar installer in Vijayawada, Guntur & Hyderabad. Save up to 90% on bills with up to ₹78,000 subsidy and 30-year panel warranty.',
  canonicalPath: '/',
};

const ROUTE_SEO: Record<string, RouteSEOConfig> = {
  '/': DEFAULT_SEO,
  '/about': {
    title: 'About Sahaja Solar | Solar EPC in AP & Telangana',
    description:
      'Learn about Sahaja Solar, a trusted solar EPC company with 350+ rooftop installations across Vijayawada, Guntur, Amaravathi, and Hyderabad.',
    canonicalPath: '/about',
  },
  '/services': {
    title: 'Solar Installation Services | Residential & Commercial | Sahaja Solar',
    description:
      'Turnkey residential, commercial, industrial, off-grid, and agricultural solar installation services across Andhra Pradesh and Telangana.',
    canonicalPath: '/services',
  },
  '/subsidies': {
    title: 'PM Surya Ghar Subsidy (Up to ₹78,000) | Sahaja Solar',
    description:
      'Check eligibility for PM Surya Ghar Muft Bijli Yojana subsidies up to ₹78,000, calculate your savings, and get end-to-end subsidy assistance.',
    canonicalPath: '/subsidies',
  },
  '/products': {
    title: 'Solar Panels, Inverters, Batteries & Pumps | Sahaja Solar',
    description:
      'Explore Tier-1 N-Type TOPCon solar modules, grid-tie & hybrid inverters, batteries, water heaters, street lights, and solar water pumps.',
    canonicalPath: '/products',
  },
  '/gallery': {
    title: 'Completed Solar Projects Gallery | Sahaja Solar',
    description:
      'Browse real rooftop solar installations completed by Sahaja Solar across Vijayawada, Guntur, Amaravathi, Hyderabad, Gudivada, and Tanuku.',
    canonicalPath: '/gallery',
  },
  '/why-solar': {
    title: 'Why Choose Solar & ROI Savings Calculator | Sahaja Solar',
    description:
      'Discover how rooftop solar cuts electricity bills by up to 90%, pays back in 3–4 years, and delivers clean power for 25–30+ years.',
    canonicalPath: '/why-solar',
  },
  '/contact': {
    title: 'Contact Sahaja Solar | Free Rooftop Solar Quote',
    description:
      'Contact Sahaja Solar in Vijayawada and Pamarru for a free site survey and custom rooftop solar quote. Call +91 8019604025.',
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
