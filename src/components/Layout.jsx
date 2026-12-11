import { Link, useLocation } from 'react-router-dom';
import { Footer, Navbar } from '@lh/ui';
import { useSiteContent } from '../context/SiteContentContext';

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Staff', href: '/staff' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Services', href: '/services' },
  { label: 'Legal', href: '/legal' },
];

const FOOTER_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Staff', href: '/staff' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Services', href: '/services' },
  { label: 'Legal & Privacy', href: '/legal' },
];

const renderRouterLink = ({ href, children, ...props }) => (
  <Link to={href} {...props}>
    {children}
  </Link>
);

function ExternalActions({ size = 'sm' }) {
  const textClass =
    size === 'lg'
      ? 'text-2xl font-extrabold uppercase tracking-wider text-white hover:text-primary transition-colors'
      : 'text-sm font-extrabold uppercase tracking-wider text-white hover:text-primary transition-colors';

  return (
    <div className="flex items-center gap-2">
      <a
        href="https://app.limitlesshoops.dev"
        target="_blank"
        rel="noopener noreferrer"
        className={textClass}
      >
        User Site
      </a>
      <span className="text-white/30 font-light" aria-hidden="true">
        |
      </span>
      <a
        href="https://forums.limitlesshoops.dev"
        target="_blank"
        rel="noopener noreferrer"
        className={textClass}
      >
        Forums
      </a>
    </div>
  );
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const { siteContent } = useSiteContent();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground pt-20">
      <Navbar
        position="fixed"
        logoHref="/"
        logoVariant="mark"
        logoWordmark="LIMITLESS HOOPS"
        logoHoverAccent
        links={NAV_LINKS}
        activePath={pathname}
        actions={<ExternalActions size="sm" />}
        mobileActions={<ExternalActions size="lg" />}
        renderLink={renderRouterLink}
      />

      <main className="flex-1">{children}</main>

      <Footer
        logoVariant="mark"
        logoWordmark="LIMITLESS HOOPS"
        logoHoverAccent
        showMotto={false}
        scrollToTopOnLogoClick
        links={FOOTER_LINKS}
        socials={{
          youtube: siteContent.social_youtube,
          facebook: siteContent.social_facebook,
          instagram: siteContent.social_instagram,
          twitter: siteContent.social_twitter,
          tiktok: siteContent.social_tiktok,
        }}
        renderLink={renderRouterLink}
      />
    </div>
  );
}
