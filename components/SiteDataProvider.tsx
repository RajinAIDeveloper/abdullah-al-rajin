"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiGet } from "@/lib/api";

export type SiteTheme = {
  vars_light: Record<string, string>;
  vars_dark: Record<string, string>;
};

export type HeroContent = {
  badge?: string;
  greeting?: string;
  name?: string;
  subtitle?: string;
  cta_primary?: { label?: string; href?: string };
  cta_secondary?: { label?: string; href?: string };
  image_url?: string;
  trusted_by?: string[];
};

export type AboutContent = {
  subtitle?: string;
  title?: string;
  image_url?: string;
  paragraphs?: string[];
  stats?: { label: string; value: string; icon: string }[];
  highlights?: string[];
};

export type ContactContent = {
  title?: string;
  subtitle?: string;
  email?: string;
  phone?: string;
  location?: string;
  socials?: { label: string; href: string }[];
  subjects?: string[];
};

export type FooterContent = {
  brand?: { text?: string; href?: string };
  blurb?: string;
  socials?: { label: string; href: string }[];
  quick_links?: string[];
  services?: string[];
};

export type SiteContentMap = {
  hero?: HeroContent;
  about?: AboutContent;
  contact?: ContactContent;
  footer?: FooterContent;
  [key: string]: unknown;
};

export type Service = {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  slug: string;
  order: number;
  is_active: boolean;
};

export type ResumeExperience = {
  id: number;
  role: string;
  company: string;
  location?: string | null;
  start_date: string;
  end_date: string;
  description: string;
  summary?: string | null;
  order: number;
};

export type Project = {
  id: number;
  title: string;
  client?: string | null;
  description: string;
  tech_stack: string;
  outcome?: string | null;
  image_url?: string | null;
  demo_url?: string | null;
  github_url?: string | null;
  is_featured: boolean;
};

export type Certification = {
  id: number;
  name: string;
  organization: string;
  category?: string | null;
  date?: string | null;
  credential_url?: string | null;
  color_from?: string | null;
  color_to?: string | null;
  order: number;
};

export type SiteSnapshot = {
  theme: (SiteTheme & { id: number }) | null;
  content: SiteContentMap;
  services: Service[];
  featured_projects: Project[];
  experiences: ResumeExperience[];
  certifications: Certification[];
};

type SiteDataState = {
  loading: boolean;
  error: string | null;
  snapshot: SiteSnapshot | null;
};

const SiteDataContext = createContext<SiteDataState>({
  loading: true,
  error: null,
  snapshot: null,
});

function upsertStyleTag(id: string, cssText: string) {
  if (typeof document === "undefined") return;
  let el = document.getElementById(id) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = cssText;
}

function cssVarsBlock(vars: Record<string, string>) {
  return Object.entries(vars)
    .filter(([k, v]) => typeof k === "string" && typeof v === "string" && k.startsWith("--"))
    .map(([k, v]) => `${k}:${v};`)
    .join("");
}

function applyTheme(theme: SiteTheme | null) {
  if (!theme) return;
  const light = cssVarsBlock(theme.vars_light || {});
  const dark = cssVarsBlock(theme.vars_dark || {});
  const css = `:root{${light}} .dark{${dark}}`;
  upsertStyleTag("site-theme-vars", css);
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SiteDataState>({
    loading: true,
    error: null,
    snapshot: null,
  });

  useEffect(() => {
    let cancelled = false;
    async function run() {
      try {
        const snapshot = await apiGet<SiteSnapshot>("/site");
        if (cancelled) return;
        setState({ loading: false, error: null, snapshot });
        applyTheme(snapshot.theme);
      } catch (e) {
        if (cancelled) return;
        setState({
          loading: false,
          error: e instanceof Error ? e.message : "Failed to load site data",
          snapshot: null,
        });
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => state, [state]);

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
