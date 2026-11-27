/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import {
  Code,
  Layout,
  ShoppingBag,
  Search,
  TrendingUp,
  Palette,
  ArrowRight,
  ShieldAlert,
  Loader2,
  Calendar,
  User,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  ExternalLink,
  ChevronRight,
  Lock,
  Download,
  AlertCircle,
  Settings,
  Mail,
  Phone,
  ArrowLeft,
  FileText,
  Activity,
  Check,
  ShieldCheck,
  RefreshCw,
  Folder,
  Eye,
  Video,
  Smartphone,
  Cpu,
  Cloud,
  MessageSquare,
  Tag,
  Sparkles,
  Globe,
  MapPin,
  Navigation,
  Clock,
  Building2,
  Table as TableIcon,
  Image as ImageIcon
} from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";
import SeoScoreAnalyzer from "./components/SeoScoreAnalyzer";
import Floating3DRing from "./components/Floating3DRing";
import ParallaxBentoCard from "./components/ParallaxBentoCard";
import HeroVisual from "./components/HeroVisual";
import { servicesData, pricingPlans, portfolioItems, workProcessTimeline, faqList, testimonials, trustedCompanies } from "./data";
import { BlogPost, MediaAsset, ContactEnquiry, RedirectRule, ActivityLog, AnalyticsSummary, ContactInfo, CustomPage, SiteSettings, AgencyService } from "./types";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import ThreeDTiltCard from "./components/ThreeDTiltCard";
import MagneticButton from "./components/MagneticButton";
import ErrorBoundary from "./components/ErrorBoundary";
import { ScrollReveal, StaggerReveal, TextReveal } from "./components/ScrollReveal";

// Code-split heavy admin modules to keep initial bundle ultra-lightweight
const GutenbergEditor = React.lazy(() => import("./components/GutenbergEditor"));
const ResponsiveTableBuilder = React.lazy(() => import("./components/ResponsiveTableBuilder"));
const SchemaEditor = React.lazy(() => import("./components/SchemaEditor"));
const MediaLibrary = React.lazy(() => import("./components/MediaLibrary"));
const AiAssistant = React.lazy(() => import("./components/AiAssistant"));
const PagesPanel = React.lazy(() => import("./components/PagesPanel"));
const SeoDashboard = React.lazy(() => import("./components/SeoDashboard"));
const WebsiteSpeedTest = React.lazy(() => import("./components/WebsiteSpeedTest"));
import FreeToolsHub from "./components/FreeToolsHub";
import SeoServicePage from "./components/SeoServicePage";
import SeoToolsPage from "./components/seo-tools/SeoToolsPage";
import { getToolBySlug, getToolMetaTitle, getToolMetaDescription, findRelevantToolForBlog } from "./components/seo-tools/seoToolsData";
import { injectSchemaToHead, generateBlogSchemaJson } from "./schemaHelper";

// Premium real stock photo URLs (Not AI-generated)
const hero3D = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=75"; // Collaborative teamwork real office meeting
const coding3D = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"; // Clean IDE lines of code on high-res screen
const seo3D = "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80"; // Laptop displaying charts and SEO dashboards
const funnel3D = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"; // Professional analytics data visualization charts
const branding3D = "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80"; // Creative graphic designer workspace sketch with tablets
const smm3D = "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80"; // Modern smartphones displaying organic feed layouts
const metaAds3D = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"; // Workspace team planning conversion campaigns
const videoEditing3D = "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80"; // Cinematic video editing timeline mockup

const ServiceIcon = ({ name, className = "w-6 h-6" }: { name: string; className?: string }) => {
  switch (name) {
    case "Code":
      return <Code className={className} />;
    case "Layout":
      return <Layout className={className} />;
    case "Search":
      return <Search className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    case "Activity":
      return <Activity className={className} />;
    case "Palette":
      return <Palette className={className} />;
    case "Video":
      return <Video className={className} />;
    case "Smartphone":
      return <Smartphone className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Cloud":
      return <Cloud className={className} />;
    case "MessageSquare":
      return <MessageSquare className={className} />;
    default:
      return <Code className={className} />;
  }
};

const getServiceImage = (slug: string) => {
  switch (slug) {
    case "website-development":
      return coding3D;
    case "wordpress-development":
      return "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80";
    case "seo":
      return seo3D;
    case "meta-ads-advertising":
      return metaAds3D;
    case "social-media-management":
      return smm3D;
    case "graphic-design-branding":
      return branding3D;
    case "video-editing":
      return videoEditing3D;
    case "mobile-app-development":
      return "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80";
    case "ai-mobile-apps":
      return "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80";
    case "saas-applications":
      return "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80";
    case "chatbots":
      return "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=800&q=80";
    default:
      return funnel3D;
  }
};

// Realistic dynamic reading time calculation bounded between 1 and 15 minutes
export function calculatePostReadingTime(post?: { readingTime?: number; content?: string; excerpt?: string } | null): number {
  if (!post) return 5;
  const rawTime = Number(post.readingTime);
  // If post already has an explicit custom readingTime between 1 and 15 (other than old hardcoded 3)
  if (rawTime && !isNaN(rawTime) && rawTime >= 1 && rawTime <= 15 && rawTime !== 3) {
    return rawTime;
  }
  const text = ((post.content || "") + " " + (post.excerpt || "")).replace(/<[^>]+>/g, " ").trim();
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const minutes = Math.ceil(words / 180);
  return Math.max(1, Math.min(15, minutes || (rawTime >= 1 && rawTime <= 15 ? rawTime : 5)));
}

// Comprehensive service slug and alias resolver to ensure 100% resilient routing
export const resolveService = (rawSlug: string): AgencyService | undefined => {
  if (!rawSlug) return undefined;
  const clean = rawSlug
    .toLowerCase()
    .replace(/^https?:\/\/[^\/]+/i, "")
    .replace(/metazivo\.com\/?/i, "")
    .replace(/^\/+|\/+$/g, "")
    .trim();

  // 1. Direct slug match
  const exact = servicesData.find(
    (s) => s.slug.toLowerCase().replace(/^\/+|\/+$/g, "") === clean
  );
  if (exact) return exact;

  // 2. Common aliases & intent mapping
  const aliasMap: Record<string, string> = {
    "custom-web-development": "website-development",
    "web-development": "website-development",
    "responsive-website-design": "website-development",
    "website-design": "website-development",
    "web-design": "website-development",
    "custom-website-development": "website-development",
    "custom-web-design": "website-development",
    "custom-website-design": "website-development",
    "wordpress": "wordpress-development",
    "woocommerce": "wordpress-development",
    "custom-wordpress": "wordpress-development",
    "wordpress-seo": "wordpress-development",
    "seo-services": "seo",
    "seo-service": "seo",
    "seo-blog-writing": "seo",
    "seo-and-blog-writing": "seo",
    "blog-writing": "seo",
    "seo-writing": "seo",
    "seo-content-writing": "seo",
    "search-engine-optimization": "seo",
    "mobile-apps": "mobile-app-development",
    "app-development": "mobile-app-development",
    "mobile-app": "mobile-app-development",
    "ai-apps": "ai-mobile-apps",
    "ai-mobile-app": "ai-mobile-apps",
    "meta-ads": "meta-ads-advertising",
    "facebook-ads": "meta-ads-advertising",
    "meta-advertising": "meta-ads-advertising",
    "social-media": "social-media-management",
    "smm": "social-media-management",
    "branding": "graphic-design-branding",
    "logo-design": "graphic-design-branding",
    "graphic-design": "graphic-design-branding",
    "video": "video-editing",
    "video-production": "video-editing",
    "saas": "saas-applications",
    "saas-app": "saas-applications",
    "chatbot": "chatbots",
    "ai-chatbot": "chatbots"
  };

  if (aliasMap[clean]) {
    const fromMap = servicesData.find((s) => s.slug === aliasMap[clean]);
    if (fromMap) return fromMap;
  }

  // 3. Substring fuzzy fallback
  return servicesData.find(
    (s) => s.slug.includes(clean) || clean.includes(s.slug)
  );
};

export default function App() {
  // Navigation Routing States
  const [currentTab, setCurrentTab] = useState<string>("home"); // home, about, services, portfolio, blog, pricing, contact, privacy, terms, service-detail, blog-detail
  const [appIsLoading, setAppIsLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  // Smooth hardware-accelerated parallax transforms using Framer Motion's rendering loop (0 react re-renders!)
  const { scrollY } = useScroll();
  const yGrid = useTransform(scrollY, [0, 2000], [0, 300]);
  const yOrb1 = useTransform(scrollY, [0, 2000], [0, 160]);
  const yOrb2 = useTransform(scrollY, [0, 2000], [0, -100]);
  const yMetrics = useTransform(scrollY, [0, 3000], [-120, 240]);

  

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mediaQuery.addEventListener("change", listener);

    

  return () => {
      mediaQuery.removeEventListener("change", listener);
    };
  }, []);

  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>("");
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string>("");
  const [activeSeoToolSlug, setActiveSeoToolSlug] = useState<string>("");

  // Pre-hydrated server state (Instant 0ms initial render, zero skeleton flash)
  const ssrInitialData = typeof window !== "undefined" ? (window as any).__METAZIVO_INITIAL_STATE__ : null;
  const initialPost = ssrInitialData?.post;
  const initialPosts = ssrInitialData?.posts;

  // Server data states
  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    if (initialPost) return [initialPost];
    if (Array.isArray(initialPosts) && initialPosts.length > 0) return initialPosts;
    return [];
  });
  const [isFetchingBlog, setIsFetchingBlog] = useState(false);
  const [blogFetchFailed, setBlogFetchFailed] = useState(false);
  const [tags, setTags] = useState<{ name: string; count: number }[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [leads, setLeads] = useState<ContactEnquiry[]>([]);
  const [redirects, setRedirects] = useState<RedirectRule[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [pages, setPages] = useState<CustomPage[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);


  useEffect(() => {
    if (siteSettings?.customHeadTags) {
      const container = document.createElement('div');
      container.innerHTML = siteSettings.customHeadTags;
      const nodes = Array.from(container.childNodes);
      const appendedNodes: Node[] = [];
      
      nodes.forEach(node => {
        if (node.nodeType === 1 || node.nodeType === 8) { // Elements or Comments
          const clonedNode = node.cloneNode(true);
          document.head.appendChild(clonedNode);
          appendedNodes.push(clonedNode);
        }
      });
      
      return () => {
        appendedNodes.forEach(node => {
          if (document.head.contains(node)) {
            document.head.removeChild(node);
          }
        });
      };
    }
  }, [siteSettings?.customHeadTags]);

  const displayEmail = (!contactInfo?.email || contactInfo.email.trim() === "mai@metazivo.com") 
    ? "mail@metazivo.com" 
    : contactInfo.email;
  const displayPhone = contactInfo?.phone || "+92 328 8518557";

  const getWhatsAppLink = (slug: string) => {
    const cleanPhone = displayPhone.replace(/[^0-9]/g, "");
    let text = "Hi! I visited your website and would like to consult about your professional digital services.";
    
    if (slug === "wordpress-development") {
      text = "Hi! I am interested in your WordPress & WooCommerce Sales Engine service. Let's discuss how we can scale my website and online store.";
    } else if (slug === "seo") {
      text = "Hi! I am interested in your SEO & Authority Content service. Let's discuss how we can rank my business on the first page of Google.";
    } else if (slug === "meta-ads-advertising") {
      text = "Hi! I am interested in your Meta Ads Acquisition System. Let's discuss how we can scale my campaigns and generate high-ROI leads.";
    } else if (slug === "social-media-management") {
      text = "Hi! I am interested in your Social Media Management & Viral Reels service. Let's discuss how to grow my brand and increase organic reach.";
    } else if (slug === "website-development") {
      text = "Hi! I am interested in your High-Performance Website Development service. Let's discuss my custom React/Next.js requirements.";
    } else if (slug === "graphic-design-branding") {
      text = "Hi! I am interested in your Graphic Design & Corporate Logo Branding service. Let's discuss crafting a premium identity.";
    } else if (slug === "video-editing") {
      text = "Hi! I am interested in your Video Editing & Short-Form Production service. Let's discuss how we can make my brand/content look highly professional.";
    } else if (slug === "mobile-app-development") {
      text = "Hi! I am interested in your Mobile Application Development service. Let's discuss my iOS & Android app project.";
    } else if (slug === "ai-mobile-apps") {
      text = "Hi! I am interested in your AI Mobile Apps service. Let's discuss embedding Gemini AI capabilities into my mobile application.";
    } else if (slug === "saas-applications") {
      text = "Hi! I am interested in your SaaS Applications development service. Let's discuss building my custom SaaS product.";
    } else if (slug === "chatbots") {
      text = "Hi! I am interested in your Custom Chatbots service. Let's discuss building a Gemini-powered automated lead agent for my website.";
    }
    
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  // Auth States
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'Admin' | 'Editor' | 'Author'>('Admin');
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginStep, setLoginStep] = useState<"login" | "forgot" | "tfa">("login");
  const [tfaCode, setTfaCode] = useState("");
  const [authError, setAuthError] = useState("");

  // CMS active editing tab
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<"analytics" | "blogs" | "tags" | "media" | "leads" | "redirects" | "settings" | "pages" | "seo">("analytics");


  // Post Editor Workspaces
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [editingPost, setEditingPost] = useState<Partial<BlogPost>>({});
  const [showMediaSelectorForEditor, setShowMediaSelectorForEditor] = useState<((url: string, altText?: string) => void) | null>(null);
  const [showStandaloneTableBuilder, setShowStandaloneTableBuilder] = useState(false);

  // Tag Management Workspace States
  const [newTagName, setNewTagName] = useState("");
  const [renamingTag, setRenamingTag] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [tagError, setTagError] = useState("");

  // Load Initial Full-Stack API Data (Independent parallel streams, non-blocking)
  const loadPublicData = () => {
    const safeFetch = (url: string) => fetch(url).catch(e => { console.warn(`Blocked or failed request to ${url}:`, e); return null; });

    // 1. Fetch posts independently
    safeFetch("/api/posts").then(async (blogsRes) => {
      if (blogsRes?.ok) {
        try {
          const fetchedBlogs: BlogPost[] = await blogsRes.json();
          setBlogs((prev) => {
            if (prev.length === 0) return fetchedBlogs;
            const map = new Map<string, BlogPost>();
            fetchedBlogs.forEach((b) => map.set(b.id || b.slug, b));
            // Keep any full content post already loaded via SSR or single-post fetch
            prev.forEach((p) => {
              const key = p.id || p.slug;
              if (map.has(key)) {
                map.set(key, { ...map.get(key)!, ...p });
              } else {
                map.set(key, p);
              }
            });
            return Array.from(map.values());
          });
        } catch (e) {
          console.warn("Failed parsing posts", e);
        }
      }
    });

    // 2. Fetch pages independently
    safeFetch("/api/pages").then(async (pagesRes) => {
      if (pagesRes?.ok) {
        try {
          setPages(await pagesRes.json());
        } catch (e) {
          console.warn("Failed parsing pages", e);
        }
      }
    });

    // 3. Fetch contact independently
    safeFetch("/api/contact").then(async (contactRes) => {
      if (contactRes?.ok) {
        try {
          const raw = await contactRes.json();
          if (raw && (!raw.email || raw.email.trim() === "mai@metazivo.com")) {
            raw.email = "mail@metazivo.com";
          }
          setContactInfo(raw);
        } catch (e) {
          console.warn("Failed parsing contact", e);
        }
      }
    });

    // 4. Fetch site settings independently
    safeFetch("/api/settings").then(async (settingsRes) => {
      if (settingsRes?.ok) {
        try {
          setSiteSettings(await settingsRes.json());
        } catch (e) {
          console.warn("Failed parsing settings", e);
        }
      }
    });
  };

  const loadAdminData = async () => {
    try {
      const safeFetch = (url: string) => fetch(url).catch(e => { console.warn(`Blocked or failed request to ${url}:`, e); return null; });
      const [tagsRes, mediaRes, leadsRes, redirectsRes, analyticsRes] = await Promise.all([
        safeFetch("/api/tags"),
        safeFetch("/api/media"),
        safeFetch("/api/leads"),
        safeFetch("/api/redirects"),
        safeFetch("/api/analytics")
      ]);

      if (tagsRes?.ok) setTags(await tagsRes.json());
      if (mediaRes?.ok) setMediaAssets(await mediaRes.json());
      if (leadsRes?.ok) setLeads(await leadsRes.json());
      if (redirectsRes?.ok) setRedirects(await redirectsRes.json());
      if (analyticsRes?.ok) setAnalytics(await analyticsRes.json());
    } catch (err) {
      console.error("Failed to sync admin metrics", err);
    }
  };

  const loadAllData = async () => {
    await Promise.all([loadPublicData(), loadAdminData()]);
  };

  // Helper to parse URL pathname into React route state
  const syncRouteFromPathname = () => {
    // 1. Normalize duplicate slashes (e.g. /blog//post-slug -> /blog/post-slug)
    let path = window.location.pathname.replace(/\/+/g, "/");
    if (path.length > 1 && path.endsWith("/")) {
      path = path.slice(0, -1);
    }

    // Auto-clean browser address bar if dirty double slashes existed
    if (window.location.pathname !== path) {
      window.history.replaceState({}, "", path + window.location.search + window.location.hash);
    }

    const lowerPath = path.toLowerCase();

    if (lowerPath === "/" || lowerPath === "") {
      setCurrentTab("home");
    } else if (lowerPath === "/services") {
      setCurrentTab("services");
    } else if (lowerPath === "/portfolio") {
      setCurrentTab("portfolio");
    } else if (lowerPath === "/blog") {
      setCurrentTab("blog");
    } else if (lowerPath === "/pricing") {
      setCurrentTab("pricing");
    } else if (lowerPath === "/contact") {
      setCurrentTab("contact");
    } else if (lowerPath === "/about" || lowerPath === "/why-choose-us") {
      setCurrentTab("about");
    } else if (lowerPath.startsWith("/service/")) {
      const rawSlug = path.replace(/^\/service\//i, "").replace(/^\/+|\/+$/g, "");
      const matched = resolveService(rawSlug);
      if (matched) {
        setSelectedServiceSlug(matched.slug);
        setCurrentTab("service-detail");
        if (rawSlug !== matched.slug) {
          window.history.replaceState({}, "", `/service/${matched.slug}`);
        }
      } else {
        setSelectedServiceSlug(rawSlug);
        setCurrentTab("service-detail");
      }
    } else if (lowerPath.startsWith("/blog/")) {
      const rawSlug = path.replace(/^\/blog\//i, "").replace(/^\/+|\/+$/g, "");
      let decoded = rawSlug;
      try { decoded = decodeURIComponent(rawSlug); } catch(e) {}
      const cleanSlug = decoded.toLowerCase().replace(/[\s+_]+/g, "-").replace(/[^a-z0-9\-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
      setSelectedBlogSlug(cleanSlug);
      setCurrentTab("blog-detail");
      if (rawSlug !== cleanSlug) {
        window.history.replaceState({}, "", `/blog/${cleanSlug}`);
      }
    } else if (lowerPath.startsWith("/page/")) {
      const subSlug = lowerPath.replace(/^\/page\//i, "").replace(/^\/+|\/+$/g, "");
      const systemCanonical: Record<string, { tab: string; path: string }> = {
        home: { tab: "home", path: "/" },
        about: { tab: "about", path: "/about" },
        services: { tab: "services", path: "/services" },
        portfolio: { tab: "portfolio", path: "/portfolio" },
        pricing: { tab: "pricing", path: "/pricing" },
        blog: { tab: "blog", path: "/blog" },
        contact: { tab: "contact", path: "/contact" },
        privacy: { tab: "privacy", path: "/privacy-policy" },
        "privacy-policy": { tab: "privacy", path: "/privacy-policy" },
        terms: { tab: "terms", path: "/terms" },
        "terms-and-conditions": { tab: "terms", path: "/terms" }
      };
      if (systemCanonical[subSlug]) {
        setCurrentTab(systemCanonical[subSlug].tab);
        window.history.replaceState({}, "", systemCanonical[subSlug].path);
      } else {
        setCurrentTab(subSlug);
        window.history.replaceState({}, "", `/${subSlug}`);
      }
    } else if (lowerPath === "/privacy" || lowerPath === "/privacy-policy") {
      setCurrentTab("privacy");
      if (window.location.pathname !== "/privacy-policy") {
        window.history.replaceState({}, "", "/privacy-policy");
      }
    } else if (lowerPath === "/terms" || lowerPath === "/terms-and-conditions") {
      setCurrentTab("terms");
      if (window.location.pathname !== "/terms") {
        window.history.replaceState({}, "", "/terms");
      }
    } else if (
      lowerPath === "/tools/website-speed-test" ||
      lowerPath === "/website-speed-test" ||
      lowerPath === "/speed-test" ||
      lowerPath === "/audit" ||
      lowerPath === "/free-tools/audit"
    ) {
      setCurrentTab("tools/website-speed-test");
      if (window.location.pathname !== "/tools/website-speed-test") {
        window.history.replaceState({}, "", "/tools/website-speed-test");
      }
    } else if (
      lowerPath === "/broken-link-checker" ||
      lowerPath === "/broken-links-checker" ||
      lowerPath === "/404-link-checker" ||
      lowerPath === "/404-checker"
    ) {
      setActiveSeoToolSlug("broken-link-checker");
      setCurrentTab("seo-tools");
      if (window.location.pathname !== "/tools/broken-link-checker") {
        window.history.replaceState({}, "", "/tools/broken-link-checker");
      }
    } else if (lowerPath.startsWith("/tools/")) {
      const toolSlug = lowerPath.replace(/^\/tools\/?/i, "").replace(/\/+$/, "");
      if (toolSlug) {
        setActiveSeoToolSlug(toolSlug);
        setCurrentTab("seo-tools");
        if (window.location.pathname !== `/tools/${toolSlug}`) {
          window.history.replaceState({}, "", `/tools/${toolSlug}`);
        }
      } else {
        setActiveSeoToolSlug("");
        setCurrentTab("seo-tools");
        window.history.replaceState({}, "", "/seo-tools");
      }
    } else if (
      lowerPath === "/seo-tools" ||
      lowerPath === "/seo-tool" ||
      lowerPath.startsWith("/seo-tools/")
    ) {
      const subSlug = lowerPath.replace(/^\/seo-tools\/?/i, "").replace(/\/+$/, "");
      if (subSlug) {
        setActiveSeoToolSlug(subSlug);
        setCurrentTab("seo-tools");
        window.history.replaceState({}, "", `/tools/${subSlug}`);
      } else {
        setActiveSeoToolSlug("");
        setCurrentTab("seo-tools");
        if (window.location.pathname !== "/seo-tools") {
          window.history.replaceState({}, "", "/seo-tools");
        }
      }
    } else if (
      lowerPath === "/free-tools" ||
      lowerPath === "/tools" ||
      lowerPath.startsWith("/free-tools") ||
      lowerPath === "/free-seo-tools" ||
      lowerPath === "/free-seo-tool"
    ) {
      setActiveSeoToolSlug("");
      setCurrentTab("seo-tools");
      if (window.location.pathname !== "/seo-tools") {
        window.history.replaceState({}, "", "/seo-tools");
      }
    } else {
      const slug = path.replace(/^\/+/, "").replace(/\/+$/, "");
      if (slug) {
        setCurrentTab(slug);
      }
    }
  };

  useEffect(() => {
    loadPublicData();
    // Record page view on startup asynchronously
    fetch("/api/analytics/hit", { method: "POST" }).catch(() => {});

    // Sync route state on startup
    syncRouteFromPathname();

    // Check for administrative URL path trigger
    if (window.location.pathname === "/admin-login") {
      setIsAdminOpen(true);
      window.history.replaceState({}, "", "/");
    }

    // Set up popstate listener to make browser back/forward buttons update the tabs
    const handlePopState = () => {
      syncRouteFromPathname();
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Fetch admin operational records only when admin drawer is actively opened
  useEffect(() => {
    if (isAdminOpen || isAuthenticated) {
      loadAdminData();
    }
  }, [isAdminOpen, isAuthenticated]);

  // Find detailed objects for views with leading/trailing slash resilience & alias resolution
  const activeService = resolveService(selectedServiceSlug);
  const activeBlog = blogs.find((b) => {
    if (!selectedBlogSlug) return false;
    const cleanB = decodeURIComponent(b.slug || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const cleanSel = decodeURIComponent(selectedBlogSlug || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return cleanB === cleanSel || b.id === selectedBlogSlug || (b.title && b.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") === cleanSel);
  });
  const activeCustomPage = pages.find(
    (p) => p.slug.replace(/^\/+|\/+$/g, "") === currentTab.replace(/^\/+|\/+$/g, "")
  );
  const isCustomPage = pages.some(
    (p) => p.slug.replace(/^\/+|\/+$/g, "") === currentTab.replace(/^\/+|\/+$/g, "") && !p.isSystem
  );

  // Dynamic FAQ schema removed to prevent rendering pipe breaks

  useEffect(() => {
    if (currentTab === "blog-detail" && activeBlog) {
      fetch(`/api/posts/${activeBlog.id}/view`, { method: "POST" })
        .then(res => res.json())
        .then(data => {
          if (data.views) {
            setBlogs(prev => prev.map(b => b.id === activeBlog.id ? { ...b, views: data.views } : b));
          }
        })
        .catch(console.error);
    }
  }, [currentTab, activeBlog?.id]);

  // Targeted fast single-post fetch if navigating directly or if user refreshed
  useEffect(() => {
    if (currentTab === "blog-detail" && selectedBlogSlug && !activeBlog) {
      let isCancelled = false;
      setIsFetchingBlog(true);
      setBlogFetchFailed(false);
      const cleanSlug = selectedBlogSlug.replace(/^\/+|\/+$/g, "");
      fetch(`/api/posts/${encodeURIComponent(cleanSlug)}`)
        .then((res) => {
          if (!res.ok) {
            if (res.status === 404) setBlogFetchFailed(true);
            return null;
          }
          return res.json();
        })
        .then((post) => {
          if (post && !isCancelled) {
            setBlogs((prev) => {
              if (prev.some((b) => b.id === post.id || b.slug === post.slug)) return prev;
              return [post, ...prev];
            });
            setBlogFetchFailed(false);
          }
        })
        .catch((err) => {
          console.warn("Single post fetch failed:", err);
          if (!isCancelled) setBlogFetchFailed(true);
        })
        .finally(() => {
          if (!isCancelled) setIsFetchingBlog(false);
        });

      return () => {
        isCancelled = true;
      };
    }
  }, [currentTab, selectedBlogSlug, activeBlog]);

  // Synchronize SEO Meta Details dynamically on Tab transition
  useEffect(() => {
    const pageSeoMap: Record<string, { title: string; description: string; keywords?: string }> = {
      home: {
        title: "Metazivo | SEO, AEO & GEO Agency for Rapid Ranking Growth",
        description: "Dominate search with Metazivo – expert SEO, AEO, GEO, WordPress development & Meta Ads. Get high-performance websites that rank fast and convert better.",
        keywords: "SEO agency, AEO agency, GEO engine optimization, WordPress development, Meta Ads, digital growth agency"
      },
      about: {
        title: "About Metazivo | Premium Digital Growth Agency",
        description: "Learn about Metazivo – a top-rated digital agency specializing in technical SEO, Answer Engine Optimization, Generative Engine Optimization and high-converting websites.",
        keywords: "about metazivo, digital growth agency, technical SEO, AEO, GEO"
      },
      services: {
        title: "Our Services | SEO, AEO, GEO, WordPress & Meta Ads",
        description: "Explore Metazivo services: advanced SEO, AEO, GEO, custom WordPress development, Meta Ads management and performance marketing that drives real growth.",
        keywords: "our services, SEO services, AEO services, GEO optimization, custom WordPress development, Meta Ads"
      },
      portfolio: {
        title: "Portfolio | Metazivo Success Stories & Case Studies",
        description: "See real results from Metazivo clients. High-ranking websites, SEO case studies and digital growth projects that delivered measurable ROI.",
        keywords: "portfolio, metazivo case studies, SEO results, client success stories"
      },
      blog: {
        title: "Blog | SEO, AEO & GEO Insights by Metazivo",
        description: "Expert articles on SEO, Answer Engine Optimization, Generative Engine Optimization, WordPress tips and digital marketing strategies from Metazivo.",
        keywords: "SEO blog, AEO insights, GEO optimization guides, WordPress tutorials"
      },
      pricing: {
        title: "Pricing | Affordable SEO & Digital Agency Packages",
        description: "Transparent pricing for Metazivo SEO, AEO, GEO, WordPress and Meta Ads services. Choose the right package for rapid ranking and business growth.",
        keywords: "SEO pricing, digital agency packages, WordPress development rates"
      },
      contact: {
        title: "Contact Metazivo | Get a Free SEO Quote Today",
        description: "Contact Metazivo for a free consultation. Let’s discuss your SEO, AEO, GEO or website project and start ranking higher on Google.",
        keywords: "contact metazivo, free SEO quote, website consultation"
      },
      "free-tools": {
        title: "Free SEO Tools & Meta Tag Generator | Metazivo Free Tools Hub",
        description: "Generate SEO-optimized meta titles and descriptions in seconds with our free tool, perfectly calibrated to Google ranking guidelines (under 60 & 155 chars).",
        keywords: "meta title generator, meta description generator, free SEO tools, google ranking tags, SEO snippet creator"
      },
      "tools/meta-title-description-generator": {
        title: "Free Meta Title & Description Generator | Metazivo",
        description: "Generate SEO-optimized meta titles and descriptions in seconds with our free tool, perfectly calibrated to Google ranking guidelines (under 60 & 155 chars).",
        keywords: "meta title generator, meta description generator, free SEO tools, google ranking tags, SEO snippet creator"
      },
      "tools/website-speed-test": {
        title: "Free Website Speed Test & Core Web Vitals Audit | Metazivo",
        description: "Audit your website speed instantly. Get genuine Core Web Vitals (LCP, INP, CLS, TTFB), server response time, live asset inspection, and actionable speed fixes.",
        keywords: "website speed test, core web vitals audit, test site speed, lcp checker, ttfb test"
      }
    };

    let targetTitle = "";
    let targetDescription = "";
    let targetKeywords = "";

    if (pageSeoMap[currentTab]) {
      targetTitle = pageSeoMap[currentTab].title;
      targetDescription = pageSeoMap[currentTab].description;
      targetKeywords = pageSeoMap[currentTab].keywords || "";
    } else {
      const matchedPage = pages.find((p) => p.slug === currentTab);
      if (matchedPage) {
        targetTitle = matchedPage.seoTitle || `${matchedPage.title} | Metazivo`;
        targetDescription = matchedPage.seoDescription || "Metazivo - Premium Digital Agency";
        targetKeywords = (matchedPage.seoKeywords || []).join(", ");
      } else if (currentTab === "blog-detail") {
        if (activeBlog) {
          targetTitle = activeBlog.seoTitle || `${activeBlog.title} | Metazivo`;
          targetDescription = activeBlog.seoDescription || activeBlog.excerpt || "Expert technical SEO, WordPress engineering, and digital growth playbooks by Metazivo.";
          targetKeywords = (activeBlog.seoKeywords || []).join(", ");
        } else {
          const rawSlug = selectedBlogSlug ? selectedBlogSlug.replace(/^\/+|\/+$/g, "") : "";
          const humanTitle = decodeURIComponent(rawSlug)
            .replace(/[-_]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
          targetTitle = humanTitle ? `${humanTitle} | Metazivo` : "Blog | Metazivo";
          targetDescription = "Expert technical SEO, WordPress engineering, and digital growth playbooks by Metazivo.";
          targetKeywords = "SEO, digital marketing, WordPress, Metazivo";
        }
      } else if (currentTab === "service-detail" && activeService) {
        targetTitle = activeService.seoTitle || `${activeService.title} | Metazivo`;
        targetDescription = activeService.seoDescription || `Maximize your business revenue with Metazivo's professional ${activeService.title} solutions.`;
        targetKeywords = activeService.title;
      } else {
        const capitalizedTab = currentTab.charAt(0).toUpperCase() + currentTab.slice(1);
        targetTitle = currentTab === "home" ? "Metazivo | SEO, AEO & GEO Agency for Rapid Ranking Growth" : `${capitalizedTab} | Metazivo`;
        targetDescription = "Dominate search with Metazivo – expert SEO, AEO, GEO, WordPress development & Meta Ads. Get high-performance websites that rank fast and convert better.";
      }
    }

    document.title = targetTitle;

    // Update Self-Referencing Canonical Tag Dynamically (Resolves GSC Canonical Errors)
    let canonicalPath = "/";
    if (currentTab === "home") {
      canonicalPath = "/";
    } else if (currentTab === "blog-detail") {
      const slug = activeBlog ? activeBlog.slug : selectedBlogSlug;
      const cleanSlug = decodeURIComponent(slug || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      canonicalPath = `/blog/${cleanSlug}`;
    } else if (currentTab === "service-detail") {
      const slug = activeService ? activeService.slug : selectedServiceSlug;
      const cleanSlug = decodeURIComponent(slug || "").toLowerCase().replace(/^\/+|\/+$/g, "");
      canonicalPath = `/service/${cleanSlug}`;
    } else if (currentTab === "services") {
      canonicalPath = "/services";
    } else if (currentTab === "portfolio") {
      canonicalPath = "/portfolio";
    } else if (currentTab === "blog") {
      canonicalPath = "/blog";
    } else if (currentTab === "pricing") {
      canonicalPath = "/pricing";
    } else if (currentTab === "contact") {
      canonicalPath = "/contact";
    } else if (currentTab === "about") {
      canonicalPath = "/about";
    } else if (currentTab === "privacy") {
      canonicalPath = "/privacy-policy";
    } else if (currentTab === "terms") {
      canonicalPath = "/terms";
    } else if (currentTab === "tools/website-speed-test" || currentTab === "website-speed-test") {
      const speedTool = getToolBySlug("website-speed-test");
      targetTitle = speedTool ? getToolMetaTitle(speedTool) : "Website Speed Test - Free Online SEO Tool (Instant & Accurate) | Metazivo";
      targetDescription = speedTool ? getToolMetaDescription(speedTool) : "Use Metazivo's free Website Speed Test to analyze and fix your website instantly. Fast, accurate, and no login required.";
      canonicalPath = "/tools/website-speed-test";
    } else if (currentTab === "seo-tools") {
      const toolDef = getToolBySlug(activeSeoToolSlug);
      if (toolDef) {
        targetTitle = getToolMetaTitle(toolDef);
        targetDescription = getToolMetaDescription(toolDef);
        targetKeywords = [
          toolDef.primaryKeyword,
          ...(toolDef.secondaryKeywords || []),
          toolDef.focusKeyphrase,
          ...(toolDef.tags || []),
          toolDef.name.toLowerCase(),
          "free seo tool",
          toolDef.category.toLowerCase(),
          "metazivo"
        ].filter(Boolean).join(", ");
        canonicalPath = `/tools/${toolDef.slug}`;
      } else {
        targetTitle = "32 Free SEO Tools & AI Optimization Suite (2026) | Metazivo";
        targetDescription = "Access 32 free, production-grade SEO and AI search tools. Audit websites, optimize meta tags, generate schema markup, cluster keywords, and optimize for AEO & GEO.";
        targetKeywords = "free seo tools, website audit tool, schema generator, meta tag generator, aeo geo checker, keyword clustering, technical seo tools, metazivo";
        canonicalPath = "/seo-tools";
      }
    } else if (currentTab === "free-tools" || currentTab === "tools/meta-title-description-generator") {
      canonicalPath = currentTab === "tools/meta-title-description-generator" ? "/tools/meta-title-description-generator" : "/free-tools";
    } else {
      canonicalPath = `/${currentTab.replace(/^\/+|\/+$/g, "")}`;
    }

    const canonicalUrl = `https://metazivo.com${canonicalPath === "/" ? "/" : canonicalPath}`;

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonicalUrl);

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', targetDescription);

    // Update Open Graph and Twitter card tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', targetTitle);
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', targetDescription);
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
    let twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', targetTitle);
    let twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', targetDescription);

    // Update meta keywords
    if (targetKeywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', targetKeywords);
    }

    // Technical SEO: Inject/Update Full Schema.org JSON-LD Graph in <head> for Google & Detailed SEO Extension
    injectSchemaToHead(canonicalPath, {
      blogPost: activeBlog,
      serviceSlug: activeService ? activeService.slug : selectedServiceSlug,
      seoTool: activeSeoToolSlug ? getToolBySlug(activeSeoToolSlug) : null,
      pageData: pages.find((p) => p.slug === currentTab)
    });
  }, [currentTab, pages, activeBlog, activeService, selectedBlogSlug, activeSeoToolSlug, selectedServiceSlug]);

  // Sync Activity Logs inside CRM
  const logActivity = (action: string) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      user: "Mehar Ali Hassan",
      role: userRole,
      action,
      timestamp: new Date().toLocaleTimeString()
    };
    setActivityLogs((prev) => [newLog, ...prev.slice(0, 19)]);
  };

  // Nav Handlers
  const handleNavigate = (tab: string) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (tab === "home") {
      setCurrentTab("home");
      window.history.pushState({}, "", "/");
    } else if (
      tab === "tools/website-speed-test" ||
      tab === "website-speed-test" ||
      tab === "speed-test" ||
      tab === "free-tools/audit"
    ) {
      setCurrentTab("tools/website-speed-test");
      window.history.pushState({}, "", "/tools/website-speed-test");
    } else if (tab.startsWith("tools/")) {
      const subSlug = tab.replace(/^tools\/?/i, "").replace(/\/+$/, "");
      if (subSlug === "website-speed-test") {
        setCurrentTab("tools/website-speed-test");
        window.history.pushState({}, "", "/tools/website-speed-test");
      } else {
        const toolDef = getToolBySlug(subSlug);
        const targetSlug = toolDef ? toolDef.slug : subSlug;
        setActiveSeoToolSlug(targetSlug);
        setCurrentTab("seo-tools");
        window.history.pushState({}, "", `/tools/${targetSlug}`);
      }
    } else if (tab === "seo-tools" || tab.startsWith("seo-tools/")) {
      const subSlug = tab.replace(/^seo-tools\/?/i, "").replace(/\/+$/, "");
      if (!subSlug) {
        setActiveSeoToolSlug("");
        setCurrentTab("seo-tools");
        window.history.pushState({}, "", "/seo-tools");
      } else if (subSlug === "website-speed-test") {
        setCurrentTab("tools/website-speed-test");
        window.history.pushState({}, "", "/tools/website-speed-test");
      } else {
        const toolDef = getToolBySlug(subSlug);
        const targetSlug = toolDef ? toolDef.slug : subSlug;
        setActiveSeoToolSlug(targetSlug);
        setCurrentTab("seo-tools");
        window.history.pushState({}, "", `/tools/${targetSlug}`);
      }
    } else if (
      tab === "free-tools" ||
      tab === "tools" ||
      tab === "free-seo-tools"
    ) {
      setActiveSeoToolSlug("");
      setCurrentTab("seo-tools");
      window.history.pushState({}, "", "/seo-tools");
    } else if (tab === "privacy" || tab === "privacy-policy") {
      setCurrentTab("privacy");
      window.history.pushState({}, "", "/privacy-policy");
    } else if (tab === "terms" || tab === "terms-and-conditions") {
      setCurrentTab("terms");
      window.history.pushState({}, "", "/terms");
    } else {
      const cleanTab = tab.replace(/^\/+|\/+$/g, "");
      setCurrentTab(cleanTab);
      window.history.pushState({}, "", `/${cleanTab}`);
    }
  };

  const handleOpenService = (slug: string) => {
    const matched = resolveService(slug);
    const targetSlug = matched ? matched.slug : slug.replace(/^\/+|\/+$/g, "");
    setSelectedServiceSlug(targetSlug);
    setCurrentTab("service-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.pushState({}, "", `/service/${targetSlug}`);
  };

  const handleOpenBlog = (slug: string) => {
    const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
    setSelectedBlogSlug(cleanSlug);
    setCurrentTab("blog-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.pushState({}, "", `/blog/${cleanSlug}`);
    // Hit view metric
    fetch("/api/analytics/hit", { method: "POST" }).catch(() => {});
  };

  const handleNavigateSeoTool = (slug: string) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!slug || slug === "hub" || slug === "seo-tools") {
      setActiveSeoToolSlug("");
      setCurrentTab("seo-tools");
      window.history.pushState({}, "", "/seo-tools");
    } else if (slug === "website-speed-test") {
      setCurrentTab("tools/website-speed-test");
      window.history.pushState({}, "", "/tools/website-speed-test");
    } else {
      setActiveSeoToolSlug(slug);
      setCurrentTab("seo-tools");
      window.history.pushState({}, "", `/tools/${slug}`);
    }
  };

  // Intercept anchor clicks within blog articles so internal links navigate without page reload
  const handleArticleLinkClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest("a");
    if (!target) return;
    
    const href = target.getAttribute("href");
    if (!href) return;

    // Check if it is an internal link or metazivo.com link
    const isInternal = 
      href.startsWith("/") || 
      href.startsWith("#") ||
      href.includes("metazivo.com") ||
      href.includes(window.location.host);

    if (isInternal) {
      e.preventDefault();
      e.stopPropagation();

      // Extract path
      let cleanPath = href.replace(/^https?:\/\/(www\.)?metazivo\.com/i, "");
      cleanPath = cleanPath.replace(new RegExp(`^https?:\\/\\/${window.location.host}`, 'i'), '');
      
      const linkText = (target.innerText || "").toLowerCase();

      // If href was empty, root slash, or just domain:
      if (!cleanPath || cleanPath === "/" || cleanPath === "") {
        if (linkText.includes("seo tool") || linkText.includes("speed") || linkText.includes("audit")) {
          handleNavigate("tools/website-speed-test");
          return;
        }
        if (linkText.includes("responsive") || linkText.includes("design") || linkText.includes("web dev") || linkText.includes("website")) {
          handleOpenService("website-development");
          return;
        }
        handleNavigate("home");
        return;
      }

      // Check special aliases
      const lower = cleanPath.toLowerCase().replace(/\/+$/, "");
      if (
        lower === "/tools/website-speed-test" ||
        lower === "/website-speed-test" ||
        lower === "/speed-test" ||
        lower === "/audit" ||
        linkText.includes("speed test") ||
        linkText.includes("speed audit")
      ) {
        handleNavigate("tools/website-speed-test");
      } else if (lower.startsWith("/tools/")) {
        const toolSlug = lower.replace("/tools/", "").replace(/^\/+|\/+$/g, "");
        handleNavigateSeoTool(toolSlug);
      } else if (lower.startsWith("/seo-tools/")) {
        const toolSlug = lower.replace("/seo-tools/", "").replace(/^\/+|\/+$/g, "");
        handleNavigateSeoTool(toolSlug);
      } else if (
        lower === "/seo-tools" ||
        lower === "/seo-tool" ||
        linkText.includes("seo tools suite")
      ) {
        handleNavigateSeoTool("");
      } else if (
        lower === "/free-tools" || 
        lower.startsWith("/free-tools") ||
        lower.startsWith("/free-seo-tool")
      ) {
        handleNavigateSeoTool("");
      } else if (lower.startsWith("/blog/")) {
        const slug = lower.replace("/blog/", "").replace(/^\/+|\/+$/g, "");
        handleOpenBlog(slug);
      } else if (lower.startsWith("/service/")) {
        const slug = lower.replace("/service/", "").replace(/^\/+|\/+$/g, "");
        handleOpenService(slug);
      } else if (linkText.includes("responsive") || linkText.includes("web development") || linkText.includes("website design")) {
        handleOpenService("website-development");
      } else {
        const tab = lower.replace(/^\/+|\/+$/g, "");
        handleNavigate(tab || "home");
      }
    }
  };

  // -----------------------------------------------------------------------------
  // CRM AUTHENTICATION HANDLERS
  // -----------------------------------------------------------------------------
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    if (usernameInput.trim() === "hassan" && passwordInput.trim() === "ali@123hassan") {
      setLoginStep("tfa"); // Two Factor Authentication
    } else {
      setAuthError("Incorrect Username or Password.");
    }
  };

  const handleTfaVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (tfaCode.trim() === "331122") {
      setIsAuthenticated(true);
      logActivity("Logged into Administrative Portal");
      loadAllData();
    } else {
      setAuthError("Incorrect 2FA authenticator token.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginStep("login");
    setUsernameInput("");
    setPasswordInput("");
    setTfaCode("");
    logActivity("Logged out of Portal");
  };

  // -----------------------------------------------------------------------------
  // BLOG CMS HANDLERS
  // -----------------------------------------------------------------------------
  const handleCreatePostTrigger = () => {
    setEditingPost({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      status: "draft",
      featuredImage: "",
      gallery: [],
      readingTime: 5,
      featured: false,
      sticky: false,
      categories: ["SEO Blogging"],
      tags: [],
      seoTitle: "",
      seoDescription: "",
      seoKeywords: [],
      focusKeywords: [],
      canonicalUrl: "",
      robotsMeta: { index: true, follow: true },
      openGraph: { title: "", description: "", image: "" },
      twitterCard: { cardType: "summary_large_image", title: "", description: "", image: "" },
      breadcrumbTitle: "",
      seoScore: 80,
      schemas: []
    });
    setIsEditingPost(true);
  };

  const handleEditPostTrigger = (post: BlogPost) => {
    setEditingPost(post);
    setIsEditingPost(true);
  };

  const handleSavePost = async () => {
    if (!editingPost.title) return;
    try {
      const isNew = !editingPost.id;
      const url = isNew ? "/api/posts" : `/api/posts/${editingPost.id}`;
      const method = isNew ? "POST" : "PUT";

      // Always guarantee valid, SEO-optimized fallback for Meta Title and Meta Description
      const finalSeoTitle = editingPost.seoTitle?.trim() || `${editingPost.title.trim()} | Metazivo`;
      const finalSeoDesc = editingPost.seoDescription?.trim() || editingPost.excerpt?.trim() || "";

      // Calculate simple SEO score before saving to maintain correct database state
      const wordCount = editingPost.content ? editingPost.content.trim().split(/\s+/).filter(Boolean).length : 0;
      let score = 80;
      if (wordCount > 400) score += 10;
      if (finalSeoTitle) score += 5;
      if (finalSeoDesc) score += 5;

      // Auto-generate Google-ready Schema (BlogPosting + FAQs + Breadcrumbs) if none configured
      let finalSchemas = editingPost.schemas || [];
      if (finalSchemas.length === 0) {
        try {
          const autoJson = generateBlogSchemaJson({
            title: editingPost.title,
            slug: editingPost.slug || editingPost.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            content: editingPost.content,
            excerpt: finalSeoDesc,
            focusKeywords: editingPost.focusKeywords,
            author: editingPost.author,
            publishDate: editingPost.publishDate,
            featuredImage: editingPost.featuredImage
          });
          finalSchemas = [
            {
              id: `schema-auto-${Date.now()}`,
              type: "BlogPosting",
              jsonData: autoJson
            }
          ];
        } catch (schemaGenErr) {
          console.warn("Auto schema generation on save:", schemaGenErr);
        }
      }

      const payloadToSave = {
        ...editingPost,
        seoTitle: finalSeoTitle,
        seoDescription: finalSeoDesc,
        schemas: finalSchemas,
        openGraph: {
          ...(editingPost.openGraph || {}),
          title: editingPost.openGraph?.title || finalSeoTitle,
          description: editingPost.openGraph?.description || finalSeoDesc,
          image: editingPost.openGraph?.image || editingPost.featuredImage || ""
        },
        twitterCard: {
          ...(editingPost.twitterCard || {}),
          cardType: "summary_large_image",
          title: editingPost.twitterCard?.title || finalSeoTitle,
          description: editingPost.twitterCard?.description || finalSeoDesc,
          image: editingPost.twitterCard?.image || editingPost.featuredImage || ""
        },
        seoScore: Math.min(100, score)
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadToSave)
      });

      if (res.ok) {
        setIsEditingPost(false);
        setEditingPost({});
        loadAllData();
        logActivity(`${isNew ? "Created" : "Updated"} Blog: ${editingPost.title}`);
      }
    } catch (err) {
      console.error("Failed to commit post update", err);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this blog post?")) return;
    try {
      const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
      if (res.ok) {
        loadAllData();
        logActivity(`Deleted blog post`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // -----------------------------------------------------------------------------
  // TAG CMS HANDLERS
  // -----------------------------------------------------------------------------
  const handleCreateTag = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newTagName.trim();
    if (!name) {
      setTagError("Tag name cannot be empty");
      return;
    }
    try {
      const res = await fetch("/api/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      });
      if (res.ok) {
        setNewTagName("");
        setTagError("");
        await loadAllData();
        logActivity(`Created tag: "${name}"`);
      } else {
        const errData = await res.json();
        setTagError(errData.error || "Failed to create tag");
      }
    } catch (err) {
      setTagError("Network error while creating tag");
    }
  };

  const handleRenameTag = async (oldName: string) => {
    const newName = renameValue.trim();
    if (!newName) {
      setTagError("New tag name cannot be empty");
      return;
    }
    if (newName === oldName) {
      setRenamingTag(null);
      return;
    }
    try {
      const res = await fetch(`/api/tags/${encodeURIComponent(oldName)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName })
      });
      if (res.ok) {
        setRenamingTag(null);
        setRenameValue("");
        setTagError("");
        await loadAllData();
        logActivity(`Renamed tag "${oldName}" to "${newName}"`);
      } else {
        const errData = await res.json();
        setTagError(errData.error || "Failed to rename tag");
      }
    } catch (err) {
      setTagError("Network error while renaming tag");
    }
  };

  const handleDeleteTag = async (name: string) => {
    if (!window.confirm(`Are you sure you want to delete tag "${name}"? This will remove it from all associated blog posts.`)) {
      return;
    }
    try {
      const res = await fetch(`/api/tags/${encodeURIComponent(name)}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setTagError("");
        await loadAllData();
        logActivity(`Deleted tag: "${name}"`);
      } else {
        const errData = await res.json();
        setTagError(errData.error || "Failed to delete tag");
      }
    } catch (err) {
      setTagError("Network error while deleting tag");
    }
  };

  // -----------------------------------------------------------------------------
  // MEDIA CMS HANDLERS
  // -----------------------------------------------------------------------------
  const handleUploadAsset = async (assetData: Partial<MediaAsset>): Promise<MediaAsset | null> => {
    try {
      const isEdit = !!assetData.id;
      const url = "/api/media";
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(assetData)
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Upload failed with status ${res.status}`);
      }
      const savedAsset: MediaAsset = await res.json();
      setMediaAssets(prev => {
        const idx = prev.findIndex(a => a.id === savedAsset.id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = savedAsset;
          return updated;
        }
        return [savedAsset, ...prev];
      });
      logActivity(`${isEdit ? "Updated" : "Uploaded"} media asset: ${savedAsset.name || savedAsset.id}`);
      return savedAsset;
    } catch (err: any) {
      console.error("handleUploadAsset error:", err);
      throw err;
    }
  };

  const handleDeleteAsset = async (id: string) => {
    try {
      // Optimistic instant delete from UI state
      setMediaAssets(prev => prev.filter(a => a.id !== id));
      const res = await fetch(`/api/media/${id}`, { method: "DELETE" });
      if (res.ok) {
        logActivity("Deleted media asset");
      } else {
        // Rollback on failure
        const fallbackRes = await fetch("/api/media").catch(() => null);
        if (fallbackRes?.ok) setMediaAssets(await fallbackRes.json());
      }
    } catch (err) {
      console.error("handleDeleteAsset error:", err);
    }
  };

  // -----------------------------------------------------------------------------
  // CONTACT LEAD CMS HANDLERS
  // -----------------------------------------------------------------------------
  const handleUpdateLeadStatus = async (id: string, status: 'unread' | 'read' | 'replied' | 'archived', notes?: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes })
      });
      if (res.ok) {
        loadAllData();
        logActivity(`Updated lead status to ${status}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // -----------------------------------------------------------------------------
  // REDIRECT RULE CMS HANDLERS
  // -----------------------------------------------------------------------------
  const handleCreateRedirect = async (fromPath: string, toPath: string, statusCode: number) => {
    try {
      const res = await fetch("/api/redirects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fromPath, toPath, statusCode })
      });
      if (res.ok) {
        loadAllData();
        logActivity(`Created redirect rule from ${fromPath}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteRedirect = async (id: string) => {
    try {
      const res = await fetch(`/api/redirects/${id}`, { method: "DELETE" });
      if (res.ok) {
        loadAllData();
        logActivity("Deleted redirect rule");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#FF5722]/20 selection:text-[#FF5722] relative overflow-hidden">
      
      {/* Decorative Background Glow Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-orange-100/30 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-emerald-50/25 rounded-full blur-[80px]"></div>
      </div>
      
      {/* Upper Navigation bar */}
      <Header
        currentTab={currentTab}
        onNavigate={handleNavigate}
        contactInfo={contactInfo || undefined}
        customPages={pages}
      />

      {/* Main page router viewport */}
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: HOME PAGE */}
          {currentTab === "home" && (
            <motion.div
              key="home"
              initial={prefersReduced ? {} : { opacity: 0, filter: "blur(8px)", y: 15 }}
              animate={prefersReduced ? {} : { opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={prefersReduced ? {} : { opacity: 0, filter: "blur(8px)", y: -15 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              id="view-home"
              className="pb-24 bg-white text-slate-800 relative overflow-hidden font-sans"
            >
              
              {/* Cinematic Parallax Background Layers */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-[0.03] mix-blend-multiply" />
                {/* Slower scrolling back grid */}
                <motion.div 
                  className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#FF5722_1.5px,transparent_1.5px)] [background-size:24px_24px]"
                  style={{ y: yGrid }}
                />
                {/* Slower scrolling ambient orange orbs */}
                <motion.div 
                  className="absolute top-20 left-10 w-[500px] h-[500px] rounded-full bg-[#FF5722]/3 blur-[120px]"
                  style={{ y: yOrb1 }}
                />
                <motion.div 
                  className="absolute top-1/2 right-10 w-[600px] h-[600px] rounded-full bg-[#FF5722]/2 blur-[140px]"
                  style={{ y: yOrb2 }}
                />
              </div>

              {/* 1. HERO SECTION */}
              <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 z-10" id="hero-showcase">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left: Cinematic Content */}
                  <ScrollReveal className="lg:col-span-7 space-y-8 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-100 rounded-full text-xs text-[#FF5722] font-mono tracking-wider uppercase shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-ping" />
                      <span>Top Rated Digital Agency</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-slate-900">
                      Websites Built to Load Fast <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5722] via-[#FF7043] to-[#FF8A50]">
                        and Win Top Search Rankings.
                      </span>
                    </h1>

                    <p className="text-slate-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                      We help growing businesses build custom websites, improve organic search visibility, and run profitable customer acquisition campaigns. No slow templates, no inflated marketing promises—just clean code and measurable results.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start pt-4 flex-wrap">
                      <a
                        href="/seo-tools"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate("seo-tools");
                        }}
                        className="group px-7 py-3.5 bg-gradient-to-r from-[#FF5722] via-[#FF7043] to-orange-600 hover:from-orange-600 hover:to-[#FF5722] text-white rounded-full text-xs font-black uppercase tracking-wider shadow-[0_4px_20px_rgba(255,87,34,0.35)] hover:shadow-[0_6px_25px_rgba(255,87,34,0.5)] flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95 duration-150"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Free SEO Tools Suite (32)</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </a>

                      <MagneticButton
                        href="#core-services"
                        onClick={(e) => {
                          e?.preventDefault();
                          const target = document.getElementById("core-services");
                          target?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="group px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300/80 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Our Services</span>
                      </MagneticButton>

                      <MagneticButton
                        href="/contact"
                        onClick={(e) => {
                          e?.preventDefault();
                          handleNavigate("contact");
                        }}
                        className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200/80 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Get Free Quote
                      </MagneticButton>
                    </div>

                    {/* High-Visibility Crawlable Quick Links to Popular Tools */}
                    <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono">
                      <span className="text-slate-400 font-bold uppercase text-[10px] mr-1">Direct Tools:</span>
                      <a
                        href="/tools/seo-audit-checker"
                        onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("seo-audit-checker"); }}
                        className="px-2.5 py-1 rounded-lg bg-orange-50/80 hover:bg-[#FF5722] text-slate-700 hover:text-white border border-orange-200/70 transition-all text-[11px] font-semibold flex items-center gap-1"
                      >
                        <span>🔍 Audit</span>
                      </a>
                      <a
                        href="/tools/meta-title-description-generator"
                        onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("meta-title-description-generator"); }}
                        className="px-2.5 py-1 rounded-lg bg-orange-50/80 hover:bg-[#FF5722] text-slate-700 hover:text-white border border-orange-200/70 transition-all text-[11px] font-semibold flex items-center gap-1"
                      >
                        <span>🏷️ Meta Tags</span>
                      </a>
                      <a
                        href="/tools/incoming-links-checker"
                        onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("incoming-links-checker"); }}
                        className="px-2.5 py-1 rounded-lg bg-orange-50/80 hover:bg-[#FF5722] text-slate-700 hover:text-white border border-orange-200/70 transition-all text-[11px] font-semibold flex items-center gap-1"
                      >
                        <span>🔗 Toxic Links</span>
                      </a>
                      <a
                        href="/tools/website-speed-test"
                        onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("website-speed-test"); }}
                        className="px-2.5 py-1 rounded-lg bg-orange-50/80 hover:bg-[#FF5722] text-slate-700 hover:text-white border border-orange-200/70 transition-all text-[11px] font-semibold flex items-center gap-1"
                      >
                        <span>⚡ Speed</span>
                      </a>
                      <a
                        href="/tools/broken-link-checker"
                        onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("broken-link-checker"); }}
                        className="px-2.5 py-1 rounded-lg bg-orange-50/80 hover:bg-[#FF5722] text-slate-700 hover:text-white border border-orange-200/70 transition-all text-[11px] font-semibold flex items-center gap-1"
                      >
                        <span>⚠️ 404 Finder</span>
                      </a>
                    </div>

                    {/* Trust Signal metrics */}
                    <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80 max-w-md mx-auto lg:mx-0 text-left">
                      <div>
                        <span className="block text-2xl font-black text-slate-900 font-mono">99%</span>
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Core Web Vitals</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-black text-[#FF5722] font-mono">+320%</span>
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">SEO Visibility</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-black text-slate-900 font-mono">32</span>
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Free SEO Tools</span>
                      </div>
                    </div>

                    {/* Live Website Diagnostic Quick Bar */}
                    <div className="p-4 bg-white/95 backdrop-blur-md rounded-2xl border-2 border-orange-200/80 shadow-md max-w-xl mx-auto lg:mx-0 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          Live Website Diagnostic Engine
                        </span>
                        <span className="text-[10px] font-mono font-bold text-[#FF5722] bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">
                          100% Free
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="url"
                          id="quick-audit-url-input"
                          placeholder="https://yourwebsite.com"
                          className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-800 focus:outline-none focus:border-[#FF5722] focus:ring-1 focus:ring-[#FF5722] bg-slate-50/50"
                        />
                        <button
                          onClick={() => {
                            const inp = document.getElementById("quick-audit-url-input") as HTMLInputElement;
                            const targetUrl = inp?.value ? encodeURIComponent(inp.value.trim()) : "";
                            handleNavigateSeoTool(targetUrl ? `seo-audit-checker?url=${targetUrl}` : "seo-audit-checker");
                          }}
                          className="px-4 py-2.5 bg-[#FF5722] hover:bg-[#FF7043] text-white text-xs font-bold rounded-xl transition-all shadow-sm cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5"
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>Audit Free</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-500 font-mono">
                        <span className="font-bold text-slate-600">Quick Test:</span>
                        <button onClick={() => handleNavigateSeoTool("seo-audit-checker")} className="hover:text-[#FF5722] underline cursor-pointer">SEO Audit</button>
                        <span>•</span>
                        <button onClick={() => handleNavigate("tools/website-speed-test")} className="hover:text-[#FF5722] underline cursor-pointer">Speed Test</button>
                        <span>•</span>
                        <button onClick={() => handleNavigateSeoTool("incoming-links-checker")} className="hover:text-[#FF5722] underline cursor-pointer">Backlinks</button>
                        <span>•</span>
                        <button onClick={() => handleNavigateSeoTool("keyword-clustering")} className="hover:text-[#FF5722] underline cursor-pointer">Keyword Clusters</button>
                      </div>
                    </div>
                  </ScrollReveal>

                  {/* Right: High-performance 0-rerender 3D Parallax Visual */}
                  <HeroVisual prefersReduced={prefersReduced} heroImage={hero3D} />
                </div>
            </section>

            {/* 3. INFINITE MARQUEE TICKER */}
            <div className="w-full bg-slate-50 py-6 border-y border-slate-200/60 relative z-10 overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-20" />
              <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-20" />
              
              <div className="flex select-none overflow-hidden">
                <motion.div 
                  animate={{ x: [0, -1000] }}
                  transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                  className="flex whitespace-nowrap gap-12 text-sm sm:text-base font-bold text-slate-800 uppercase tracking-[0.15em] shrink-0"
                >
                  <span className="flex items-center gap-3">Data-Driven SEO <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Smart Development <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Content Authority <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Scalable Growth <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Data-Driven SEO <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Smart Development <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Content Authority <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Scalable Growth <span className="text-[#FF5722]">✦</span></span>
                </motion.div>
                <motion.div 
                  animate={{ x: [0, -1000] }}
                  transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                  className="flex whitespace-nowrap gap-12 text-sm sm:text-base font-bold text-slate-800 uppercase tracking-[0.15em] shrink-0"
                  aria-hidden="true"
                >
                  <span className="flex items-center gap-3">Data-Driven SEO <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Smart Development <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Content Authority <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Scalable Growth <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Data-Driven SEO <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Smart Development <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Content Authority <span className="text-[#FF5722]">✦</span></span>
                  <span className="flex items-center gap-3">Scalable Growth <span className="text-[#FF5722]">✦</span></span>
                </motion.div>
              </div>
            </div>

            {/* 2. CORE SERVICES (Unified High-Performance Services Grid) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16 relative z-10" id="core-services">
              <div className="text-center space-y-4">
                <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full font-sans">Our Capabilities</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">Services Built for Growth</h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto font-light font-sans">
                  We build fast websites, run targeted ad campaigns, and rank your business on search engines. No slow pre-made themes, just clean custom code that delivers results.
                </p>
              </div>

              <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {servicesData.map((srv) => (
                  <a
                    key={srv.id}
                    id={`homepage-service-${srv.slug}`}
                    href={`/service/${srv.slug}`}
                    className="h-full block group cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenService(srv.slug);
                    }}
                  >
                    <ThreeDTiltCard 
                      className="h-full flex flex-col justify-between p-7 bg-white border border-slate-200/85 hover:border-[#FF5722]/30 rounded-[32px] transition-all duration-300 shadow-sm hover:shadow-md"
                      glowColor="rgba(255, 87, 34, 0.12)"
                      tiltMaxAngle={8}
                    >
                      <div className="space-y-6 h-full flex flex-col justify-between">
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <div className="w-12 h-12 bg-[#FF5722]/10 border border-[#FF5722]/20 rounded-2xl flex items-center justify-center text-[#FF5722]">
                              <ServiceIcon name={srv.icon} className="w-6 h-6" />
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#FF5722] transition-colors font-sans">
                              {srv.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light line-clamp-4 font-sans">
                              {srv.description}
                            </p>
                          </div>

                          {srv.deliverables && srv.deliverables.length > 0 && (
                            <div className="pt-4 border-t border-slate-100 space-y-2">
                              <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-slate-400 block">Key Deliverables</span>
                              <div className="grid grid-cols-1 gap-1.5">
                                {srv.deliverables.slice(0, 3).map((del, dIdx) => (
                                  <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-600 font-medium font-sans">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722]" />
                                    <span>{del}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#FF5722] group-hover:text-[#FF7043] transition-colors inline-flex items-center gap-1.5 font-sans">
                            <span>Explore Service Detail</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </ThreeDTiltCard>
                  </a>
                ))}
              </StaggerReveal>
            </section>

            {/* 2.5 WHY CHOOSE METAZIVO (Bespoke vs Standard Templates) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10" id="why-choose-us">
              <div className="bg-slate-50 border border-slate-200/80 rounded-[40px] p-8 sm:p-12 lg:p-16 space-y-12 shadow-sm">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                  <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">The Metazivo Standard</span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Why Smart Businesses Avoid Cheap Templates</h2>
                  <p className="text-xs sm:text-sm text-slate-600 font-light">
                    Slow templates loaded with bulky plugin codes repel buyers and rank horribly. Here is how Metazivo's custom digital engineering makes you stand out.
                  </p>
                </div>

                <StaggerReveal className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
                  {/* Slow Templates Card */}
                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="h-full bg-white border border-slate-150 p-8 rounded-[32px] space-y-6 shadow-sm flex flex-col justify-between"
                      glowColor="rgba(239, 68, 68, 0.08)"
                      tiltMaxAngle={6}
                    >
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 text-red-500">
                          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                            <ShieldAlert className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg font-extrabold text-slate-900">Standard Sluggish Templates</h3>
                        </div>
                        <p className="text-xs text-slate-600 font-light leading-relaxed">
                          Most generic agencies use pre-designed themes with heavy visual builders (Elementor, Divi) and redundant scripts that bloat your backend.
                        </p>
                        <ul className="space-y-3 text-xs text-slate-600">
                          <li className="flex items-start gap-2">
                            <span className="text-red-500 font-bold mt-0.5 font-mono">✕</span>
                            <span><strong>Poor Load Speed:</strong> Long rendering times exceeding 4.5 seconds cause over 50% of your mobile traffic to bounce.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-red-500 font-bold mt-0.5 font-mono">✕</span>
                            <span><strong>Severe Security Risks:</strong> Over-reliance on random third-party plugins opens up vulnerable entry paths for hackers.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-red-500 font-bold mt-0.5 font-mono">✕</span>
                            <span><strong>Cookie-Cutter Aesthetics:</strong> Your website looks exactly like thousands of other websites, failing to project brand status.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-red-500 font-bold mt-0.5 font-mono">✕</span>
                            <span><strong>Flawed On-Page SEO:</strong> No optimized sitemap, dynamic meta tags, or clean markup structure, making it hard to rank.</span>
                          </li>
                        </ul>
                      </div>
                    </ThreeDTiltCard>
                  </div>

                  {/* Metazivo Custom Card */}
                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="h-full bg-[#0a0a0c] text-white p-8 rounded-[32px] space-y-6 shadow-xl relative overflow-hidden border border-[#FF5722]/10 flex flex-col justify-between"
                      glowColor="rgba(255, 87, 34, 0.16)"
                      tiltMaxAngle={7}
                    >
                      <div className="space-y-6 relative z-10">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5722]/10 rounded-full blur-2xl pointer-events-none" />
                        <div className="flex items-center gap-3 text-[#FF5722]">
                          <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-[#FF5722]" />
                          </div>
                          <h3 className="text-lg font-extrabold text-white">The Metazivo Approach</h3>
                        </div>
                        <p className="text-xs text-slate-400 font-light leading-relaxed">
                          We build custom websites and applications with clean, hand-crafted code. You get fast load times, rock-solid security, and an interface that converts visitors into paying clients.
                        </p>
                        <ul className="space-y-3 text-xs text-slate-300">
                          <li className="flex items-start gap-2">
                            <span className="text-[#FF5722] font-bold mt-0.5 font-mono">✓</span>
                            <span><strong>Sub-Second Load Times:</strong> Pages load in under 1.2 seconds, consistently passing Google's Core Web Vitals with 95+ scores.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-[#FF5722] font-bold mt-0.5 font-mono">✓</span>
                            <span><strong>Airtight Security:</strong> Clean codebase without bloated third-party plugins, protected with automated cloud backups and server-side validation.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-[#FF5722] font-bold mt-0.5 font-mono">✓</span>
                            <span><strong>Distinct Custom Design:</strong> Tailored specifically to your brand guidelines, making your business look established and credible.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-[#FF5722] font-bold mt-0.5 font-mono">✓</span>
                            <span><strong>Search-Ready Structure:</strong> Built-in JSON-LD schema markup, clean canonical URLs, and semantic HTML that search engines easily index.</span>
                          </li>
                        </ul>
                      </div>
                    </ThreeDTiltCard>
                  </div>
                </StaggerReveal>
              </div>
            </section>

            {/* 2.6 TRUSTED PARTNER (Trust Cards Section) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 relative z-10" id="trust-blueprint">
              <div className="text-center space-y-4 max-w-2xl mx-auto">
                <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">Guaranteed Reliability</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Trusted by businesses looking for reliable digital growth</h2>
                <p className="text-xs sm:text-sm text-slate-600 font-light">
                  We stand by real metrics and professional accountability. No gimmicks, just exceptional digital engineering and strategic support.
                </p>
              </div>

              <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                {/* Card 1: Professional Service */}
                <div className="h-full">
                  <ThreeDTiltCard 
                    className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm hover:border-[#FF5722]/30 transition-all group cursor-pointer h-full"
                    glowColor="rgba(255, 87, 34, 0.06)"
                    tiltMaxAngle={6}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722] group-hover:scale-110 transition-transform">
                      <User className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">Professional Service</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Dedicated expert team ensuring flawless execution of your web projects.
                    </p>
                  </ThreeDTiltCard>
                </div>

                {/* Card 2: Transparent Communication */}
                <div className="h-full">
                  <ThreeDTiltCard 
                    className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm hover:border-[#FF5722]/30 transition-all group cursor-pointer h-full"
                    glowColor="rgba(255, 87, 34, 0.06)"
                    tiltMaxAngle={6}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722] group-hover:scale-110 transition-transform">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">Transparent Communication</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Regular updates, detailed reporting, and absolute clarity at every step.
                    </p>
                  </ThreeDTiltCard>
                </div>

                {/* Card 3: No Empty Promises */}
                <div className="h-full">
                  <ThreeDTiltCard 
                    className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm hover:border-[#FF5722]/30 transition-all group cursor-pointer h-full"
                    glowColor="rgba(255, 87, 34, 0.06)"
                    tiltMaxAngle={6}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722] group-hover:scale-110 transition-transform">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">No Empty Promises</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Real metrics, sustainable growth, and honest consultation.
                    </p>
                  </ThreeDTiltCard>
                </div>

                {/* Card 4: On-Time Delivery */}
                <div className="h-full">
                  <ThreeDTiltCard 
                    className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm hover:border-[#FF5722]/30 transition-all group cursor-pointer h-full"
                    glowColor="rgba(255, 87, 34, 0.06)"
                    tiltMaxAngle={6}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722] group-hover:scale-110 transition-transform">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">On-Time Delivery</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Strictly respecting deadlines and launching within planned timelines.
                    </p>
                  </ThreeDTiltCard>
                </div>
              </StaggerReveal>
            </section>

            {/* 2.7 OUR STRATEGIC PROCESS BLUEPRINT */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 relative z-10" id="strategic-process">
              <div className="text-center space-y-4 max-w-2xl mx-auto">
                <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">Strategic Blueprint</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Our 5-Step Digital Scale Blueprint</h2>
                <p className="text-xs sm:text-sm text-slate-600 font-light">
                  We don't rely on guesswork. We implement a systematic, step-by-step engineering roadmap to transform your business from invisible to market leader.
                </p>
              </div>

              <div className="relative">
                {/* Horizontal progress lines for desktop (placed outside staggered container to sit behind correctly) */}
                <div className="hidden md:block absolute top-[44px] left-12 right-12 h-0.5 bg-slate-200/80 z-0 pointer-events-none" />

                <StaggerReveal className="grid grid-cols-1 md:grid-cols-5 gap-6 pt-4 relative z-10">
                  {/* Step 1 */}
                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="bg-white border border-slate-150 p-6 rounded-2xl relative z-10 shadow-sm flex flex-col justify-between h-full cursor-pointer"
                      glowColor="rgba(255, 87, 34, 0.05)"
                      tiltMaxAngle={8}
                    >
                      <div className="space-y-4">
                        <span className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-800 font-mono border border-slate-200">01</span>
                        <h3 className="text-sm font-bold text-slate-900">Technical Audit</h3>
                        <p className="text-[11px] text-slate-600 font-light leading-relaxed">
                          We dissect your current performance, study competitor backlinks, and map out high-value commercial keyword opportunities.
                        </p>
                      </div>
                    </ThreeDTiltCard>
                  </div>

                  {/* Step 2 */}
                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="bg-white border border-slate-150 p-6 rounded-2xl relative z-10 shadow-sm flex flex-col justify-between h-full cursor-pointer"
                      glowColor="rgba(255, 87, 34, 0.05)"
                      tiltMaxAngle={8}
                    >
                      <div className="space-y-4">
                        <span className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-800 font-mono border border-slate-200">02</span>
                        <h3 className="text-sm font-bold text-slate-900">Figma UI Blueprint</h3>
                        <p className="text-[11px] text-slate-600 font-light leading-relaxed">
                          Our graphic designers craft custom responsive wireframes and cohesive modern styles ensuring flawless user conversions.
                        </p>
                      </div>
                    </ThreeDTiltCard>
                  </div>

                  {/* Step 3 */}
                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="bg-white border border-slate-150 p-6 rounded-2xl relative z-10 shadow-sm flex flex-col justify-between h-full cursor-pointer"
                      glowColor="rgba(255, 87, 34, 0.08)"
                      tiltMaxAngle={8}
                    >
                      <div className="space-y-4">
                        <span className="w-10 h-10 rounded-full bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-xs font-black text-[#FF5722] font-mono">03</span>
                        <h3 className="text-sm font-bold text-slate-900">Lightning Dev</h3>
                        <p className="text-[11px] text-slate-600 font-light leading-relaxed">
                          We hand-code clean web components or custom blocks. This guarantees a supersonic speed layout and absolute security.
                        </p>
                      </div>
                    </ThreeDTiltCard>
                  </div>

                  {/* Step 4 */}
                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="bg-white border border-slate-150 p-6 rounded-2xl relative z-10 shadow-sm flex flex-col justify-between h-full cursor-pointer"
                      glowColor="rgba(255, 87, 34, 0.05)"
                      tiltMaxAngle={8}
                    >
                      <div className="space-y-4">
                        <span className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-800 font-mono border border-slate-200">04</span>
                        <h3 className="text-sm font-bold text-slate-900">Conversion Funnels</h3>
                        <p className="text-[11px] text-slate-600 font-light leading-relaxed">
                          We launch hyper-targeted Meta ad structures alongside persuasive psychological copy, routing buyers directly to your service.
                        </p>
                      </div>
                    </ThreeDTiltCard>
                  </div>

                  {/* Step 5 */}
                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="bg-[#0a0a0c] text-white p-6 rounded-2xl relative z-10 shadow-lg flex flex-col justify-between border border-[#FF5722]/20 h-full cursor-pointer"
                      glowColor="rgba(255, 87, 34, 0.16)"
                      tiltMaxAngle={8}
                    >
                      <div className="space-y-4">
                        <span className="w-10 h-10 rounded-full bg-[#FF5722] flex items-center justify-center text-xs font-black text-white font-mono">05</span>
                        <h3 className="text-sm font-bold text-white">Active Scaling</h3>
                        <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                          Through weekly blogging authority articles, Google map rankings boost, and continuous budget scaling, we secure your market leader status.
                        </p>
                      </div>
                    </ThreeDTiltCard>
                  </div>
                </StaggerReveal>
              </div>

              <div className="flex justify-center pt-8">
                <MagneticButton
                  href="/contact"
                  onClick={(e) => {
                    e?.preventDefault();
                    handleNavigate("contact");
                  }}
                  className="px-8 py-3.5 bg-[#FF5722] hover:bg-[#FF7043] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-[0_4px_15px_rgba(255,87,34,0.25)] flex items-center gap-2 cursor-pointer"
                >
                  <span>Build My Blueprint Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </MagneticButton>
              </div>
            </section>

            {/* 2.8 HOMEPAGE PRIMARY SHOWCASE: FREE INTERACTIVE SEO TOOLS SUITE (32 PRO TOOLS) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10" id="free-tools-promo">
              <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-white via-orange-50/20 to-white border-2 border-orange-200/80 p-6 sm:p-10 lg:p-12 shadow-sm space-y-10">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-[#FF5722]/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-[#FF5722] text-xs font-mono font-bold tracking-wide uppercase shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Free Production Suite (32 Tools)</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                    Interactive SEO &amp; AI Search Optimization Suite
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed max-w-2xl mx-auto">
                    Built by Metazivo's senior software and SEO engineers. Audit your technical crawlability, benchmark Google Core Web Vitals, identify toxic links, and generate valid structured data with zero subscription fees.
                  </p>
                </div>

                {/* Grid of 6 Featured Interactive SEO Tools with Crawlable Anchors */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <a 
                    href="/tools/seo-audit-checker"
                    onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("seo-audit-checker"); }}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#FF5722]/60 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-orange-100/80 text-[#FF5722] flex items-center justify-center font-bold text-lg">
                        🔍
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF5722]">Technical &amp; Audit</span>
                      <h3 className="text-base font-bold text-slate-950 group-hover:text-[#FF5722] transition-colors">
                        SEO Audit Checker
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">
                        Full site health scan: detects crawl errors, missing canonicals, viewport bugs, and heading hierarchies with actionable Google fix instructions.
                      </p>
                    </div>
                    <div className="text-xs font-bold text-[#FF5722] flex items-center gap-1.5 pt-2 border-t border-slate-100">
                      <span>Launch SEO Audit</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>

                  <a 
                    href="/tools/meta-title-description-generator"
                    onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("meta-title-description-generator"); }}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#FF5722]/60 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-orange-100/80 text-[#FF5722] flex items-center justify-center font-bold text-lg">
                        🏷️
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF5722]">Content &amp; On-Page</span>
                      <h3 className="text-base font-bold text-slate-950 group-hover:text-[#FF5722] transition-colors">
                        Meta Tag Generator &amp; Preview
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">
                        Simulate Google desktop &amp; mobile SERP snippets in real-time. Enforces pixel widths, character limits, and high-CTR phrasing.
                      </p>
                    </div>
                    <div className="text-xs font-bold text-[#FF5722] flex items-center gap-1.5 pt-2 border-t border-slate-100">
                      <span>Open SERP Generator</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>

                  <a 
                    href="/tools/incoming-links-checker"
                    onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("incoming-links-checker"); }}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#FF5722]/60 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-orange-100/80 text-[#FF5722] flex items-center justify-center font-bold text-lg">
                        🔗
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF5722]">Backlinks &amp; Off-Page</span>
                      <h3 className="text-base font-bold text-slate-950 group-hover:text-[#FF5722] transition-colors">
                        Toxic Links &amp; Backlink Checker
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">
                        Analyze incoming backlink profiles, detect spam anchor text patterns, audit referring domains, and safeguard against manual Google penalties.
                      </p>
                    </div>
                    <div className="text-xs font-bold text-[#FF5722] flex items-center gap-1.5 pt-2 border-t border-slate-100">
                      <span>Analyze Backlinks</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>

                  <a 
                    href="/tools/keyword-clustering"
                    onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("keyword-clustering"); }}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#FF5722]/60 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-orange-100/80 text-[#FF5722] flex items-center justify-center font-bold text-lg">
                        📊
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF5722]">Keywords &amp; Strategy</span>
                      <h3 className="text-base font-bold text-slate-950 group-hover:text-[#FF5722] transition-colors">
                        Keyword Clustering &amp; Topical Map
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">
                        Cluster thousands of keywords into semantic intent silos. Build structured content maps that answer search intent and prevent cannibalization.
                      </p>
                    </div>
                    <div className="text-xs font-bold text-[#FF5722] flex items-center gap-1.5 pt-2 border-t border-slate-100">
                      <span>Generate Topical Map</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>

                  <a 
                    href="/tools/website-speed-test"
                    onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("website-speed-test"); }}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#FF5722]/60 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-orange-100/80 text-[#FF5722] flex items-center justify-center font-bold text-lg">
                        ⚡
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF5722]">Speed &amp; Performance</span>
                      <h3 className="text-base font-bold text-slate-950 group-hover:text-[#FF5722] transition-colors">
                        Website Speed &amp; Core Web Vitals
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">
                        Live socket probe testing real TTFB latency, LCP, INP, CLS, render-blocking scripts, and asset compression with Google Lighthouse grading.
                      </p>
                    </div>
                    <div className="text-xs font-bold text-[#FF5722] flex items-center gap-1.5 pt-2 border-t border-slate-100">
                      <span>Test Website Speed</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>

                  <a 
                    href="/tools/broken-link-checker"
                    onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("broken-link-checker"); }}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#FF5722]/60 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-orange-100/80 text-[#FF5722] flex items-center justify-center font-bold text-lg">
                        ⚠️
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF5722]">Technical Crawl</span>
                      <h3 className="text-base font-bold text-slate-950 group-hover:text-[#FF5722] transition-colors">
                        Broken Link &amp; 404 Checker
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">
                        Scan your internal and outbound hyperlinks to catch dead 404 errors, broken image references, and leaky redirect chains instantly.
                      </p>
                    </div>
                    <div className="text-xs font-bold text-[#FF5722] flex items-center gap-1.5 pt-2 border-t border-slate-100">
                      <span>Find Broken Links</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                </div>

                {/* Primary Suite CTA Banner */}
                <div className="pt-2 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href="/seo-tools"
                    onClick={(e) => { e.preventDefault(); handleNavigate("seo-tools"); }}
                    className="w-full sm:w-auto px-8 py-4 bg-[#FF5722] hover:bg-[#FF7043] text-white rounded-full text-xs font-extrabold uppercase tracking-wider shadow-[0_4px_20px_rgba(255,87,34,0.35)] hover:shadow-[0_6px_25px_rgba(255,87,34,0.45)] flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
                  >
                    <span>Explore All 32 Free Production SEO Tools</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/tools/seo-audit-checker"
                    onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("seo-audit-checker"); }}
                    className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs"
                  >
                    <Search className="w-4 h-4 text-[#FF5722]" />
                    <span>Run Full Audit</span>
                  </a>
                </div>
              </div>
            </section>

            {/* 4. SUCCESS METRICS (Cinematic scroll-driven background Parallax) */}
            <section className="relative w-full py-32 overflow-hidden border-y border-white/10 z-10" id="success-metrics">
              {/* Parallax background wrapper */}
              <div className="absolute inset-0 z-0">
                <motion.div 
                  className="absolute inset-0 w-full h-[150%] -top-[25%] bg-cover bg-center opacity-15"
                  style={{ 
                    backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80')",
                    y: yMetrics 
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c] via-transparent to-[#0a0a0c]" />
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-12">
                <motion.div 
                  className="space-y-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-[#FF5722]/10 px-3 py-1 rounded-full">Proven Trajectory</span>
                  <h2 className="text-4xl font-extrabold text-white tracking-tight">Our Performance in Numbers</h2>
                  <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto font-light">We validate our custom agency code through absolute metrics.</p>
                </motion.div>

                <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="p-8 bg-black/60 backdrop-blur-md rounded-[32px] border border-white/10 space-y-2 group hover:border-[#FF5722]/30 transition-colors h-full flex flex-col justify-between cursor-pointer"
                      glowColor="rgba(255, 87, 34, 0.18)"
                      tiltMaxAngle={6}
                    >
                      <div>
                        <span className="block text-5xl font-black text-white font-mono tracking-tight">92%</span>
                        <span className="text-sm font-semibold text-[#FF5722] block mt-2">Client Retention & Satisfaction</span>
                      </div>
                      <p className="text-xs text-slate-400 font-light leading-relaxed mt-4">Our partners retain Metazivo on active recurring maintenance contracts indefinitely.</p>
                    </ThreeDTiltCard>
                  </div>

                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="p-8 bg-black/60 backdrop-blur-md rounded-[32px] border border-white/10 space-y-2 group hover:border-[#FF5722]/30 transition-colors h-full flex flex-col justify-between cursor-pointer"
                      glowColor="rgba(255, 87, 34, 0.18)"
                      tiltMaxAngle={6}
                    >
                      <div>
                        <span className="block text-5xl font-black text-white font-mono tracking-tight">4.8/5</span>
                        <span className="text-sm font-semibold text-[#FF5722] block mt-2">Public Star Ratings</span>
                      </div>
                      <p className="text-xs text-slate-400 font-light leading-relaxed mt-4">Top tier verification and verified case reviews on Clutch and Google Partner feeds.</p>
                    </ThreeDTiltCard>
                  </div>

                  <div className="h-full">
                    <ThreeDTiltCard 
                      className="p-8 bg-black/60 backdrop-blur-md rounded-[32px] border border-white/10 space-y-2 group hover:border-[#FF5722]/30 transition-colors h-full flex flex-col justify-between cursor-pointer"
                      glowColor="rgba(255, 87, 34, 0.18)"
                      tiltMaxAngle={6}
                    >
                      <div>
                        <span className="block text-5xl font-black text-white font-mono tracking-tight">+350%</span>
                        <span className="text-sm font-semibold text-[#FF5722] block mt-2">Organic Keyword Surge</span>
                      </div>
                      <p className="text-xs text-slate-400 font-light leading-relaxed mt-4">Our technical semantic SEO frameworks trigger immediate indexation and climb rankings.</p>
                    </ThreeDTiltCard>
                  </div>
                </StaggerReveal>
              </div>
            </section>

            {/* 5. DYNAMIC FAQ SECTION */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16 relative z-10" id="faq-engine">
              <div className="text-center space-y-4">
                <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">Knowledge Hub</span>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Frequently Asked Inquiries</h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto font-light">
                  Get details on our SEO processes, custom website build features, and Facebook & Instagram ad blueprints.
                </p>
              </div>

              {/* Interactive Accordion Layout */}
              <div className="space-y-4">
                {faqList.map((faq, index) => {
                  const isOpen = activeFaq === index;
                  return (
                    <motion.div 
                      key={index}
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden bg-slate-50 ${
                        isOpen ? "border-[#FF5722] shadow-[0_10px_30px_rgba(255,87,34,0.06)]" : "border-slate-200/60"
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : index)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer focus:outline-none"
                      >
                        <span className="text-sm sm:text-base font-bold text-slate-800 hover:text-[#FF5722] transition-colors">
                          {faq.question}
                        </span>
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                          isOpen ? "border-[#FF5722] text-[#FF5722] rotate-45" : "border-slate-200/80 text-slate-500"
                        }`}>
                          <Plus className="w-3.5 h-3.5 transition-transform" />
                        </div>
                      </button>

                      {/* Smooth slide accordion panel */}
                      <div 
                        className={`transition-all duration-300 ease-in-out overflow-hidden ${
                          isOpen ? "max-h-[300px] border-t border-slate-100" : "max-h-0"
                        }`}
                      >
                        <div className="p-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* 6. CONVERSION PORTAL / CONTACT */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-t border-slate-200/60 relative z-10" id="leads-portal">
              <div className="space-y-6">
                <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">Free Growth Call</span>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Let's Design Your Growth Blueprint</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                  Have questions about SEO strategies, customized WordPress builds, or Facebook & Instagram ad blueprints? Fill out our form and our team will design your conversion optimization blueprint.
                </p>
                
                <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3 font-mono text-xs shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Contact Email:</span>
                    <a href={`mailto:${displayEmail}`} className="text-[#FF5722] hover:underline font-bold">{displayEmail}</a>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Hotline Number:</span>
                    <a href={`tel:${displayPhone.replace(/[^+\d]/g, "")}`} className="text-[#FF5722] hover:underline font-bold">{displayPhone}</a>
                  </div>
                  <div className="flex justify-between items-start pt-1 border-t border-slate-200/60">
                    <span className="text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF5722] shrink-0" />
                      Studio:
                    </span>
                    <div className="text-right">
                      <span className="text-slate-800 font-sans font-semibold block">{contactInfo?.address || "Chungi Gujjar Pura, Lahore, Punjab 54000, Pakistan"}</span>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Chungi+Gujjar+Pura+Lahore+Pakistan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-[#FF5722] hover:underline inline-flex items-center gap-1 font-bold mt-0.5"
                      >
                        <ExternalLink className="w-3 h-3" /> View on Google Maps
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-1 rounded-3xl bg-gradient-to-tr from-orange-100/50 to-orange-50/20 border border-orange-200/50 shadow-xl shadow-orange-500/5">
                <ContactForm />
              </div>
            </section>

          </motion.div>
        )}

        {/* VIEW 2: ABOUT PAGE */}
        {currentTab === "about" && (
          <div id="view-about" className="max-w-4xl mx-auto px-4 py-16 space-y-12 animate-fade-in text-slate-800">
            <button onClick={() => handleNavigate("home")} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
            </button>
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest">About Metazivo</span>
              <h1 className="text-4xl font-extrabold text-slate-950">Full-Service Digital Growth Engineering</h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                Founded with a vision to eliminate slow page speeds and template bloat from modern e-commerce and business marketing, Metazivo serves clients globally. We are a specialized agency of designers, developers, search engine optimizers, and copywriters specializing in high conversion.
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-[32px] grid grid-cols-1 md:grid-cols-3 gap-6 text-center shadow-sm">
              <div>
                <span className="block text-3xl font-black text-slate-900">100%</span>
                <span className="text-xs text-slate-500 block mt-1">LTS Code Standards</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-slate-900">14+</span>
                <span className="text-xs text-slate-500 block mt-1">Active Global Accounts</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-slate-900">0.3s</span>
                <span className="text-xs text-slate-500 block mt-1">Average Load Speed</span>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Our Specialist Departments</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* 1. WordPress Department */}
                <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4 shadow-sm flex flex-col justify-between hover:border-[#FF5722]/30 transition-all">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722]">
                      <Code className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">WordPress Department</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Expert WordPress and WooCommerce Developers.
                    </p>
                  </div>
                </div>

                {/* 2. SEO Department */}
                <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4 shadow-sm flex flex-col justify-between hover:border-[#FF5722]/30 transition-all">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722]">
                      <Search className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">SEO Department</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      SEO Audits, Technical SEO, Keywords.
                    </p>
                  </div>
                </div>

                {/* 3. Paid Ads Department */}
                <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4 shadow-sm flex flex-col justify-between hover:border-[#FF5722]/30 transition-all">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722]">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">Paid Ads Department</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Google Ads, Meta Ads.
                    </p>
                  </div>
                </div>

                {/* 4. Creative Department */}
                <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4 shadow-sm flex flex-col justify-between hover:border-[#FF5722]/30 transition-all">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722]">
                      <Palette className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">Creative Department</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Video Editors, Graphic Designers.
                    </p>
                  </div>
                </div>

                {/* 5. Support Department */}
                <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4 shadow-sm flex flex-col justify-between hover:border-[#FF5722]/30 transition-all md:col-span-2 lg:col-span-1">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/20 flex items-center justify-center text-[#FF5722]">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">Support Department</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Active Support, Edits, Website Maintenance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: SERVICES LIST PAGE */}
        {currentTab === "services" && (
          <div id="view-services" className="max-w-5xl mx-auto px-4 py-16 space-y-12 animate-fade-in text-slate-800">
            <div className="text-center space-y-4">
              <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">Full Agency Capabilities</span>
              <h1 className="text-4xl font-extrabold text-slate-950">Enterprise Business Solutions</h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">We construct pristine, search-optimized web architectures, high conversion funnels, and corporate design standards.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {servicesData.map((srv) => (
                <div key={srv.id} className="p-6 bg-white border border-slate-200/70 hover:border-[#FF5722]/30 rounded-[32px] transition-all shadow-sm hover:shadow-md" id={`services-list-${srv.slug}`}>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{srv.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{srv.description}</p>
                  <button
                    onClick={() => handleOpenService(srv.slug)}
                    className="text-xs font-semibold text-[#FF5722] hover:text-[#FF7043] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Process & Benefits</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: DETAILED INDIVIDUAL SERVICE PAGE */}
        {currentTab === "service-detail" && (
          activeService ? (
            activeService.slug === "seo" ? (
              <SeoServicePage handleNavigate={handleNavigate} getWhatsAppLink={getWhatsAppLink} />
            ) : (
            <div id="view-service-detail" className="max-w-4xl mx-auto px-4 py-16 space-y-10 animate-fade-in text-slate-800">
              <button onClick={() => handleNavigate("services")} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
              </button>

            <div className="space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest block font-semibold">✦ High-Yield Agency Solution</span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">{activeService.title}</h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light">{activeService.longDescription}</p>
              </div>

              {/* Instant Conversion Row */}
              <div className="flex flex-wrap gap-4 items-center pt-2">
                <a 
                  href={getWhatsAppLink(activeService.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl text-xs flex items-center gap-2 shadow-[0_4px_12px_rgba(16,185,129,0.25)] hover:shadow-[0_4px_15px_rgba(16,185,129,0.35)] transition-all cursor-pointer border border-emerald-500/20 active:scale-95"
                >
                  <Phone className="w-4 h-4 text-emerald-100" />
                  <span>Direct WhatsApp Chat (+92 328 8518557)</span>
                </a>
                <button 
                  onClick={() => handleNavigate("contact")}
                  className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-2xl text-xs border border-slate-200 transition-all cursor-pointer"
                >
                  Request Customized Blueprint
                </button>
              </div>
            </div>

            {/* Service Detailed Featured Banner */}
            <div className="relative w-full aspect-[16/7] rounded-[32px] overflow-hidden border border-slate-200/80 shadow-lg bg-slate-100">
              <img 
                src={getServiceImage(activeService.slug)} 
                alt={activeService.title} 
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover opacity-95 hover:scale-[1.01] transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-200/80 text-xs font-mono text-[#FF5722] font-semibold flex items-center gap-2 shadow-md">
                <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-pulse" />
                <span>ACTIVE PRODUCTION NODE</span>
              </div>
            </div>

            {/* Benefits box */}
            <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-[32px] space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Primary Optimization Benefits</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                {activeService.benefits.map((b, idx) => (
                  <li key={idx} className="flex gap-2 items-center">
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deep-Dive Operational Framework */}
            {activeService.fullFulfillmentCopy && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Expert Strategy & Framework (Human Crafted)</h3>
                <div className="p-8 bg-slate-50 border border-slate-200/80 rounded-[32px] space-y-4 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-[#FF5722]" />
                  <p className="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-line">
                    {activeService.fullFulfillmentCopy}
                  </p>
                </div>
              </div>
            )}

            {/* Real-World E-E-A-T Case Study */}
            {activeService.caseStudy && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Proven Case Performance (E-E-A-T Verified)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-[32px] shadow-md border border-slate-800 relative overflow-hidden">
                  <div className="md:col-span-2 space-y-4 relative z-10">
                    <span className="text-[10px] font-mono text-orange-400 font-bold uppercase tracking-widest block">✦ Direct Business Outcome</span>
                    <h4 className="text-lg font-bold text-slate-100">{activeService.caseStudy.title}</h4>
                    
                    <div className="space-y-2 text-xs text-slate-300">
                      <p><strong className="text-slate-200">The Challenge:</strong> {activeService.caseStudy.challenge}</p>
                      <p><strong className="text-slate-200">Our Solution:</strong> {activeService.caseStudy.solution}</p>
                      <p><strong className="text-slate-200">The Result:</strong> {activeService.caseStudy.result}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col justify-center items-center p-6 bg-slate-800/40 rounded-2xl border border-slate-700/50 text-center relative z-10">
                    <span className="text-xs text-slate-400 font-mono">Performance Metric</span>
                    <span className="text-3xl font-extrabold text-[#FF5722] mt-1">{activeService.caseStudy.metric}</span>
                    <span className="text-[10px] text-slate-400 mt-2">Verified Growth Output</span>
                  </div>
                </div>
              </div>
            )}

            {/* Specific Process Timeline */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider">Implementation Lifecycle</h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {activeService.process.map((step, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1.5 shadow-sm">
                    <span className="text-[#FF5722] text-xs font-mono font-bold">Phase 0{idx + 1}</span>
                    <h4 className="text-xs font-semibold text-slate-800">{step}</h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Frequently Asked Questions (AEO/GEO Optimization) */}
            {activeService.faqs && activeService.faqs.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Expert Q&A (AEO/GEO Optimized)</h3>
                <div className="space-y-3">
                  {activeService.faqs.map((faq, idx) => (
                    <div key={idx} className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl shadow-sm space-y-2">
                      <h4 className="text-xs font-bold text-slate-900 flex items-start gap-2">
                        <span className="px-1.5 py-0.5 bg-[#FF5722]/10 text-[#FF5722] rounded text-[10px] font-mono">Q</span>
                        <span>{faq.q}</span>
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed pl-6">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick custom callback action */}
            <div className="bg-gradient-to-tr from-slate-50 to-orange-50/20 p-8 border border-slate-200/80 rounded-[32px] flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
              <div className="text-center md:text-left space-y-2">
                <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase tracking-widest block">✦ 100% Client-Centric Success</span>
                <h4 className="text-lg font-bold text-slate-900">Let's scale your business to the absolute next level!</h4>
                <p className="text-xs text-slate-600 max-w-md leading-relaxed">
                  Is service se apka business direct grow hoga. Custom web development, ranking factors, aur high-converting campaigns ke zariye apka revenue increase hamari zimmedari hai.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <a 
                  href={getWhatsAppLink(activeService.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-xs font-bold transition-all shadow-[0_4px_10px_rgba(16,185,129,0.25)] flex items-center justify-center gap-2 border border-emerald-500/20 cursor-pointer active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Consult on WhatsApp</span>
                </a>
                <button 
                  onClick={() => handleNavigate("contact")} 
                  className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-xs font-semibold transition-all cursor-pointer"
                >
                  Request Blueprint
                </button>
              </div>
            </div>
          </div>
          )
        ) : (
          <div id="view-service-not-found" className="max-w-4xl mx-auto px-4 py-16 space-y-10 animate-fade-in text-slate-800 text-center">
            <div className="space-y-4 max-w-xl mx-auto">
              <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-200/80 px-3.5 py-1.5 rounded-full inline-block">
                Service Catalog
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950">High-Performance Agency Services</h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                Looking for our specialized digital solutions? Browse all 11 active agency engineering services below or consult directly with our technical team.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button 
                  onClick={() => handleNavigate("services")} 
                  className="px-6 py-3 bg-[#FF5722] hover:bg-[#F4511E] text-white font-bold rounded-2xl text-xs transition-all shadow-md cursor-pointer"
                >
                  View All Services
                </button>
                <button 
                  onClick={() => handleNavigate("contact")} 
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-2xl text-xs border border-slate-200 transition-all cursor-pointer"
                >
                  Contact Strategy Team
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left pt-6">
              {servicesData.map((service) => (
                <div
                  key={service.id}
                  onClick={() => handleOpenService(service.slug)}
                  className="p-5 bg-white border border-slate-200/80 rounded-2xl space-y-3 shadow-sm hover:border-[#FF5722]/40 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold text-[#FF5722] bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">{service.startingPrice}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF5722] group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#FF5722] transition-colors">{service.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2 font-light leading-relaxed">{service.description}</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#FF5722] inline-flex items-center gap-1 pt-1">
                    Explore Solution &rarr;
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* VIEW 5: PORTFOLIO LIST PAGE */}
        {currentTab === "portfolio" && (
          <div id="view-portfolio" className="max-w-5xl mx-auto px-4 py-16 space-y-12 animate-fade-in text-slate-800">
            <div className="text-center space-y-4">
              <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">Case Catalog</span>
              <h1 className="text-4xl font-extrabold text-slate-950">Recent Success Stories</h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto font-light">We systematically design digital performance. Review the actual metrics of completed agency assets.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolioItems.map((item) => (
                <div key={item.id} className="bg-white border border-slate-200/80 rounded-[32px] overflow-hidden shadow-sm flex flex-col justify-between">
                  <div className="aspect-video w-full overflow-hidden border-b border-slate-100">
                    <img src={item.image} alt={item.title} referrerPolicy="no-referrer" loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="px-2.5 py-0.5 bg-orange-50 text-[#FF5722] border border-orange-100 rounded-full font-mono font-bold">{item.metrics}</span>
                      <span className="text-slate-500">{(item as any).category}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-light">{item.description}</p>
                    
                    {(item as any).playStoreUrl && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        <a
                          href={(item as any).playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-950 hover:bg-[#FF5722] text-white rounded-xl text-[11px] font-bold transition-all shadow-sm cursor-pointer active:scale-95"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>View Live App</span>
                          <ExternalLink className="w-3 h-3 text-white/75" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 6: BLOG POST INDEX LIST */}
        {currentTab === "blog" && (
          <div id="view-blog" className="max-w-5xl mx-auto px-4 py-16 space-y-12 animate-fade-in text-slate-800">
            <div className="text-center space-y-4">
              <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">Grow Knowledge</span>
              <h1 className="text-4xl font-extrabold text-slate-950">SEO, Ads, and Speed Playbooks</h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto font-light">Read specialized tutorials compiled by Mehar Ali Hassan to audit and accelerate organic conversion channels.</p>
            </div>

            {/* High-Visibility Primary Callout: Launch Interactive Tools Directly */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-orange-50 via-amber-50/50 to-orange-50/20 border-2 border-orange-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#FF5722] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                  <span>✦ Direct Tool Alternative</span>
                </div>
                <h2 className="text-lg font-black text-slate-950">
                  Prefer Instant Diagnosis Over Reading?
                </h2>
                <p className="text-xs text-slate-600 max-w-xl leading-relaxed">
                  Skip the long reading—test your site directly with Metazivo's 32 free interactive SEO tools. Instant live results with zero login required.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="/seo-tools"
                  onClick={(e) => { e.preventDefault(); handleNavigate("seo-tools"); }}
                  className="px-5 py-2.5 bg-[#FF5722] hover:bg-[#FF7043] text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md hover:scale-[1.02] active:scale-95 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Launch 32 SEO Tools Suite</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/tools/seo-audit-checker"
                  onClick={(e) => { e.preventDefault(); handleNavigateSeoTool("seo-audit-checker"); }}
                  className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  Run SEO Audit
                </a>
              </div>
            </div>

            {/* List active published posts */}
            {blogs.length === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8" aria-label="Loading articles">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="bg-white border border-slate-200/80 rounded-[32px] overflow-hidden p-6 space-y-4 animate-pulse shadow-sm">
                    <div className="aspect-video w-full bg-slate-100 rounded-2xl"></div>
                    <div className="h-4 bg-slate-100 rounded w-1/3"></div>
                    <div className="h-6 bg-slate-100 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-100 rounded w-full"></div>
                    <div className="h-4 bg-slate-100 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : (() => {
              const publishedPosts = blogs.filter(b => !b.status || b.status.toLowerCase() === "published");
              if (publishedPosts.length === 0) {
                return (
                  <div className="text-center py-16 px-4 bg-white border border-slate-200/80 rounded-[32px] shadow-sm max-w-xl mx-auto space-y-4">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto" />
                    <h3 className="text-lg font-bold text-slate-900">New Technical Guides Arriving Soon</h3>
                    <p className="text-xs text-slate-500">Our engineering and SEO playbooks are currently being updated. Check back shortly or explore our core services.</p>
                    <button onClick={() => loadPublicData()} className="px-5 py-2.5 bg-[#FF5722] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#FF7043] transition-colors cursor-pointer">
                      Refresh Articles
                    </button>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {publishedPosts.map((post, postIdx) => (
                    <div key={post.id || post.slug} className="group bg-white border border-slate-200/80 rounded-[32px] overflow-hidden hover:border-[#FF5722]/30 transition-all flex flex-col justify-between shadow-sm hover:shadow-md" id={`blog-card-${post.slug}`}>
                      <div>
                        <div className="aspect-video w-full overflow-hidden relative border-b border-slate-100 bg-slate-100">
                          {post.featuredImage ? (
                            <img
                              src={post.featuredImage}
                              alt={post.title}
                              referrerPolicy="no-referrer"
                              loading={postIdx < 4 ? "eager" : "lazy"}
                              decoding="async"
                              fetchPriority={postIdx < 4 ? "high" : "auto"}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              onError={(e) => {
                                const img = e.currentTarget;
                                if (!img.dataset.hasFailed) {
                                  img.dataset.hasFailed = "true";
                                  img.src = "/uploads/post-on-page-seo-aeo-geo-featured.webp";
                                }
                              }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-50 to-slate-100 text-[#FF5722]">
                              <FileText className="w-8 h-8 opacity-40" />
                            </div>
                          )}
                          {post.sticky && (
                            <span className="absolute top-3 left-3 bg-[#FF5722] text-white text-[9px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full shadow">
                              Sticky Post
                            </span>
                          )}
                        </div>
                        <div className="p-6 space-y-3">
                          <div className="flex gap-4 items-center text-[11px] text-slate-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{new Date(post.publishDate || Date.now()).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                            </span>
                            <span>•</span>
                            <span>{calculatePostReadingTime(post)} min read</span>
                          </div>
                          <a
                            href={`/blog/${post.slug}`}
                            onClick={(e) => {
                              if (!e.ctrlKey && !e.metaKey) {
                                e.preventDefault();
                                handleOpenBlog(post.slug);
                              }
                            }}
                            className="block text-base font-bold text-slate-900 group-hover:text-[#FF5722] transition-colors leading-snug"
                          >
                            {post.title}
                          </a>
                          <p className="text-xs text-slate-600 leading-relaxed font-light line-clamp-3">{post.excerpt}</p>
                        </div>
                      </div>
                      <div className="p-6 pt-0 flex justify-between items-center border-t border-slate-100 mt-4">
                        <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">{post.categories?.[0] || "SEO"}</span>
                        <a
                          href={`/blog/${post.slug}`}
                          onClick={(e) => {
                            if (!e.ctrlKey && !e.metaKey) {
                              e.preventDefault();
                              handleOpenBlog(post.slug);
                            }
                          }}
                          className="text-xs font-bold text-[#FF5722] group-hover:text-[#FF7043] transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Read Blueprint</span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}

        {/* VIEW 7: SINGLE BLOG DETAIL TYPOGRAPHY VIEW */}
        {currentTab === "blog-detail" && activeBlog && (
          <article id="view-blog-detail" className="max-w-3xl mx-auto px-4 py-16 space-y-8 animate-fade-in text-slate-800">
            <button onClick={() => handleNavigate("blog")} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog List
            </button>

            <header className="space-y-4">
              <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
                <span>{activeBlog.categories?.join(" / ")}</span>
                <span>•</span>
                <span>{calculatePostReadingTime(activeBlog)} Min Read</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 leading-tight tracking-tight">
                {activeBlog.title}
              </h1>

              {/* Author Row */}
              <div className="flex items-center gap-3 py-3 border-y border-slate-200">
                <img src={activeBlog.author?.avatar} alt={activeBlog.author?.name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                <div>
                  <span className="block text-xs font-bold text-slate-900">{activeBlog.author?.name}</span>
                  <span className="text-[10px] text-slate-500 font-mono font-light">Published on {new Date(activeBlog.publishDate).toLocaleDateString()}</span>
                </div>
              </div>
            </header>

            {activeBlog.featuredImage && (
              <div className="w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={activeBlog.featuredImage}
                  alt={activeBlog.title}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.hasFailed) {
                      img.dataset.hasFailed = "true";
                      img.src = "/uploads/post-on-page-seo-aeo-geo-featured.webp";
                    }
                  }}
                />
              </div>
            )}

            {/* Top High-Visibility Interactive Tool Callout */}
            {(() => {
              const relTool = findRelevantToolForBlog(activeBlog);
              return (
                <aside className="p-5 sm:p-6 bg-gradient-to-br from-orange-50 via-amber-50/40 to-white border-2 border-orange-300 rounded-2xl shadow-sm space-y-3.5 my-6" id="blog-top-tool-callout">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FF5722] text-white text-[10px] font-mono font-extrabold uppercase tracking-wider">
                        ✦ Primary SEO Tool Callout
                      </span>
                      <span className="text-xs font-bold text-orange-950 font-sans">
                        Instant Live Tool Solution
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100/90 border border-emerald-200 px-2 py-0.5 rounded-full">
                      100% Free • No Login Required
                    </span>
                  </div>

                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                      Solve This Issue Instantly: Use Our Free {relTool.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {relTool.shortDesc} Run a live diagnostic scan on your website now with immediate actionable Google recommendations.
                    </p>
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={`/tools/${relTool.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigateSeoTool(relTool.slug);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#FF5722] to-orange-600 hover:from-[#FF7043] hover:to-orange-500 text-white text-xs font-black rounded-xl shadow-[0_4px_14px_rgba(255,87,34,0.3)] transition-all cursor-pointer hover:scale-[1.02] active:scale-95"
                    >
                      <span>Launch Free {relTool.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="/seo-tools"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate("seo-tools");
                      }}
                      className="text-xs font-semibold text-slate-600 hover:text-[#FF5722] hover:underline"
                    >
                      Or view all 32 SEO tools &rarr;
                    </a>
                  </div>
                </aside>
              );
            })()}

            {/* Blog Post Content Body with Auto-wrapped Responsive Tables */}
            <div
              className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{
                __html: (activeBlog.content || "").replace(/(<table[\s\S]*?<\/table>)/gi, (tblMatch) => {
                  const cleanedTable = tblMatch
                    .replace(/border-slate-[789]00/gi, "border-slate-200")
                    .replace(/bg-slate-[89]00|bg-\[#0B0F19\]|bg-\[#030712\]|bg-black/gi, "bg-white")
                    .replace(/background:\s*(#0[bB]0[fF]19|#030712|#111827|black|#000|#000000)/gi, "background: #ffffff");
                  return `<div class="responsive-table-wrapper" style="overflow-x: auto; -webkit-overflow-scrolling: touch; width: 100%; margin: 1.75rem 0; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 0.75rem; box-shadow: 0 4px 20px -4px rgba(15, 23, 42, 0.05);">${cleanedTable}</div>`;
                })
              }}
              onClick={handleArticleLinkClick}
            />

            {/* Bottom High-Visibility Interactive Tool Recommendation Box */}
            {(() => {
              const relTool = findRelevantToolForBlog(activeBlog);
              return (
                <section className="p-6 sm:p-8 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl space-y-4 my-10 shadow-xl border border-orange-500/30 relative overflow-hidden" id="blog-bottom-tool-callout">
                  <div className="absolute right-0 top-0 w-64 h-64 bg-[#FF5722]/15 rounded-full blur-3xl pointer-events-none" />
                  <div className="relative z-10 space-y-3">
                    <span className="text-xs font-mono font-extrabold text-[#FF5722] uppercase tracking-wider block">
                      ✦ Recommended Actionable Software
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      Fix Your Website Issues with Metazivo's Free {relTool.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl font-light">
                      Don't let technical errors, toxic backlinks, or slow response times hurt your search rankings. Benchmark your site in real-time with our free diagnostic engine with zero login or setup required.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={`/tools/${relTool.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigateSeoTool(relTool.slug);
                        }}
                        className="px-6 py-3 bg-[#FF5722] hover:bg-[#FF7043] text-white text-xs font-black rounded-xl shadow-[0_4px_16px_rgba(255,87,34,0.4)] transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.02] active:scale-95"
                      >
                        <span>Launch Free {relTool.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="/seo-tools"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate("seo-tools");
                        }}
                        className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/10 text-xs font-bold rounded-xl transition-all cursor-pointer"
                      >
                        Explore All 32 Free SEO Tools &rarr;
                      </a>
                    </div>
                  </div>
                </section>
              );
            })()}

            {/* Injected schemas JSON-LD verification block */}
            {activeBlog.schemas?.map((sch) => (
              <script
                key={sch.id}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: sch.jsonData }}
              />
            ))}
          </article>
        )}

        {/* Blog Detail Loading Skeleton (Only when actively fetching and post not yet ready) */}
        {currentTab === "blog-detail" && !activeBlog && !blogFetchFailed && (
          <div className="max-w-3xl mx-auto px-4 py-16 space-y-8 animate-pulse">
            <div className="h-4 w-32 bg-slate-200 rounded"></div>
            <div className="h-10 w-3/4 bg-slate-200 rounded-lg"></div>
            <div className="flex items-center gap-3 py-3 border-y border-slate-100">
              <div className="w-10 h-10 rounded-full bg-slate-200"></div>
              <div className="space-y-2">
                <div className="h-3 w-28 bg-slate-200 rounded"></div>
                <div className="h-2 w-20 bg-slate-200 rounded"></div>
              </div>
            </div>
            <div className="w-full aspect-video rounded-2xl bg-slate-200"></div>
            <div className="space-y-4 pt-4">
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-5/6 bg-slate-200 rounded"></div>
              <div className="h-4 w-4/6 bg-slate-200 rounded"></div>
            </div>
          </div>
        )}

        {/* Blog Detail Not Found State (When fetch finished or verified missing) */}
        {currentTab === "blog-detail" && !activeBlog && (blogFetchFailed || (!isFetchingBlog && blogs.length > 0)) && (
          <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#FF5722]">
              <FileText className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Article Under Preparation</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              This publication is currently being updated or has moved to a new canonical address. Explore our comprehensive library of technical guides below.
            </p>
            <button
              onClick={() => handleNavigate("blog")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF5722] hover:bg-[#FF7043] text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Browse All Articles</span>
            </button>
          </div>
        )}

        {/* VIEW 8: PRICING DETAILED PAGE */}
        {currentTab === "pricing" && (
          <div id="view-pricing" className="max-w-5xl mx-auto px-4 py-16 space-y-12 animate-fade-in text-slate-800">
            <div className="text-center space-y-4">
              <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full">Corporate Rates</span>
              <h1 className="text-4xl font-extrabold text-slate-950">Scale With Custom Retainers</h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto font-light">Deploy specialized design, speed hardeners, and advertising budgets tailored directly for your scope.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {pricingPlans.map((plan) => (
                <div key={plan.id} className="bg-white border border-slate-200/80 p-6 rounded-[32px] flex flex-col justify-between shadow-sm transition-all hover:translate-y-[-4px] hover:border-[#FF5722]/20">
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-slate-900">{plan.name}</h3>
                    <span className="text-3xl font-extrabold text-[#FF5722] block">{plan.price}</span>
                    <p className="text-xs text-slate-500 leading-relaxed font-light min-h-[48px]">{plan.description}</p>
                    <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-600">
                      {plan.features.map((f, idx) => (
                        <li key={idx} className="flex gap-2 items-center">
                          <Check className="w-3.5 h-3.5 text-[#FF5722]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button onClick={() => handleNavigate("contact")} className="w-full mt-6 py-2.5 bg-[#FF5722] hover:bg-[#FF7043] text-white rounded-full text-xs font-semibold transition-all cursor-pointer shadow-[0_4px_10px_rgba(255,87,34,0.15)]">
                    {plan.cta || "Request custom quote"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 9: CONTACT PAGE & CALLBACKS */}
        {currentTab === "contact" && (
          <div id="view-contact" className="max-w-6xl mx-auto px-4 py-16 space-y-12 animate-fade-in text-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Contact details & intro (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722] animate-ping" />
                  Connect with Us
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                  Let's Discuss Your Project
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light font-sans">
                  We design responsive speed-hardened web platforms, optimize WordPress theme pipelines, and drive high-intent conversion metrics. WhatsApp us, call our team directly, or visit our studio in Lahore.
                </p>

                {/* Contact Quick Info Cards */}
                <div className="space-y-3 font-mono text-xs text-slate-700 bg-slate-50 border border-slate-200/80 p-5 rounded-2xl shadow-sm">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200/60 flex items-center justify-center shrink-0 text-[#FF5722]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase font-sans font-semibold">Phone / WhatsApp</span>
                      <a href={`tel:${(contactInfo?.phone || "+92 328 8518557").replace(/[^+\d]/g, "")}`} className="hover:text-[#FF5722] transition-colors font-bold text-slate-900">
                        {contactInfo?.phone || "+92 328 8518557"}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200/60 flex items-center justify-center shrink-0 text-[#FF5722]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase font-sans font-semibold">Official Email</span>
                      <a href={`mailto:${displayEmail}`} className="hover:text-[#FF5722] transition-colors font-bold text-slate-900">
                        {displayEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200/60 flex items-center justify-center shrink-0 text-[#FF5722] mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase font-sans font-semibold">Studio &amp; Office Location</span>
                      <address className="not-italic font-sans text-xs text-slate-800 font-semibold leading-relaxed">
                        {contactInfo?.address || "Chungi Gujjar Pura, Lahore, Punjab 54000, Pakistan"}
                      </address>
                    </div>
                  </div>
                </div>

                {/* WhatsApp & Location Quick Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="https://wa.me/923288518557?text=Hi%20Metazivo,%20I%20would%20like%20to%20discuss%20an%20SEO%20or%20web%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[150px] px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all active:scale-95 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Chat</span>
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Chungi+Gujjar+Pura+Lahore+Pakistan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[150px] px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Navigation className="w-4 h-4 text-[#FF5722]" />
                    <span>View on Maps</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Contact Form (7 cols) */}
              <div className="lg:col-span-7">
                <div className="p-1 rounded-3xl bg-gradient-to-tr from-orange-100/50 via-slate-100/30 to-orange-50/20 border border-orange-200/50 shadow-xl shadow-orange-500/5">
                  <ContactForm />
                </div>
              </div>
            </div>

            {/* FULL LOCATION BAR & INTERACTIVE GOOGLE MAPS SECTION */}
            <div className="p-6 sm:p-8 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5722]/10 blur-[100px] rounded-full pointer-events-none" />

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative z-10 border-b border-slate-800 pb-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-xl bg-[#FF5722]/20 text-[#FF5722] border border-[#FF5722]/30">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF5722] font-bold block">
                        Verified Physical Studio &amp; Office
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        Chungi Gujjar Pura, Lahore
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 font-sans pl-11">
                    Punjab 54000, Pakistan • In-person client strategy meetings and technical workshops available by appointment.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pl-11 md:pl-0">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Chungi+Gujjar+Pura+Lahore+Pakistan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#FF5722] hover:bg-orange-600 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-orange-500/25 transition-all active:scale-95 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Chungi+Gujjar+Pura+Lahore+Pakistan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-2 border border-slate-700 transition-colors cursor-pointer"
                  >
                    <Navigation className="w-3.5 h-3.5 text-blue-400" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Map + Hours Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
                {/* Embedded Interactive Google Map (8 cols) */}
                <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner relative min-h-[300px]">
                  <iframe
                    title="Metazivo Office Location - Chungi Gujjar Pura Lahore"
                    src="https://maps.google.com/maps?q=Chungi+Gujjar+Pura+Lahore+Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full min-h-[300px] sm:min-h-[340px] border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                  <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/60 text-[11px] text-slate-300 font-mono shadow-md flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Live GPS Pin: Chungi Gujjar Pura, Lahore</span>
                  </div>
                </div>

                {/* Location Details & Timing Box (4 cols) */}
                <div className="lg:col-span-4 bg-slate-950/80 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#FF5722]" /> Operating Hours
                    </h4>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between py-1 border-b border-slate-800/80 text-slate-300">
                        <span>Monday – Friday:</span>
                        <span className="font-mono font-bold text-white">9:00 AM – 8:00 PM</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/80 text-slate-300">
                        <span>Saturday:</span>
                        <span className="font-mono font-bold text-white">10:00 AM – 6:00 PM</span>
                      </div>
                      <div className="flex justify-between py-1 text-slate-400">
                        <span>Sunday:</span>
                        <span className="text-amber-400 font-mono text-[11px]">Emergency Calls Only</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                    <div className="font-bold text-white flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#FF5722]" /> Local Accessibility
                    </div>
                    <p className="leading-relaxed">
                      Near Gujjar Pura, easily accessible via Lahore Ring Road and Grand Trunk (GT) Road corridor.
                    </p>
                  </div>

                  <a
                    href="https://wa.me/923288518557?text=Hello%20Metazivo,%20I%20am%20heading%20to%20your%20office%20at%20Chungi%20Gujjar%20Pura%20Lahore."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-400 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Notify Arrival via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* VIEW 10: PRIVACY COMPLIANCE */}
        {currentTab === "privacy" && (
          <div id="view-privacy" className="max-w-4xl mx-auto px-6 py-12 bg-white border border-slate-200/80 rounded-[32px] space-y-8 text-sm text-slate-700 leading-relaxed animate-fade-in font-sans shadow-sm my-16">
            <div className="border-b border-slate-100 pb-6">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60 inline-block mb-3">
                Legal & Data Protection
              </span>
              <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">
                {activeCustomPage?.title || "Privacy Policy & GDPR Compliance"}
              </h1>
              <p className="text-xs text-slate-400 mt-2">
                Last updated: September 2026 • Effective Date: January 1, 2026 • Official Metazivo Digital Agency Policy
              </p>
            </div>

            {activeCustomPage?.content && activeCustomPage.content.length > 200 ? (
              <div className="prose prose-slate max-w-none text-slate-700 space-y-4" dangerouslySetInnerHTML={{ __html: activeCustomPage.content }} />
            ) : (
              <div className="space-y-6 text-slate-600 text-xs sm:text-sm">
                <p>
                  At <strong>Metazivo Digital Agency</strong> (accessible via <code>https://metazivo.com</code>), protecting the privacy, confidentiality, and security of our visitors and clients is a paramount priority. This Privacy Policy document outlines the categories of data collected and recorded by Metazivo and details precisely how we process, protect, and handle your information in accordance with global data protection frameworks, including the <strong>General Data Protection Regulation (GDPR)</strong> and the <strong>California Consumer Privacy Act (CCPA)</strong>.
                </p>

                <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 sm:p-5 space-y-2">
                  <h2 className="text-base font-bold text-slate-900">1. Consent & Agreement</h2>
                  <p>
                    By accessing or using Metazivo, utilizing our free webmaster diagnostics and SEO tools suite, or submitting inquiries through our contact forms, you hereby consent to our Privacy Policy and agree to its terms. If you do not agree with any provision of this policy, please discontinue the use of our services immediately.
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">2. Information We Collect</h2>
                  <p>
                    We collect information to provide high-quality digital agency services, technical SEO evaluations, and responsive customer support:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                    <li><strong>Voluntary Contact Information:</strong> When you submit a project brief or schedule a consultation, we may request your name, business email address, company name, phone number, and details regarding your website needs.</li>
                    <li><strong>Diagnostic Tool Input Data:</strong> When running our free SEO, speed test, or backlink tools, you submit domain URLs or diagnostic code snippets. These inputs are used in real-time to compute audits and are not sold to third parties.</li>
                    <li><strong>Automated Device & Usage Data:</strong> We automatically record technical browser identifiers, internet protocol (IP) addresses, operating system types, referring/exit pages, date/time stamps, and on-site click paths.</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">3. How We Utilize Your Data</h2>
                  <p>
                    Metazivo uses the collected data for legitimate operational and business purposes, including:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                    <li>Delivering, operating, and maintaining our website and digital tools platform.</li>
                    <li>Generating real-time technical audits, speed reports, and SEO recommendations.</li>
                    <li>Communicating with you regarding service inquiries, quotes, and project updates.</li>
                    <li>Analyzing web traffic trends, user navigation patterns, and Core Web Vitals to improve performance.</li>
                    <li>Preventing malicious traffic, automated scrapers, and cybersecurity vulnerabilities.</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">4. Cookies & Web Beacons</h2>
                  <p>
                    Metazivo uses industry-standard cookies to remember visitor preferences, track user session state, and compile aggregated site interaction metrics. You can choose to disable or selectively turn off cookies in your browser settings. However, disabling essential cookies may impact certain interactive diagnostic features.
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">5. Third-Party Analytics & Advertising Technologies</h2>
                  <p>
                    We collaborate with trusted third-party providers to enhance our service delivery and measurement:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                    <li><strong>Google Analytics 4 & Search Console:</strong> Used to understand anonymous visitor traffic volumes, search queries, and engagement benchmarks.</li>
                    <li><strong>Google DoubleClick / AdSense:</strong> Google, as a third-party vendor, may use cookies (such as DART cookies) to serve ads based on prior visits to our site and other destinations across the web. You may opt out of personalized advertising by visiting Google's Ads Settings.</li>
                    <li><strong>Meta Pixel & Conversions API:</strong> Used strictly to measure aggregate effectiveness of marketing campaigns and verify conversion events without exposing personal identifiable records.</li>
                  </ul>
                </div>

                <div className="bg-emerald-50/70 border border-emerald-200/60 rounded-2xl p-4 sm:p-5 space-y-2">
                  <h2 className="text-base font-bold text-emerald-950">6. GDPR Data Protection Rights (European Users)</h2>
                  <p className="text-emerald-900/90">
                    Under the EU General Data Protection Regulation, every user is entitled to the following rights:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-emerald-900/90 text-xs sm:text-sm">
                    <li><strong>The Right to Access:</strong> You can request copies of your personal data held by Metazivo.</li>
                    <li><strong>The Right to Rectification:</strong> You can request correction of inaccurate or incomplete information.</li>
                    <li><strong>The Right to Erasure ("Right to be Forgotten"):</strong> You can request that we delete your personal data under certain conditions.</li>
                    <li><strong>The Right to Restrict Processing & Data Portability:</strong> You can request limits on how your data is processed or request transfer to another service provider.</li>
                  </ul>
                </div>

                <div className="bg-blue-50/70 border border-blue-200/60 rounded-2xl p-4 sm:p-5 space-y-2">
                  <h2 className="text-base font-bold text-blue-950">7. CCPA Privacy Rights (California Residents)</h2>
                  <p className="text-blue-900/90">
                    Under the California Consumer Privacy Act (CCPA), California consumers have the right to request disclosure of categories of personal information collected, request deletion of collected personal records, and exercise the right to opt-out of the sale of personal information. <strong>Metazivo does NOT sell personal information to third parties.</strong>
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">8. Children's Privacy (COPPA)</h2>
                  <p>
                    Protecting children's privacy online is paramount. Metazivo does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you believe your child has submitted personal details on our site, please contact us immediately, and we will promptly remove the records from our servers.
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-5 space-y-2">
                  <h2 className="text-base font-bold text-slate-900">9. Contact Our Data Protection Officer</h2>
                  <p>
                    If you have questions, feedback, or wish to exercise your data privacy rights, please reach out directly:
                  </p>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs font-mono space-y-1 text-slate-700">
                    <p><strong>Agency:</strong> Metazivo Digital Agency</p>
                    <p><strong>Primary Lead:</strong> Mehar Ali Hassan</p>
                    <p><strong>Email:</strong> meharalihassan019@gmail.com</p>
                    <p><strong>Official Website:</strong> https://metazivo.com</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 11: TERMS COMPLIANCE */}
        {currentTab === "terms" && (
          <div id="view-terms" className="max-w-4xl mx-auto px-6 py-12 bg-white border border-slate-200/80 rounded-[32px] space-y-8 text-sm text-slate-700 leading-relaxed animate-fade-in font-sans shadow-sm my-16">
            <div className="border-b border-slate-100 pb-6">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60 inline-block mb-3">
                Terms & Conditions
              </span>
              <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">
                {activeCustomPage?.title || "Terms of Service & User Agreement"}
              </h1>
              <p className="text-xs text-slate-400 mt-2">
                Last updated: September 2026 • Official Service Terms for Metazivo Digital Agency
              </p>
            </div>

            {activeCustomPage?.content && activeCustomPage.content.length > 200 ? (
              <div className="prose prose-slate max-w-none text-slate-700 space-y-4" dangerouslySetInnerHTML={{ __html: activeCustomPage.content }} />
            ) : (
              <div className="space-y-6 text-slate-600 text-xs sm:text-sm">
                <p>
                  Welcome to <strong>Metazivo Digital Agency</strong>. These Terms of Service outline the rules, obligations, and regulations governing the use of Metazivo's website, consulting services, and digital SEO tools platform accessible via <code>https://metazivo.com</code>.
                </p>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
                  <p>
                    By accessing this website, utilizing our free diagnostics, or hiring Metazivo for custom development or SEO retainers, you acknowledge that you have read, understood, and agreed to be bound by these terms. If you do not accept these terms in their entirety, you must not use our website or services.
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">2. Intellectual Property Rights</h2>
                  <p>
                    Unless otherwise explicitly indicated, Metazivo and its licensors own all intellectual property rights for the platform's proprietary code, visual designs, copywriting, audit algorithms, brand marks, and technical frameworks. All rights are strictly reserved. You may not republish, sell, rent, or duplicate material from Metazivo without prior written consent.
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">3. Permitted & Prohibited Use</h2>
                  <p>
                    You agree to use our website and tools strictly for lawful purposes. You must not:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                    <li>Launch denial-of-service (DoS) attacks or automated scraping loops that degrade server response times.</li>
                    <li>Reverse-engineer or exploit security vulnerabilities in the platform's API endpoints.</li>
                    <li>Submit fraudulent or deceptive URL entries through our diagnostic audit forms.</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900">4. Limitation of Liability & Warranties</h2>
                  <p>
                    All diagnostic tools, speed audits, and free utilities are provided on an "as-is" and "as-available" basis without warranties of any kind. While Metazivo strives for 100% diagnostic accuracy based on Google's live criteria, search rankings depend on multiple algorithmic variables beyond any agency's unilateral control.
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-5 space-y-2">
                  <h2 className="text-base font-bold text-slate-900">5. Governing Law & Inquiries</h2>
                  <p>
                    These terms are governed by and construed in accordance with applicable laws. If you have questions concerning our service agreements, contact us at <strong>meharalihassan019@gmail.com</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW: FREE SEO TOOLS HUB */}
        {currentTab === "free-tools" && (
          <FreeToolsHub onNavigate={handleNavigate} />
        )}

        {/* VIEW: 30 SEO TOOLS PLATFORM */}
        {currentTab === "seo-tools" && (
          <SeoToolsPage
            activeToolSlug={activeSeoToolSlug}
            onNavigateTool={handleNavigateSeoTool}
            onNavigateHome={() => handleNavigate("home")}
          />
        )}

        {/* VIEW: WEBSITE SPEED TEST */}
        {currentTab === "tools/website-speed-test" && (
          <React.Suspense fallback={<div className="min-h-[400px] flex items-center justify-center text-slate-400 font-mono text-sm">Loading Speed Diagnostic Tool...</div>}>
            <WebsiteSpeedTest onNavigate={handleNavigate} getWhatsAppLink={getWhatsAppLink} />
          </React.Suspense>
        )}

        {/* VIEW 12: CUSTOM DYNAMIC PAGES */}
        {isCustomPage && activeCustomPage && (
          <div id={`view-${activeCustomPage.slug}`} className="max-w-4xl mx-auto px-6 py-16 space-y-12 animate-fade-in min-h-[500px] text-slate-800">
            <button onClick={() => handleNavigate("home")} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </button>
            <div className="space-y-6">
              <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight">{activeCustomPage.title}</h1>
              <div 
                className="prose prose-slate max-w-none text-slate-600 text-sm leading-relaxed space-y-4 font-sans"
                dangerouslySetInnerHTML={{ __html: activeCustomPage.content }}
              />
            </div>
          </div>
        )}

        </AnimatePresence>
      </main>

      {/* FOOTER SECTION */}
      <Footer 
        onNavigate={handleNavigate} 
        contactInfo={contactInfo || undefined}
        customPages={pages}
      />

      {/* -----------------------------------------------------------------------------
          MODAL DRAWER: WORDPRESS-STYLE ADVANCED CMS PORTAL
          ----------------------------------------------------------------------------- */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-[#020617]/95 backdrop-blur-xl flex flex-col overflow-hidden" id="admin-modal-workspace">
          
          {/* Top Panel Bar */}
          <div className="w-full bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs shadow-md">
                M
              </div>
              <span className="text-xs font-mono font-bold text-slate-300">Metazivo WordPress-Style Core Engine v2.4</span>
              {isAuthenticated && (
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 bg-white/5 text-blue-400 border border-white/10 rounded text-[10px] font-mono">
                  Role: {userRole}
                </span>
              )}
            </div>
            <button
              onClick={() => {
                setIsAdminOpen(false);
                setIsEditingPost(false);
              }}
              className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 hover:text-white rounded-full text-xs transition-colors cursor-pointer"
            >
              Exit Portal
            </button>
          </div>

          {/* MAIN CRM PORTAL COMPONENT */}
          <React.Suspense fallback={<div className="flex-grow flex items-center justify-center p-8 text-slate-400 font-mono text-xs">Loading Metazivo Control Suite...</div>}>
            <div className="flex-grow flex overflow-hidden">
            
            {/* If NOT Authenticated: Show login sequence */}
            {!isAuthenticated ? (
              <div className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-sm bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 space-y-4 shadow-2xl">
                  
                  {/* Step 1: Core credentials */}
                  {loginStep === "login" && (
                    <form onSubmit={handleLoginSubmit} className="space-y-4">
                      <div className="text-center space-y-1">
                        <Lock className="w-8 h-8 text-blue-400 mx-auto" />
                        <h3 className="text-base font-bold text-white">Administrator Secure Login</h3>
                        <p className="text-[11px] text-slate-400">Sign in to edit blogs, manage media, and audit enquiries.</p>
                      </div>

                      {authError && (
                        <div className="p-2.5 bg-red-950/40 border border-red-900 rounded-lg text-[10px] text-red-300">
                          {authError}
                        </div>
                      )}

                      <div className="space-y-3.5 text-xs">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Username</label>
                          <input
                            type="text"
                            required
                            value={usernameInput}
                            onChange={(e) => setUsernameInput(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400"
                            placeholder="Enter username"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                            <button type="button" onClick={() => setLoginStep("forgot")} className="text-[10px] text-blue-400 hover:underline">Forgot?</button>
                          </div>
                          <input
                            type="password"
                            required
                            value={passwordInput}
                            onChange={(e) => setPasswordInput(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400"
                            placeholder="Enter password"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-bold transition-all cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                      >
                        Sign In & Authenticate
                      </button>
                    </form>
                  )}

                  {/* Step 2: Simulated TFA */}
                  {loginStep === "tfa" && (
                    <form onSubmit={handleTfaVerify} className="space-y-4">
                      <div className="text-center space-y-1">
                        <ShieldCheck className="w-8 h-8 text-blue-400 mx-auto" />
                        <h3 className="text-base font-bold text-white">Two-Factor Authenticator</h3>
                        <p className="text-[11px] text-slate-400">Provide the 6-digit synchronization token.</p>
                      </div>

                      {authError && (
                        <div className="p-2.5 bg-red-950/40 border border-red-900 rounded-lg text-[10px] text-red-300">
                          {authError}
                        </div>
                      )}

                      <div className="space-y-2">
                        <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1 text-center">TFA Secure Code</label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          value={tfaCode}
                          onChange={(e) => setTfaCode(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 text-center text-lg font-mono text-blue-400 tracking-widest focus:outline-none focus:border-blue-400/50"
                          placeholder="••••••"
                        />
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setLoginStep("login")}
                          className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded-full text-xs cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full text-xs cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                        >
                          Sync Securely
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Step 3: Password recovery */}
                  {loginStep === "forgot" && (
                    <div className="space-y-4">
                      <div className="text-center space-y-1">
                        <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                        <h3 className="text-base font-bold text-white">Credentials Recovery</h3>
                        <p className="text-[11px] text-slate-400">Restore permissions to the Metazivo core database.</p>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        An administrative password reset email has been dispatched to the default address <strong>mail@metazivo.com</strong>. Complete the recovery guidelines from that inbox.
                      </p>
                      <button
                        onClick={() => setLoginStep("login")}
                        className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 rounded-full text-xs cursor-pointer"
                      >
                        Return to Sign In
                      </button>
                    </div>
                  )}

                </div>
              </div>
            ) : (
              
              /* Active Authenticated Administrative CRM */
              <div className="flex-grow flex overflow-hidden">
                
                {/* Admin Sidebar */}
                <aside className="w-52 border-r border-white/10 bg-white/5 backdrop-blur-md p-3 hidden md:flex flex-col gap-1 justify-between">
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest px-2.5 block mb-2">CMS Modules</span>
                    
                    <button
                      onClick={() => { setActiveAdminSubTab("analytics"); setIsEditingPost(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl ${activeAdminSubTab === "analytics" ? "bg-white/10 text-blue-400 border border-white/10" : "text-slate-400 hover:text-white"}`}
                    >
                      <Activity className="w-3.5 h-3.5 text-blue-400" />
                      <span>CRM Analytics</span>
                    </button>
                    <button
                      onClick={() => { setActiveAdminSubTab("blogs"); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl ${activeAdminSubTab === "blogs" ? "bg-white/10 text-blue-400 border border-white/10" : "text-slate-400 hover:text-white"}`}
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-400" />
                      <span>Blog Manager</span>
                    </button>
                    <button
                      onClick={() => { setActiveAdminSubTab("tags"); setIsEditingPost(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl ${activeAdminSubTab === "tags" ? "bg-white/10 text-blue-400 border border-white/10" : "text-slate-400 hover:text-white"}`}
                    >
                      <Tag className="w-3.5 h-3.5 text-blue-400" />
                      <span>Tags Manager</span>
                    </button>
                    <button
                      onClick={() => { setActiveAdminSubTab("media"); setIsEditingPost(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl ${activeAdminSubTab === "media" ? "bg-white/10 text-blue-400 border border-white/10" : "text-slate-400 hover:text-white"}`}
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
                      <span>Media Library</span>
                    </button>
                    <button
                      onClick={() => { setActiveAdminSubTab("leads"); setIsEditingPost(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl ${activeAdminSubTab === "leads" ? "bg-white/10 text-blue-400 border border-white/10" : "text-slate-400 hover:text-white"}`}
                    >
                      <Mail className="w-3.5 h-3.5 text-blue-400" />
                      <span>Inquiries</span>
                    </button>
                    <button
                      onClick={() => { setActiveAdminSubTab("redirects"); setIsEditingPost(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl ${activeAdminSubTab === "redirects" ? "bg-white/10 text-blue-400 border border-white/10" : "text-slate-400 hover:text-white"}`}
                    >
                      <Settings className="w-3.5 h-3.5 text-blue-400" />
                      <span>301 Redirects</span>
                    </button>
                    <button
                      onClick={() => { setActiveAdminSubTab("pages"); setIsEditingPost(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl ${activeAdminSubTab === "pages" ? "bg-white/10 text-blue-400 border border-white/10" : "text-slate-400 hover:text-white"}`}
                    >
                      <Folder className="w-3.5 h-3.5 text-blue-400" />
                      <span>Pages Manager</span>
                    </button>
                    <button
                      onClick={() => { setActiveAdminSubTab("seo"); setIsEditingPost(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl ${activeAdminSubTab === "seo" ? "bg-white/10 text-blue-400 border border-white/10" : "text-slate-400 hover:text-white"}`}
                    >
                      <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                      <span>SEO Dashboard</span>
                    </button>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                    <button
                      onClick={() => { setActiveAdminSubTab("settings"); setIsEditingPost(false); }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-xs rounded-lg ${activeAdminSubTab === "settings" ? "bg-white/5 text-blue-400" : "text-slate-500 hover:text-white"}`}
                    >
                      <Settings className="w-3.5 h-3.5" /> General Settings
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full py-2 bg-red-950/20 hover:bg-red-950/40 border border-red-500/20 text-red-400 rounded-full text-[10px] font-bold transition-all cursor-pointer"
                    >
                      Sign Out Session
                    </button>
                  </div>
                </aside>

                {/* Main Content Workspace viewport */}
                <div className="flex-grow p-4 md:p-6 overflow-y-auto">
                  
                  {/* SUB PANEL 1: DASHBOARD ANALYTICS */}
                  {activeAdminSubTab === "analytics" && !isEditingPost && (
                    <div className="space-y-6 animate-fade-in" id="crm-analytics-panel">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-4 border-b border-white/10">
                        <div>
                          <h2 className="text-xl font-bold text-white tracking-wide">CMS Analytics Console</h2>
                          <p className="text-xs text-slate-400">Live organic sessions, inquiries, and SEO metadata ratings.</p>
                        </div>
                        <button
                          onClick={loadAllData}
                          className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 text-blue-400 rounded-full text-xs transition-all cursor-pointer"
                          title="Refresh Stats"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Stat Metrics Grid */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl shadow-md">
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Total Pageviews</span>
                          <span className="block text-2xl font-extrabold text-white mt-1">{analytics?.pageViews || 12450}</span>
                          <span className="text-[10px] text-emerald-400 mt-1 block">▲ +12% this week</span>
                        </div>
                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl shadow-md">
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Unique Visitors</span>
                          <span className="block text-2xl font-extrabold text-white mt-1">{analytics?.visitors || 4850}</span>
                          <span className="text-[10px] text-blue-400 mt-1 block font-mono">Hostinger Server Pool</span>
                        </div>
                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl shadow-md">
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Inbound Leads</span>
                          <span className="block text-2xl font-extrabold text-white mt-1">{analytics?.leadsCount || leads.length}</span>
                          <span className="text-[10px] text-slate-400 mt-1 block font-mono">Read/Replied tracker active</span>
                        </div>
                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl shadow-md">
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Average SEO Rating</span>
                          <span className="block text-2xl font-extrabold text-blue-400 mt-1">{analytics?.averageSeoScore || 95}%</span>
                          <span className="text-[10px] text-emerald-400 mt-1 block">Enterprise Grade Score</span>
                        </div>
                      </div>

                      {/* Line graph of visitors simulated using CSS grids and SVG */}
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl shadow-md">
                        <h4 className="text-xs font-bold text-slate-300 uppercase mb-3">Audited Search Session Log (Weekly)</h4>
                        <div className="aspect-[4/1] w-full bg-white/5 border border-white/10 rounded-xl p-4 flex items-end gap-2 relative shadow-inner">
                          <div className="absolute top-2 right-2 text-[10px] text-slate-400 font-mono flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded bg-blue-400" /> Pageviews
                            <span className="w-2 h-2 rounded bg-indigo-500/80 ml-2" /> Visitors
                          </div>
                          {analytics?.viewsHistory?.map((hist, idx) => (
                            <div key={idx} className="flex-grow flex flex-col justify-end gap-1.5 group cursor-pointer h-full relative">
                              <div className="w-full flex gap-1 items-end h-3/4">
                                <div className="bg-indigo-500/80 rounded-t w-1/2" style={{ height: `${(hist.visitors / 1500) * 100}%` }} />
                                <div className="bg-blue-400 rounded-t w-1/2" style={{ height: `${(hist.views / 3000) * 100}%` }} />
                              </div>
                              <span className="text-[9px] text-slate-400 font-mono text-center block mt-1">{hist.date}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Layout: Activity Logs and Enquiry Summaries */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3 shadow-md">
                          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Metazivo CMS Actions Audit</h4>
                          <div className="space-y-2 text-xs max-h-56 overflow-y-auto">
                            {activityLogs.length === 0 ? (
                              <p className="text-slate-500 italic">No CMS audits recorded in this session.</p>
                            ) : (
                              activityLogs.map((log) => (
                                <div key={log.id} className="flex justify-between items-center bg-white/5 p-2 border border-white/10 rounded-xl text-[11px] shadow-sm">
                                  <div className="flex flex-col">
                                    <span className="text-slate-300 font-medium">{log.action}</span>
                                    <span className="text-slate-500 font-mono text-[9px]">{log.user} ({log.role})</span>
                                  </div>
                                  <span className="text-slate-400 font-mono">{log.timestamp}</span>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3 shadow-md">
                          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Leads Distribution by Service</h4>
                          <div className="space-y-2 text-xs">
                            {analytics?.leadsByService?.map((item, idx) => (
                              <div key={idx} className="space-y-1">
                                <div className="flex justify-between text-[11px]">
                                  <span className="text-slate-300 truncate">{item.service}</span>
                                  <span className="text-white font-mono font-bold">{item.count}</span>
                                </div>
                                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden border border-white/5">
                                  <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(item.count / Math.max(...analytics.leadsByService.map(l => l.count))) * 100}%` }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                    </div>
                  )}

                  {/* SUB PANEL 2: BLOG MANAGER WORKSPACE */}
                  {activeAdminSubTab === "blogs" && (
                    <div className="space-y-6 animate-fade-in" id="blog-manager-panel">
                      
                      {/* Sub Mode A: Blog list catalog */}
                      {!isEditingPost ? (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center pb-4 border-b border-white/10">
                            <div>
                              <h2 className="text-xl font-bold text-white tracking-wide">Published and Draft Blogs</h2>
                              <p className="text-xs text-slate-400">Edit Gutenberg layouts, map Schema files, and run dynamic keyword optimizations.</p>
                            </div>
                            <button
                              onClick={handleCreatePostTrigger}
                              className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-bold tracking-wide transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                            >
                              <Plus className="w-4 h-4" /> Create New Post
                            </button>
                          </div>

                          <div className="border border-white/10 rounded-[32px] overflow-hidden bg-white/5 shadow-lg">
                            <table className="w-full text-left text-xs text-slate-300">
                              <thead className="bg-white/5 text-slate-200 uppercase tracking-wider font-mono text-[10px] border-b border-white/10">
                                <tr>
                                  <th className="p-4">Post Title</th>
                                  <th className="p-4">Categories</th>
                                  <th className="p-4">Views</th>
                                  <th className="p-4">SEO Rating</th>
                                  <th className="p-4">Status</th>
                                  <th className="p-4 text-right">Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {blogs.map((post) => (
                                  <tr key={post.id} className="border-b border-white/5 hover:bg-white/10">
                                    <td className="p-4">
                                      <div className="flex flex-col">
                                        <span className="font-bold text-white text-xs">{post.title}</span>
                                        <div className="flex items-center gap-2 mt-0.5">
                                          <span className="text-[10px] text-slate-400 font-mono">/{post.slug}</span>
                                          {post.seoTitle && (
                                            <span className="text-[9px] font-mono text-[#FF5722] bg-[#FF5722]/10 px-1.5 py-0.5 rounded border border-[#FF5722]/20 truncate max-w-[180px]" title={`Meta Title: ${post.seoTitle}`}>
                                              Title: {post.seoTitle}
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </td>
                                    <td className="p-4 font-mono">{post.categories?.join(", ")}</td>
                                    <td className="p-4 font-mono font-bold text-slate-300">
                                      {post.views ? post.views.toLocaleString() : 0}
                                    </td>
                                    <td className="p-4">
                                      <span className={`font-mono font-bold px-2 py-0.5 rounded text-[10px] border ${
                                        post.seoScore >= 90 ? "bg-emerald-950/20 text-emerald-400 border-emerald-500/20" : "bg-amber-950/20 text-amber-400 border-amber-500/20"
                                      }`}>
                                        {post.seoScore || 85}/100
                                      </span>
                                    </td>
                                    <td className="p-4">
                                      <span className={`capitalize text-[10px] font-semibold px-2 py-0.5 rounded border ${
                                        post.status === "published" ? "bg-emerald-950/20 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-slate-400 border-white/10"
                                      }`}>
                                        {post.status}
                                      </span>
                                    </td>
                                    <td className="p-4 text-right">
                                      <div className="flex justify-end gap-2">
                                        <button
                                          onClick={() => handleEditPostTrigger(post)}
                                          className="p-1.5 text-slate-400 hover:text-blue-400 rounded-full hover:bg-white/10"
                                          title="Edit Post"
                                        >
                                          <Edit2 className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          onClick={() => handleDeletePost(post.id)}
                                          className="p-1.5 text-slate-500 hover:text-red-400 rounded-full hover:bg-white/10"
                                          title="Delete Post"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ) : (
                        
                        /* Sub Mode B: GUTENBERG MULTI-SIDEBAR WORKSPACE */
                        <div className="space-y-6">
                          <div className="flex justify-between items-center pb-4 border-b border-white/10">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => { setIsEditingPost(false); setEditingPost({}); }}
                                className="p-2 bg-white/5 border border-white/10 text-slate-400 hover:text-white rounded-full cursor-pointer"
                                title="Back to Posts list"
                              >
                                <ArrowLeft className="w-4 h-4" />
                              </button>
                              <div>
                                <h3 className="text-base font-bold text-white flex items-center gap-3">
                                  Post Editor Workspace
                                  {editingPost.id && (
                                    <span className="text-xs font-mono bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-md border border-blue-500/30">
                                      <Eye className="w-3 h-3 inline-block mr-1 mb-0.5" />
                                      {editingPost.views || 0} Views
                                    </span>
                                  )}
                                </h3>
                                <p className="text-[11px] text-slate-400">Draft blocks, append schemas, audit keyword weight, and use Gemini assist.</p>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <select
                                value={editingPost.status}
                                onChange={(e) => setEditingPost((prev) => ({ ...prev, status: e.target.value as any }))}
                                className="bg-white/5 border border-white/10 rounded-xl px-2.5 py-1 text-xs text-white focus:outline-none"
                              >
                                <option value="draft">Save Draft</option>
                                <option value="published">Publish Live</option>
                              </select>
                              <button
                                onClick={handleSavePost}
                                className="px-5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)] cursor-pointer"
                              >
                                Commit Post
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
                            {/* Main left column: Title, Excerpt, Gutenberg Editor */}
                            <div className="xl:col-span-2 space-y-4">
                              <div>
                                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Article Title</label>
                                <input
                                  type="text"
                                  value={editingPost.title}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditingPost((prev) => {
                                      const oldAuto = prev.title ? `${prev.title} | Metazivo` : "";
                                      const shouldAutoUpdate = !prev.seoTitle || prev.seoTitle === oldAuto || prev.seoTitle === prev.title;
                                      return {
                                        ...prev,
                                        title: val,
                                        seoTitle: shouldAutoUpdate ? (val ? `${val} | Metazivo` : "") : prev.seoTitle,
                                        slug: !prev.id && (!prev.slug || prev.slug === prev.title?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""))
                                          ? val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
                                          : prev.slug
                                      };
                                    });
                                  }}
                                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-400 font-bold"
                                  placeholder="e.g. Speed Optimization Playbook"
                                />
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Canonical Slug</label>
                                  <input
                                    type="text"
                                    value={editingPost.slug}
                                    onChange={(e) => setEditingPost((prev) => ({ ...prev, slug: e.target.value }))}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-400"
                                    placeholder="speed-optimization-playbook"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Focus Keyword</label>
                                  <input
                                    type="text"
                                    value={editingPost.focusKeywords?.join(", ") || ""}
                                    onChange={(e) => setEditingPost((prev) => ({ ...prev, focusKeywords: e.target.value.split(",").map(k => k.trim()) }))}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-400"
                                    placeholder="website speed optimization, page speed"
                                  />
                                </div>
                              </div>

                              <div className="bg-white/5 border border-white/10 rounded-[20px] p-4 space-y-3">
                                <div>
                                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5 font-sans">Article Tags</label>
                                  <input
                                    type="text"
                                    value={editingPost.tags?.join(", ") || ""}
                                    onChange={(e) => setEditingPost((prev) => ({ ...prev, tags: e.target.value.split(",").map(t => t.trim()).filter(Boolean) }))}
                                    className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-400"
                                    placeholder="e.g. Performance, Core Web Vitals, Web Dev"
                                  />
                                </div>
                                {tags.length > 0 && (
                                  <div className="space-y-1">
                                    <span className="text-[10px] text-slate-400 font-semibold block">Click to append popular tags:</span>
                                    <div className="flex flex-wrap gap-1.5">
                                      {tags.map((t) => {
                                        const isSelected = editingPost.tags?.includes(t.name);
                                        return (
                                          <button
                                            key={t.name}
                                            type="button"
                                            onClick={() => {
                                              const currentTags = editingPost.tags || [];
                                              const newTags = isSelected
                                                ? currentTags.filter((tag) => tag !== t.name)
                                                : [...currentTags, t.name];
                                              setEditingPost((prev) => ({ ...prev, tags: newTags }));
                                            }}
                                            className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                                              isSelected
                                                ? "bg-blue-600/20 text-blue-400 border-blue-500/40 font-bold scale-[1.02]"
                                                : "bg-white/5 text-slate-400 border-white/5 hover:text-slate-200"
                                            }`}
                                          >
                                            {t.name} {t.count > 0 && `(${t.count})`}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5 font-sans">Featured Image</label>
                                <div className="flex items-center gap-4">
                                  {editingPost.featuredImage && (
                                    <img src={editingPost.featuredImage} alt="Featured" className="w-24 h-16 object-cover rounded-lg border border-white/10" referrerPolicy="no-referrer" />
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setShowMediaSelectorForEditor(() => (url: string) => setEditingPost(prev => ({ ...prev, featuredImage: url })))}
                                    className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-white rounded-xl transition-colors cursor-pointer"
                                  >
                                    {editingPost.featuredImage ? "Change Image" : "Select Image"}
                                  </button>
                                </div>
                              </div>

                              <div>
                                <div className="flex items-center justify-between mb-1.5">
                                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-sans">Article Body (Gutenberg Split)</label>
                                  <button
                                    type="button"
                                    onClick={() => setShowStandaloneTableBuilder(true)}
                                    className="px-2.5 py-1 bg-[#FF5722]/10 hover:bg-[#FF5722]/20 border border-[#FF5722]/30 text-[#FF5722] hover:text-[#ff7043] rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                                    title="Open Responsive Table Builder (Laptop, Tablet, Mobile Preview & Theme HTML)"
                                  >
                                    <TableIcon className="w-3.5 h-3.5" />
                                    <span>Theme Table Builder (Mobile, Tablet, Laptop)</span>
                                  </button>
                                </div>
                                <GutenbergEditor
                                  value={editingPost.content || ""}
                                  onChange={(html) => setEditingPost((prev) => ({ ...prev, content: html }))}
                                  mediaAssets={mediaAssets}
                                  onOpenMediaSelector={(onSelect) => {
                                    setShowMediaSelectorForEditor(() => onSelect);
                                  }}
                                />
                              </div>

                              {showStandaloneTableBuilder && (
                                <React.Suspense fallback={null}>
                                  <ResponsiveTableBuilder
                                    isOpen={showStandaloneTableBuilder}
                                    onClose={() => setShowStandaloneTableBuilder(false)}
                                    onInsertTable={(html) => {
                                      setEditingPost((prev) => ({
                                        ...prev,
                                        content: (prev.content || "") ? `${prev.content}\n<br/>\n${html}` : html
                                      }));
                                      setShowStandaloneTableBuilder(false);
                                    }}
                                  />
                                </React.Suspense>
                              )}

                              {/* Search Engine Optimization (Google SERP & Meta Tags) */}
                              <div className="bg-white/5 border border-white/10 rounded-[20px] p-4 space-y-4">
                                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                                  <div>
                                    <h4 className="text-xs font-bold text-white flex items-center gap-2">
                                      <Globe className="w-4 h-4 text-[#FF5722]" /> Search Engine Optimization (Google SERP)
                                    </h4>
                                    <p className="text-[11px] text-slate-400">Custom meta tags configured for Google ranking and search visibility.</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (editingPost.title) {
                                        setEditingPost((prev) => ({
                                          ...prev,
                                          seoTitle: `${prev.title} | Metazivo`,
                                          seoDescription: prev.seoDescription || prev.excerpt || `Read our comprehensive guide on ${prev.title} by Metazivo digital specialists.`
                                        }));
                                      }
                                    }}
                                    className="text-[10px] text-[#FF5722] hover:text-[#ff7043] font-mono px-2.5 py-1 rounded-lg bg-[#FF5722]/10 border border-[#FF5722]/20 hover:bg-[#FF5722]/20 transition-colors cursor-pointer"
                                  >
                                    Auto-fill Meta Tags
                                  </button>
                                </div>

                                {/* Meta Title (SEO Title) */}
                                <div>
                                  <div className="flex justify-between items-center mb-1.5">
                                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-sans">
                                      Meta Title (SEO Title) <span className="text-[#FF5722]">*</span>
                                    </label>
                                    <div className="flex items-center gap-2 text-[10px] font-mono">
                                      <span className={(editingPost.seoTitle?.length || 0) > 60 ? "text-amber-400 font-bold" : (editingPost.seoTitle?.length || 0) >= 40 ? "text-emerald-400 font-bold" : "text-slate-400"}>
                                        {editingPost.seoTitle?.length || 0} / 60 chars
                                      </span>
                                      <span className="text-[9px] text-slate-500">(Google optimal: 40-60)</span>
                                    </div>
                                  </div>
                                  <input
                                    type="text"
                                    value={editingPost.seoTitle || ""}
                                    onChange={(e) => setEditingPost((prev) => ({ ...prev, seoTitle: e.target.value }))}
                                    className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#FF5722]"
                                    placeholder="e.g. Website Speed Optimization Playbook | Metazivo"
                                  />
                                </div>

                                {/* Meta Description Snippet */}
                                <div>
                                  <div className="flex justify-between items-center mb-1.5">
                                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-sans">
                                      Meta Description Snippet <span className="text-[#FF5722]">*</span>
                                    </label>
                                    <div className="flex items-center gap-2 text-[10px] font-mono">
                                      <span className={(editingPost.seoDescription?.length || 0) > 160 ? "text-amber-400 font-bold" : (editingPost.seoDescription?.length || 0) >= 120 ? "text-emerald-400 font-bold" : "text-slate-400"}>
                                        {editingPost.seoDescription?.length || 0} / 160 chars
                                      </span>
                                      <span className="text-[9px] text-slate-500">(Google optimal: 120-160)</span>
                                    </div>
                                  </div>
                                  <textarea
                                    value={editingPost.seoDescription || ""}
                                    onChange={(e) => setEditingPost((prev) => ({ ...prev, seoDescription: e.target.value }))}
                                    rows={2}
                                    className="w-full bg-slate-950/40 border border-white/10 rounded-xl p-2.5 text-xs text-slate-300 focus:outline-none focus:border-[#FF5722]"
                                    placeholder="Provide description snippet under 160 chars to maximize Google click-through rates..."
                                  />
                                </div>

                                {/* Real-time Google SERP Snippet Preview */}
                                <div className="bg-slate-950/70 border border-white/5 rounded-xl p-3.5 space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5">
                                      <Globe className="w-3 h-3 text-emerald-400" /> Google Search Result Preview
                                    </span>
                                    <span className="text-[9px] text-slate-500 font-mono">Mobile & Desktop SERP</span>
                                  </div>
                                  <div className="text-[11px] text-emerald-400 font-sans truncate">
                                    https://metazivo.com/blog/{editingPost.slug || (editingPost.title ? editingPost.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") : "article-slug")}
                                  </div>
                                  <div className="text-sm font-medium text-[#8ab4f8] hover:underline cursor-pointer line-clamp-1">
                                    {editingPost.seoTitle || (editingPost.title ? `${editingPost.title} | Metazivo` : "SEO Meta Title Preview | Metazivo")}
                                  </div>
                                  <div className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                                    {editingPost.seoDescription || editingPost.excerpt || "Enter a meta description above to preview how this blog will appear when indexed by Google and shared on search engines."}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Sidebar right column: Analyzer, Schemas, Gemini assistant */}
                            <div className="space-y-6">
                              {/* SEO grading engine */}
                              <SeoScoreAnalyzer
                                title={editingPost.title || ""}
                                content={editingPost.content || ""}
                                focusKeywords={editingPost.focusKeywords || []}
                                seoTitle={editingPost.seoTitle || editingPost.title || ""}
                                seoDescription={editingPost.seoDescription || ""}
                              />

                              {/* Schema.org visualizer */}
                              <SchemaEditor
                                schemas={editingPost.schemas || []}
                                onChange={(updatedSchemas) => setEditingPost((prev) => ({ ...prev, schemas: updatedSchemas }))}
                                postTitle={editingPost.title}
                                postSlug={editingPost.slug}
                                postContent={editingPost.content}
                                postExcerpt={editingPost.excerpt}
                                postKeywords={editingPost.focusKeywords}
                              />

                              {/* Coprocessor assistant */}
                              <AiAssistant
                                currentPostTitle={editingPost.title || ""}
                                onApplyMetadata={(aiMeta) => {
                                  setEditingPost((prev) => ({
                                    ...prev,
                                    seoTitle: aiMeta.seoTitle,
                                    seoDescription: aiMeta.seoDescription,
                                    slug: aiMeta.slug,
                                    focusKeywords: aiMeta.focusKeywords,
                                    excerpt: aiMeta.excerpt
                                  }));
                                  logActivity("Applied AI Meta parameters");
                                }}
                                onApplyFaq={(faqHtml) => {
                                  setEditingPost((prev) => ({ ...prev, content: (prev.content || "") + faqHtml }));
                                  logActivity("Injected AI FAQ block");
                                }}
                                onApplySchema={(schJson) => {
                                  const schType = schJson.includes("FAQPage") ? "FAQ" : "BlogPosting";
                                  const newSch = {
                                    id: `schema-ai-${Date.now()}`,
                                    type: schType as any,
                                    jsonData: schJson
                                  };
                                  setEditingPost((prev) => ({ ...prev, schemas: [...(prev.schemas || []), newSch] }));
                                  logActivity("Injected AI JSON-LD schema");
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* SUB PANEL FOR TAGS MANAGER */}
                  {activeAdminSubTab === "tags" && (
                    <div className="space-y-6 animate-fade-in" id="tags-manager-panel">
                      <div className="pb-4 border-b border-white/10 flex justify-between items-center">
                        <div>
                          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
                            <Tag className="w-5 h-5 text-blue-400 animate-pulse" /> CMS Tags Manager
                          </h2>
                          <p className="text-xs text-slate-400">Create, rename, delete, and view search-indexing metadata tags used across your articles.</p>
                        </div>
                      </div>

                      {tagError && (
                        <div className="bg-red-950/20 border border-red-500/20 text-red-400 text-xs px-4 py-2.5 rounded-xl animate-fade-in">
                          {tagError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        {/* Column 1: Add New Tag */}
                        <div className="bg-white/5 border border-white/10 rounded-[28px] p-5 space-y-4">
                          <div>
                            <h3 className="text-sm font-bold text-white mb-1">Add New Tag</h3>
                            <p className="text-[11px] text-slate-400 leading-relaxed">Create a reusable tag to organize and boost the SEO of your articles.</p>
                          </div>
                          
                          <form onSubmit={handleCreateTag} className="space-y-3">
                            <div>
                              <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-1">Tag Name</label>
                              <input
                                type="text"
                                value={newTagName}
                                onChange={(e) => setNewTagName(e.target.value)}
                                placeholder="e.g. Core Web Vitals"
                                className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 font-medium"
                              />
                            </div>
                            <button
                              type="submit"
                              className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.2)]"
                            >
                              Create Tag
                            </button>
                          </form>
                        </div>

                        {/* Column 2 & 3: Active Tags List */}
                        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-[32px] overflow-hidden shadow-lg p-5 space-y-4">
                          <div>
                            <h3 className="text-sm font-bold text-white mb-1">Active Tag Directory</h3>
                            <p className="text-[11px] text-slate-400">Manage all tags globally. Renaming a tag will update all associated articles automatically.</p>
                          </div>

                          {tags.length === 0 ? (
                            <div className="text-center py-12 text-slate-500 text-xs italic">
                              No tags found in the database. Add your first tag to get started!
                            </div>
                          ) : (
                            <div className="border border-white/10 rounded-2xl overflow-hidden bg-slate-950/20">
                              <table className="w-full text-left text-xs text-slate-300">
                                <thead className="bg-white/5 text-slate-200 uppercase tracking-wider font-mono text-[9px] border-b border-white/10">
                                  <tr>
                                    <th className="p-3">Tag Name</th>
                                    <th className="p-3 text-center">Articles Count</th>
                                    <th className="p-3">Associated Articles</th>
                                    <th className="p-3 text-right">Actions</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {tags.map((t) => {
                                    const isRenaming = renamingTag === t.name;
                                    const taggedPosts = blogs.filter(b => b.tags?.includes(t.name));

                                    return (
                                      <tr key={t.name} className="border-b border-white/5 hover:bg-white/10">
                                        <td className="p-3 font-medium text-white">
                                          {isRenaming ? (
                                            <div className="flex items-center gap-1.5">
                                              <input
                                                type="text"
                                                value={renameValue}
                                                onChange={(e) => setRenameValue(e.target.value)}
                                                className="bg-slate-950 border border-white/10 text-xs rounded px-2 py-1 text-white focus:outline-none focus:border-blue-400 font-medium"
                                                autoFocus
                                              />
                                              <button
                                                onClick={() => handleRenameTag(t.name)}
                                                className="px-2 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-bold cursor-pointer"
                                              >
                                                Save
                                              </button>
                                              <button
                                                onClick={() => setRenamingTag(null)}
                                                className="px-2 py-1 bg-white/5 hover:bg-white/10 text-slate-300 rounded text-[10px] cursor-pointer"
                                              >
                                                Cancel
                                              </button>
                                            </div>
                                          ) : (
                                            <div className="flex items-center gap-1.5">
                                              <span className="bg-blue-950/20 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono">
                                                {t.name}
                                              </span>
                                            </div>
                                          )}
                                        </td>
                                        <td className="p-3 text-center font-mono font-bold text-slate-300">
                                          {t.count}
                                        </td>
                                        <td className="p-3">
                                          {taggedPosts.length === 0 ? (
                                            <span className="text-[10px] text-slate-500 italic">None</span>
                                          ) : (
                                            <div className="flex flex-wrap gap-1 max-w-[240px]">
                                              {taggedPosts.map(post => (
                                                <span
                                                  key={post.id}
                                                  className="bg-white/5 text-[9px] text-slate-400 px-1.5 py-0.5 rounded border border-white/5 truncate max-w-[110px]"
                                                  title={post.title}
                                                >
                                                  {post.title}
                                                </span>
                                              ))}
                                            </div>
                                          )}
                                        </td>
                                        <td className="p-3 text-right">
                                          <div className="flex justify-end gap-2">
                                            {!isRenaming && (
                                              <button
                                                onClick={() => {
                                                  setRenamingTag(t.name);
                                                  setRenameValue(t.name);
                                                }}
                                                className="p-1 text-slate-400 hover:text-blue-400 rounded-full hover:bg-white/5 cursor-pointer"
                                                title="Rename Tag"
                                              >
                                                <Edit2 className="w-3.5 h-3.5" />
                                              </button>
                                            )}
                                            <button
                                              onClick={() => handleDeleteTag(t.name)}
                                              className="p-1 text-slate-500 hover:text-red-400 rounded-full hover:bg-white/5 cursor-pointer"
                                              title="Delete Tag"
                                            >
                                              <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                          </div>
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SUB PANEL 3: MEDIA LIBRARY */}
                  {activeAdminSubTab === "media" && (
                    <div className="space-y-4 animate-fade-in" id="media-manager-panel">
                      <div className="pb-4 border-b border-white/10">
                        <h2 className="text-xl font-bold text-white tracking-wide">CMS Media Library</h2>
                        <p className="text-xs text-slate-400">Secure WebP image catalogs, drag bulk compressions, and edit alt indexing tags.</p>
                      </div>

                      <MediaLibrary
                        assets={mediaAssets}
                        onUpload={handleUploadAsset}
                        onDelete={handleDeleteAsset}
                      />
                    </div>
                  )}

                  {/* SUB PANEL 4: LEADS & INQUIRIES LIST */}
                  {activeAdminSubTab === "leads" && (
                    <div className="space-y-6 animate-fade-in" id="leads-manager-panel">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-4 border-b border-white/10">
                        <div>
                          <h2 className="text-xl font-bold text-white tracking-wide">Customer Inquiries Log</h2>
                          <p className="text-xs text-slate-400">Read and process inbound sales scope entries securely.</p>
                        </div>
                        <a
                          href="/api/leads/export/csv"
                          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-all"
                        >
                          <Download className="w-3.5 h-3.5 text-blue-400" /> Export leads as CSV
                        </a>
                      </div>

                      <div className="space-y-4">
                        {leads.map((lead) => (
                          <div
                            key={lead.id}
                            className={`p-5 rounded-[32px] border backdrop-blur-md transition-all ${
                              lead.status === "unread" ? "bg-white/10 border-blue-500/50" : "bg-white/5 border-white/10"
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row justify-between gap-2 border-b border-white/10 pb-3 mb-3">
                              <div>
                                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                                  {lead.name}
                                  {lead.status === "unread" && (
                                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                                  )}
                                </h3>
                                <span className="text-[10px] text-slate-400 font-mono">Submitted {new Date(lead.createdAt).toLocaleString()}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">Status:</span>
                                <select
                                  value={lead.status}
                                  onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value as any, lead.notes)}
                                  className="bg-white/5 border border-white/10 rounded-xl px-2 py-0.5 text-[10px] text-slate-300 focus:outline-none"
                                >
                                  <option value="unread">Unread</option>
                                  <option value="read">Mark Read</option>
                                  <option value="replied">Mark Replied</option>
                                  <option value="archived">Archive Lead</option>
                                </select>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs mb-4">
                              <div>
                                <span className="text-[9px] text-slate-400 uppercase">Contact Email</span>
                                <p className="text-slate-300 font-mono">{lead.email}</p>
                              </div>
                              <div>
                                <span className="text-[9px] text-slate-400 uppercase">Phone</span>
                                <p className="text-slate-300 font-mono">{lead.phone || "Not specified"}</p>
                              </div>
                              <div>
                                <span className="text-[9px] text-slate-400 uppercase">Target Service Scope</span>
                                <p className="text-blue-400 font-semibold">{lead.service}</p>
                              </div>
                            </div>

                            <div className="p-3 bg-white/5 border border-white/10 rounded-2xl text-xs text-slate-300 leading-relaxed mb-4">
                              <span className="text-[9px] text-slate-400 uppercase block mb-1">Message Content</span>
                              {lead.message}
                            </div>

                            {/* Internal Follow up notes */}
                            <div className="space-y-1">
                              <label className="text-[9px] text-slate-400 uppercase block font-semibold">CRM Architectural Notes</label>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  defaultValue={lead.notes || ""}
                                  onBlur={(e) => handleUpdateLeadStatus(lead.id, lead.status, e.target.value)}
                                  className="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1 text-xs text-slate-300 focus:outline-none focus:border-blue-400"
                                  placeholder="Add notes (e.g. Quotation shared. Scheduled callback next Tuesday.)"
                                />
                                <button className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-slate-300 hover:bg-white/10 cursor-pointer">Save</button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SUB PANEL 5: REDIRECTS MANAGER */}
                  {activeAdminSubTab === "redirects" && (
                    <div className="space-y-6 animate-fade-in" id="redirects-manager-panel">
                      <div className="pb-4 border-b border-white/10">
                        <h2 className="text-xl font-bold text-white tracking-wide">301 / 302 Link Redirect Rules</h2>
                        <p className="text-xs text-slate-400">Manage route canonical links to prevent 404 indexing flags.</p>
                      </div>

                      {/* Add rule form */}
                      <div className="p-5 bg-white/5 border border-white/10 rounded-[32px] shadow-md">
                        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">Create New Redirect Rule</h3>
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const form = e.target as HTMLFormElement;
                            const from = (form.elements.namedItem("fromPath") as HTMLInputElement).value;
                            const to = (form.elements.namedItem("toPath") as HTMLInputElement).value;
                            const code = parseInt((form.elements.namedItem("statusCode") as HTMLSelectElement).value);
                            handleCreateRedirect(from, to, code);
                            form.reset();
                          }}
                          className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
                        >
                          <div>
                            <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-1">Old Request URL</label>
                            <input
                              type="text"
                              name="fromPath"
                              required
                              className="w-full bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-400"
                              placeholder="/old-services"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-1">Destination URL</label>
                            <input
                              type="text"
                              name="toPath"
                              required
                              className="w-full bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-400"
                              placeholder="/services"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-1">Status Code</label>
                            <select
                              name="statusCode"
                              className="w-full bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white focus:outline-none"
                            >
                              <option value="301">301 Permanent Redirect</option>
                              <option value="302">302 Temporary Redirect</option>
                            </select>
                          </div>
                          <button
                            type="submit"
                            className="py-2 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)] cursor-pointer"
                          >
                            Activate Rule
                          </button>
                        </form>
                      </div>

                      {/* Rule table list */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 uppercase">Active Redirect Rules Map ({redirects.length})</h4>
                        <div className="border border-white/10 rounded-[32px] overflow-hidden bg-white/5 shadow-lg">
                          <table className="w-full text-left text-xs text-slate-300">
                            <thead className="bg-white/5 text-slate-200 uppercase tracking-wider font-mono text-[9px] border-b border-white/10">
                              <tr>
                                <th className="p-4">Origin Path</th>
                                <th className="p-4">Destination</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Hits Indexed</th>
                                <th className="p-4 text-right">Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {redirects.map((rule) => (
                                <tr key={rule.id} className="border-b border-white/5 hover:bg-white/10">
                                  <td className="p-4 font-mono text-blue-400">{rule.fromPath}</td>
                                  <td className="p-4 font-mono text-slate-200">{rule.toPath}</td>
                                  <td className="p-4 font-mono font-semibold">{rule.statusCode}</td>
                                  <td className="p-4 font-mono">{rule.hits} redirections</td>
                                  <td className="p-4 text-right">
                                    <button
                                      onClick={() => handleDeleteRedirect(rule.id)}
                                      className="p-1.5 text-slate-500 hover:text-red-400 rounded-full hover:bg-white/10"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                    </div>
                  )}

                  {/* SUB PANEL 6: GENERAL CONFIGS & SETTINGS */}
                  {activeAdminSubTab === "settings" && (
                    <div className="space-y-6 animate-fade-in" id="settings-manager-panel">
                      <div className="pb-4 border-b border-white/10">
                        <h2 className="text-xl font-bold text-white tracking-wide">CMS Settings Panel</h2>
                        <p className="text-xs text-slate-400">Configure role permissions, secure cookies, and sitemaps.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-5 bg-white/5 border border-white/10 rounded-[32px] space-y-4 shadow-md">
                          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Active Role Permissions</h3>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-[10px] text-slate-400 uppercase mb-1 font-mono">Set Active CMS Identity</label>
                              <select
                                value={userRole}
                                onChange={(e) => {
                                  setUserRole(e.target.value as any);
                                  logActivity(`Changed identity to ${e.target.value}`);
                                }}
                                className="bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none w-full"
                              >
                                <option value="Admin">Admin (Full write capabilities)</option>
                                <option value="Editor">Editor (Edit posts only)</option>
                                <option value="Author">Author (Submit drafts only)</option>
                              </select>
                            </div>
                            <div className="text-xs text-slate-400 leading-relaxed space-y-1.5 font-mono text-[10px]">
                              <p>• <strong>Admin</strong> has direct DB writing, media pruning, and redirect control.</p>
                              <p>• <strong>Editor</strong> can adjust existing blocks, generate alt attributes, and use Gemini.</p>
                              <p>• <strong>Author</strong> submits text draft revisions for evaluation checks.</p>
                            </div>
                          </div>
                        </div>

                        <div className="p-5 bg-white/5 border border-white/10 rounded-[32px] space-y-4 shadow-md">
                          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Two Factor Authentication (2FA)</h3>
                          <div className="space-y-2 text-xs text-slate-400 leading-relaxed">
                            <div className="flex justify-between items-center bg-white/5 border border-white/10 p-2.5 rounded-xl">
                              <span>Security status:</span>
                              <span className="text-emerald-400 font-bold">● ACTIVE & SECURE</span>
                            </div>
                            <p className="text-[10px] text-slate-400 font-mono">
                              Authentication sequences automatically route through 16-bit authenticator nodes, protecting Metazivo's published logs from automated bruteforce campaigns.
                            </p>
                          </div>
                        </div>

                        <div className="p-5 bg-white/5 border border-white/10 rounded-[32px] space-y-4 shadow-md col-span-1 md:col-span-2">
                          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Global &lt;head&gt; Injection (SEO/Analytics)</h3>
                          <form onSubmit={async (e) => {
                            e.preventDefault();
                            try {
                              const res = await fetch("/api/settings", {
                                method: "PUT",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify(siteSettings || {})
                              });
                              if (res.ok) {
                                setSiteSettings(await res.json());
                                alert("Head tags updated successfully!");
                              } else {
                                alert("Failed to update head tags.");
                              }
                            } catch (error) {
                              alert("Error updating head tags.");
                            }
                          }} className="space-y-4">
                            <div>
                              <label className="block text-[10px] text-slate-400 uppercase mb-2 font-mono">Custom Head Tags (e.g., Google Site Verification, Custom CSS)</label>
                              <textarea
                                value={siteSettings?.customHeadTags || ""}
                                onChange={(e) => setSiteSettings(prev => ({ ...(prev || {}), customHeadTags: e.target.value }))}
                                rows={5}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                                placeholder="&lt;meta name=&quot;google-site-verification&quot; content=&quot;...&quot; /&gt;"
                              />
                              <p className="text-[10px] text-slate-500 mt-2 font-mono">Warning: Raw HTML will be injected into the &lt;head&gt;. Only use trusted meta/link/script tags.</p>
                            </div>
                            <div className="flex justify-end">
                              <button type="submit" className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors">
                                Save Settings
                              </button>
                            </div>
                          </form>
                        </div>

                        <div className="p-5 bg-white/5 border border-white/10 rounded-[32px] space-y-4 shadow-md col-span-1 md:col-span-2">
                          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Update Agency Contact Information</h3>
                          <form onSubmit={async (e) => {
                            e.preventDefault();
                            const form = e.currentTarget;
                            const formData = new FormData(form);
                            const updated = {
                              phone: formData.get("phone") as string,
                              email: formData.get("email") as string,
                              address: formData.get("address") as string,
                            };
                            try {
                              const res = await fetch("/api/contact", {
                                method: "PUT",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify(updated),
                              });
                              if (res.ok) {
                                loadAllData();
                                logActivity("Updated contact info");
                                alert("Contact information updated successfully!");
                              }
                            } catch (err) {
                              console.error(err);
                            }
                          }} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <label className="block text-[10px] text-slate-400 uppercase mb-1 font-mono">Phone Number</label>
                              <input
                                type="text"
                                name="phone"
                                defaultValue={contactInfo?.phone || "+92 328 8518557"}
                                className="bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none w-full"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-slate-400 uppercase mb-1 font-mono">Email Address</label>
                              <input
                                type="email"
                                name="email"
                                defaultValue={displayEmail}
                                className="bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none w-full"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-slate-400 uppercase mb-1 font-mono">HQ Address</label>
                              <input
                                type="text"
                                name="address"
                                defaultValue={contactInfo?.address || "Pakistan"}
                                className="bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none w-full"
                                required
                              />
                            </div>
                            <div className="md:col-span-3 flex justify-end">
                              <button
                                type="submit"
                                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-bold transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] cursor-pointer"
                              >
                                Save Contact Info
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>

                    </div>
                  )}

                  {activeAdminSubTab === "pages" && (
                    <PagesPanel
                      pages={pages}
                      onReload={loadAllData}
                      onLog={logActivity}
                    />
                  )}

                  {activeAdminSubTab === "seo" && (
                    <SeoDashboard
                      blogs={blogs}
                      pages={pages}
                      redirects={redirects}
                      onSaveBlog={(updated) => {
                        setBlogs(prev => prev.map(b => b.id === updated.id ? updated : b));
                        fetch(`/api/posts/${updated.id}`, {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(updated)
                        }).then(res => {
                          if (res.ok) loadAllData();
                        }).catch(err => console.error(err));
                      }}
                      onSavePage={(updated) => {
                        setPages(prev => prev.map(p => p.id === updated.id ? updated : p));
                        fetch(`/api/pages/${updated.id}`, {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(updated)
                        }).then(res => {
                          if (res.ok) loadAllData();
                        }).catch(err => console.error(err));
                      }}
                      onAddRedirect={handleCreateRedirect}
                      onDeleteRedirect={handleDeleteRedirect}
                      logActivity={(act) => logActivity(act)}
                    />
                  )}

                </div>
              </div>
            )}

            </div>
          </React.Suspense>
        </div>
      )}

      {/* -----------------------------------------------------------------------------
          MEDIA SELECTOR MODAL (FOR POST EDITOR)
          ----------------------------------------------------------------------------- */}
      {showMediaSelectorForEditor && (
        <div className="fixed inset-0 z-[60] bg-[#020617]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-[#020617]/90 backdrop-blur-xl border border-white/10 rounded-[32px] p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-white/10">
              <h3 className="text-sm font-bold text-white">Select Cover Image</h3>
              <button
                onClick={() => setShowMediaSelectorForEditor(null)}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Close Library
              </button>
            </div>
            <MediaLibrary
              assets={mediaAssets}
              onUpload={handleUploadAsset}
              onDelete={handleDeleteAsset}
              onSelectAsset={(url, altText) => {
                console.log("Called showMediaSelectorForEditor", url, altText); if (typeof showMediaSelectorForEditor === "function") showMediaSelectorForEditor(url, altText);
                setShowMediaSelectorForEditor(null);
              }}
            />
          </div>
        </div>
      )}

      {/* Premium Floating WhatsApp Action Button */}
      <a
        href={getWhatsAppLink("home")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center justify-center bg-[#25D366] text-white p-3.5 rounded-full shadow-[0_4px_16px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.6)] hover:bg-[#20ba5a] transition-all hover:scale-110 active:scale-95 group cursor-pointer"
        title="Chat with us on WhatsApp"
        id="whatsapp-floating-button"
      >
        {/* Breathing Ring Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-75 pointer-events-none group-hover:opacity-0 transition-opacity" />
        
        {/* Official Premium SVG WhatsApp Icon */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 448 512" 
          className="w-6 h-6 fill-current relative z-10"
        >
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>

        {/* Premium Tooltip */}
        <span className="absolute right-16 bg-slate-900 text-white text-[11px] font-medium py-1.5 px-3 rounded-lg shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap border border-slate-800">
          Chat on WhatsApp
        </span>
      </a>

    </div>
    </>
  );
}
