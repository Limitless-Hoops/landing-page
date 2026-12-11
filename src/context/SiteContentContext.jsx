import { createContext, useContext, useState, useEffect } from 'react';
import { company, brandAssetUrl } from '@lh/ui/brand';
import { sanitizeUrl, toUpperTitle, capitalizeFirst } from '@lh/ui/utils';
import { api } from '../services/api';

const SiteContentContext = createContext(null);

const FALLBACK_AVATAR_URL = brandAssetUrl(company, 'mark-black', 'svg');

const DEFAULT_SITE_CONTENT = {
  hero_title: `${company.motto}.`,
  hero_subtitle:
    'Elite basketball training, management, and community designed to pump your adrenaline and drive results.',
  hero_background_image:
    'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1920&q=80',
  video_section_title: 'THE LIMITLESS VISION',
  video_section_subtitle: 'Experience the hype. Feel the drive.',
  youtube_video_url: 'https://youtu.be/UDwC2c-b7KA?si=I77CUSjDmFpRpcHS',
  social_youtube: 'https://www.youtube.com/@LimitlessHoops',
  social_facebook: 'https://www.facebook.com/limitlesshoops/',
  social_instagram: 'https://www.instagram.com',
  social_twitter: 'https://www.x.com',
  social_tiktok: 'https://www.tiktok.com',
  about_text: `Limitless Hoops is dedicated to fostering the next generation of basketball stars. We are a premium, high-intensity training hub built on passion, discipline, and absolute excellence.\n\nWhether you're grinding in the offseason or aiming for the pros, our world-class facilities and adrenaline-pumping environment are designed to extract your maximum potential. It's not just training; it's a physical and competitive revolution.`,
  about_image_url:
    'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80',
  reviews_title: 'TESTIMONIALS',
  reviews_subtitle: 'Real feedback from players, parents, and coaches who elevated their game.',
  services_title: 'WHAT WE OFFER',
  services_subtitle: `${company.motto}.`,
};

const DEFAULT_SERVICES = [];

const DEFAULT_REVIEWS = [
  {
    id: 'default-1',
    author: 'Marcus Thompson',
    role: 'Player',
    rating: 5,
    category: 'Training',
    text: 'Limitless Hoops completely changed my game. The intensity and the environment pushed me harder than I ever thought possible. The trainers analyze your mechanics down to the millimeter.',
    date: '2026-05-15',
    is_featured: true,
  },
  {
    id: 'default-2',
    author: 'Sarah Lin',
    role: 'Player',
    rating: 5,
    category: 'Training',
    text: "The energy in the gym is unmatched. It's not just a workout; it's a battle every single day. If you want to play at the next level, this is where you go.",
    date: '2026-04-22',
    is_featured: true,
  },
  {
    id: 'default-3',
    author: 'David Vance',
    role: 'Parent',
    rating: 5,
    category: 'Camps',
    text: 'My son attended the summer elite camp and his confidence skyrocketed. The coaches are highly professional and they maintain an amazing high-energy atmosphere.',
    date: '2026-05-01',
    is_featured: false,
  },
  {
    id: 'default-4',
    author: 'Elena Rostova',
    role: 'Coach',
    rating: 4,
    category: 'Facility',
    text: 'The facility is state-of-the-art. Noah and the team have put together a premium training space. Highly recommend booking team court times here.',
    date: '2026-03-10',
    is_featured: false,
  },
  {
    id: 'default-5',
    author: 'Robert Sterling',
    role: 'Parent',
    rating: 5,
    category: 'Training',
    text: 'Elite program with visible results. My daughter has improved her shooting percentage by 15% after just 6 weeks of targeted training sessions.',
    date: '2026-05-20',
    is_featured: false,
  },
  {
    id: 'default-6',
    author: 'Jordan Miles',
    role: 'Player',
    rating: 4,
    category: 'Camps',
    text: 'Great camps, met a lot of elite players. The scrimmages are very competitive and the drills are directly applicable to game situations.',
    date: '2026-04-05',
    is_featured: false,
  },
];

const DEFAULT_STAFF = [];
const DEFAULT_LEGAL = [];

const getBackendOrigin = () => {
  let apiBase = '';
  if (import.meta.env && import.meta.env.VITE_API_URL) {
    apiBase = import.meta.env.VITE_API_URL;
  }
  if (typeof window !== 'undefined') {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      apiBase = 'http://localhost:8080/api/v1';
    }
  }
  if (!apiBase) {
    apiBase = 'https://api.limitlesshoops.dev/api/v1';
  }
  return apiBase.replace('/api/v1', '');
};

const formatAvatarUrl = (url) => {
  if (!url || url === FALLBACK_AVATAR_URL) {
    return FALLBACK_AVATAR_URL;
  }
  const sanitized = sanitizeUrl(url);
  if (sanitized.startsWith('/')) {
    return `${getBackendOrigin()}${sanitized}`;
  }
  return sanitized;
};

const formatStaff = (list) => {
  if (!list) return [];
  return list.map((item) => ({
    ...item,
    name: capitalizeFirst(item.name),
    role: capitalizeFirst(item.role),
    avatar: formatAvatarUrl(item.avatar),
    shortDesc: capitalizeFirst(item.shortDesc),
    longDesc: capitalizeFirst(item.longDesc),
  }));
};

const formatSiteContent = (content) => {
  if (!content) return {};
  const formatted = { ...content };
  const titleKeys = ['hero_title', 'video_section_title', 'reviews_title', 'services_title'];
  const textKeys = [
    'hero_subtitle',
    'video_section_subtitle',
    'about_text',
    'services_subtitle',
    'reviews_subtitle',
  ];
  const urlKeys = [
    'hero_background_image',
    'about_image_url',
    'youtube_video_url',
    'social_youtube',
    'social_facebook',
    'social_instagram',
    'social_twitter',
    'social_tiktok',
  ];

  titleKeys.forEach((k) => {
    if (formatted[k]) formatted[k] = toUpperTitle(formatted[k]);
  });
  textKeys.forEach((k) => {
    if (formatted[k]) formatted[k] = capitalizeFirst(formatted[k]);
  });
  urlKeys.forEach((k) => {
    if (formatted[k]) formatted[k] = sanitizeUrl(formatted[k]);
  });

  if (formatted.featured_employees) {
    formatted.featured_employees = formatStaff(formatted.featured_employees);
  }

  return formatted;
};

const formatServices = (list) => {
  if (!list) return [];
  return list.map((item) => ({
    ...item,
    title: toUpperTitle(item.title),
    summary: capitalizeFirst(item.summary),
    description: capitalizeFirst(item.description),
  }));
};

const formatLegal = (list) => {
  if (!list) return [];
  return list.map((item) => ({
    ...item,
    title: toUpperTitle(item.title),
    description: capitalizeFirst(item.description),
  }));
};

const formatReviews = (list) => {
  if (!list) return [];
  return list.map((item) => ({
    ...item,
    text: capitalizeFirst(item.text),
  }));
};

export function SiteContentProvider({ children }) {
  const [siteContent, setSiteContent] = useState(DEFAULT_SITE_CONTENT);
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [featuredReviews, setFeaturedReviews] = useState(
    DEFAULT_REVIEWS.filter((r) => r.is_featured),
  );
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [legal, setLegal] = useState(DEFAULT_LEGAL);
  const [staff, setStaff] = useState(DEFAULT_STAFF);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [contentRes, reviewsRes, featuredRes, servicesRes, legalRes, staffRes] =
          await Promise.allSettled([
            api.getSiteContent(),
            api.getReviews(),
            api.getFeaturedReviews(),
            api.getServices(),
            api.getLegal(),
            api.getLandingStaff(),
          ]);

        if (contentRes.status === 'fulfilled') {
          const rawContent = contentRes.value || {};
          if (rawContent.featured_employees) {
            rawContent.featured_employees = rawContent.featured_employees.map((s) => ({
              id: s.id,
              name: `${s.first_name} ${s.last_name}`,
              role: s.headline || s.role,
              avatar: s.avatar_url || FALLBACK_AVATAR_URL,
              shortDesc: s.bio || '',
            }));
          }
          setSiteContent((prev) => ({ ...prev, ...rawContent }));
        }

        if (reviewsRes.status === 'fulfilled' && reviewsRes.value) {
          const mappedReviews = reviewsRes.value.map((r) => ({
            id: r.id,
            author: r.full_name || 'Anonymous',
            role: r.role,
            rating: r.rating,
            category: r.review_type,
            text: r.review_text,
            date: r.created_at,
            is_featured: r.is_featured,
          }));
          setReviews(mappedReviews);
        }

        if (featuredRes.status === 'fulfilled' && featuredRes.value) {
          const mappedFeatured = featuredRes.value.map((r) => ({
            id: r.id,
            author: r.full_name || 'Anonymous',
            role: r.role,
            rating: r.rating,
            category: r.review_type,
            text: r.review_text,
            date: r.created_at,
            is_featured: r.is_featured,
          }));
          setFeaturedReviews(mappedFeatured);
        }

        if (servicesRes.status === 'fulfilled' && servicesRes.value) {
          setServices(servicesRes.value);
        }

        if (legalRes.status === 'fulfilled' && legalRes.value) {
          setLegal(legalRes.value);
        }

        if (staffRes.status === 'fulfilled' && staffRes.value) {
          const mappedStaff = staffRes.value.map((s) => ({
            id: s.id,
            name: `${s.first_name} ${s.last_name}`,
            role: s.headline || s.role,
            avatar: s.avatar_url || FALLBACK_AVATAR_URL,
            shortDesc: s.bio || '',
          }));
          setStaff(mappedStaff);
        }
      } catch (err) {
        console.error('Error loading dynamic landing page content:', err);
        setError(err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <SiteContentContext.Provider
      value={{
        siteContent: formatSiteContent(siteContent),
        reviews: formatReviews(reviews),
        featuredReviews: formatReviews(featuredReviews),
        services: formatServices(services),
        legal: formatLegal(legal),
        staff: formatStaff(staff),
        isLoading,
        error,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error('useSiteContent must be used within a SiteContentProvider');
  }
  return context;
}
