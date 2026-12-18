import React from 'react';
import {
  Activity,
  Aperture,
  Award,
  BarChart2,
  BarChart3,
  BookOpen,
  Bookmark,
  Box,
  Briefcase,
  Building2,
  Calendar,
  CalendarDays,
  Camera,
  Clapperboard,
  ClipboardCheck,
  Clock,
  Code2,
  Coffee,
  Compass,
  Cpu,
  Edit3,
  Eye,
  Facebook,
  FileText,
  Film,
  Gauge,
  GitMerge,
  Globe,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Image,
  Instagram,
  Layers,
  Layout,
  LayoutGrid,
  Lightbulb,
  LineChart,
  Link2,
  Linkedin,
  ListChecks,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Microscope,
  Monitor,
  MousePointerClick,
  Music2,
  PackageCheck,
  Palette,
  PenTool,
  PlayCircle,
  RefreshCw,
  Rocket,
  Search,
  Settings,
  Share2,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  Sparkles,
  Sprout,
  Sun,
  Target,
  TrendingUp,
  Twitter,
  UserPlus,
  Video,
  Youtube,
  Zap,
} from 'lucide-react';
import type { SiteSettings } from '../types/cms';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  Aperture,
  Award,
  BarChart2,
  BarChart3,
  BookOpen,
  Bookmark,
  Box,
  Briefcase,
  Building2,
  Calendar,
  CalendarDays,
  Camera,
  Clapperboard,
  ClipboardCheck,
  Clock,
  Code2,
  Coffee,
  Compass,
  Cpu,
  Edit3,
  Eye,
  Facebook,
  FileText,
  Film,
  Gauge,
  GitMerge,
  Globe,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Image,
  Instagram,
  Layers,
  Layout,
  LayoutGrid,
  Lightbulb,
  LineChart,
  Link2,
  Linkedin,
  ListChecks,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Microscope,
  Monitor,
  MousePointerClick,
  Music2,
  PackageCheck,
  Palette,
  PenTool,
  PlayCircle,
  RefreshCw,
  Rocket,
  Search,
  Settings,
  Share2,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  Sparkles,
  Sprout,
  Sun,
  Target,
  TrendingUp,
  Twitter,
  UserPlus,
  Video,
  Youtube,
  Zap,
};

export function DynamicIcon({
  name,
  customUrl,
  className = 'w-5 h-5',
}: {
  name?: string;
  customUrl?: string;
  className?: string;
}) {
  if (customUrl) {
    return (
      <img
        src={customUrl}
        alt=""
        referrerPolicy="no-referrer"
        className={`${className} object-contain`}
      />
    );
  }
  const IconComp = (name && ICON_MAP[name]) || Sparkles;
  return <IconComp className={className} aria-hidden="true" />;
}

export function S2XLogo({
  settings,
  variant = 'primary',
}: {
  settings: SiteSettings;
  variant?: 'primary' | 'footer';
}) {
  const customUrl = variant === 'footer' ? settings.footerLogoUrl || settings.altLogoUrl : settings.primaryLogoUrl;
  const isLightText = variant === 'footer';

  if (customUrl) {
    return (
      <img
        src={customUrl}
        alt={settings.brandName || 'S2X Media'}
        referrerPolicy="no-referrer"
        style={{
          width: `${settings.logoWidth || 148}px`,
          height: `${settings.logoHeight || 36}px`,
        }}
        className="object-contain object-left"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          fill={isLightText ? '#FAF9F6' : '#171717'}
        />
        <path
          d="M10.5 23.5L16.5 12.5H20.5L14.5 23.5H10.5Z"
          fill="#B58A3A"
        />
        <path
          d="M17 23.5L23 12.5H26.5L20.5 23.5H17Z"
          fill={isLightText ? '#171717' : '#FFFFFF'}
        />
      </svg>
      <span
        className={`text-lg font-bold tracking-tight ${
          isLightText ? 'text-[#FAF9F6]' : 'text-[#171717]'
        }`}
      >
        {settings.brandName || 'S2X Media'}
      </span>
    </span>
  );
}
