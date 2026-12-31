import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ThemeClientInit from '@/components/ThemeClientInit';
import ContentProtection from '@/components/ContentProtection';
import NavigationProgress from '@/components/NavigationProgress';
import { getCategories, getSettings } from '@/lib/data';
import { formatFullDate } from '@/lib/format';
import { resolveThemeConfig } from '@/lib/themes';

export const metadata = {
  metadataBase: new URL('https://jahedulislamhridoy.com'),
  title: {
    default: 'Jahedul Islam Hridoy — Official Website (জাহিদুল ইসলাম হৃদয়)',
    template: '%s | Jahedul Islam Hridoy',
  },
  description:
    'Official website of Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) — Digital Creator, Founder & Chief Editor, and CSE Student at BGC Trust University Bangladesh. Read articles, news, and updates at jahedulislamhridoy.com.',
  keywords: [
    'Jahedul Islam Hridoy',
    'জাহিদুল ইসলাম হৃদয়',
    'jahedulislamhridoy',
    'jahedulislamhridoy.com',
    'Jahedul Islam Hridoy Bangladesh',
    'Jahedul Islam Hridoy BGC Trust University',
    'h4idoy',
  ],
  authors: [{ name: 'Jahedul Islam Hridoy', url: 'https://jahedulislamhridoy.com/about' }],
  creator: 'Jahedul Islam Hridoy',
  publisher: 'Jahedul Islam Hridoy',
  alternates: {
    canonical: 'https://jahedulislamhridoy.com',
  },
  openGraph: {
    type: 'website',
    url: 'https://jahedulislamhridoy.com',
    siteName: 'Jahedul Islam Hridoy',
    title: 'Jahedul Islam Hridoy — Official Website (জাহিদুল ইসলাম হৃদয়)',
    description:
      'Official website of Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) — Digital Creator, CSE Student, and Independent Publisher from Bangladesh.',
    images: [
      {
        url: 'https://jahedulislamhridoy.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Jahedul Islam Hridoy — Official Website (জাহিদুল ইসলাম হৃদয়)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jahedul Islam Hridoy — Official Website (জাহিদুল ইসলাম হৃদয়)',
    description:
      'Official website of Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) — Official Website & Digital Portal.',
    images: ['https://jahedulislamhridoy.com/opengraph-image'],
  },
};

export const revalidate = 60;

export default async function RootLayout({ children }) {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);
  const formattedDate = formatFullDate(new Date());
  const theme = resolveThemeConfig(settings);

  const baseUrl = `https://${(settings?.domain || 'jahedulislamhridoy.com').replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  const avatarUrl = settings?.founderAvatar
    ? settings.founderAvatar.startsWith('http')
      ? settings.founderAvatar
      : `${baseUrl}${settings.founderAvatar}`
    : undefined;

  const sameAs = [
    settings?.facebookUrl,
    settings?.twitterUrl,
    settings?.youtubeUrl,
    settings?.instagramUrl,
  ].filter(
    (u) =>
      u &&
      ![
        'https://facebook.com',
        'https://x.com',
        'https://youtube.com',
        'https://instagram.com',
      ].includes(u.trim().replace(/\/+$/, ''))
  );

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Jahedul Islam Hridoy',
      alternateName: ['জাহিদুল ইসলাম হৃদয়', 'jahedulislamhridoy.com'],
      url: baseUrl,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${baseUrl}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: settings?.founderName || 'Jahedul Islam Hridoy',
      alternateName: ['জাহিদুল ইসলাম হৃদয়', 'h4idoy'],
      url: baseUrl,
      image: avatarUrl,
      jobTitle: settings?.founderRole || 'Founder, Chief Editor & Digital Creator',
      description:
        settings?.founderBio ||
        'Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়) is a Digital Creator, Founder & Chief Editor, and CSE undergraduate at BGC Trust University Bangladesh.',
      ...(settings?.founderLocation?.trim()
        ? {
            homeLocation: {
              '@type': 'Place',
              name: settings.founderLocation.trim(),
            },
          }
        : {}),
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'BGC Trust University Bangladesh',
      },
      knowsAbout: [
        'Web Development',
        'Social Media Security',
        'DMCA Content Protection',
        'Digital Publishing',
        'Next.js & Cloud Deployment',
      ],
      sameAs,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who is Jahedul Islam Hridoy (জাহিদুল ইসলাম হৃদয়)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Jahedul Islam Hridoy is a verified Digital Creator (26K+ followers), CSE student at BGC Trust University Bangladesh, independent publisher at jahedulislamhridoy.com, and specialist in web development, DMCA protection, and social media security support.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where can I verify work proof, custom tools, and news reports?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Verified takedown proofs and projects are published at jahedulislamhridoy.com/portfolio and independent news articles are available at jahedulislamhridoy.com/news.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I contact Jahedul Islam Hridoy directly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can submit a direct case inquiry at jahedulislamhridoy.com/contact, email contact@jahedulislamhridoy.com, or message via facebook.com/h4idoy.',
          },
        },
      ],
    },
  ];

  const initScript = `(function(){try{var s=localStorage.getItem('jiht-color-mode')||'${theme.darkModeDefault}';var d=s==='dark'||(s==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

  return (
    <html
      lang="en"
      data-theme-preset={theme.preset}
      data-card-style={theme.cardStyle}
      style={{
        '--accent': theme.accent,
        '--accent-dark': theme.accentDark,
      }}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Hind+Siliguri:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,500..800;1,6..72,500..700&family=Noto+Serif+Bengali:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta
          name="copyright"
          content={`© ${new Date().getFullYear()} Jahedul Islam Hridoy (jahedulislamhridoy.com). All Rights Reserved. DMCA Protected.`}
        />
        <meta name="rights" content="All content protected under DMCA and Bangladesh Copyright Act" />
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
        <script src="https://images.dmca.com/Badges/DMCABadgeHelper.min.js" async />
      </head>
      <body className="font-sans bg-[var(--page-bg)] text-slate-900 dark:bg-[#090D16] dark:text-slate-100 antialiased min-h-screen flex flex-col overflow-x-clip transition-colors duration-200 select-none">
        <NavigationProgress />
        <ThemeClientInit defaultMode={theme.darkModeDefault} />
        <ContentProtection siteName={settings?.siteName || 'Jahedul Islam Hridoy'} />
        {(settings?.watermarkMode || 'background') !== 'off' &&
          (settings?.watermarkMode === 'background' || (settings?.watermarkMode || 'background') === 'both') &&
          (settings?.watermarkUrl || '/watermark.jpg') && (
            <>
              <div
                id="site-fixed-watermark"
                aria-hidden="true"
                className="site-watermark-fixed"
              >
                <img
                  src={settings?.watermarkUrl || '/watermark.jpg'}
                  alt=""
                  draggable={false}
                  decoding="async"
                  style={{
                    opacity: Math.min(Number(settings?.watermarkOpacity ?? 0.08), 0.12),
                    width: 'min(72vw, 520px)',
                    height: 'min(72vw, 520px)',
                  }}
                  className="shrink-0 rounded-full object-cover select-none pointer-events-none"
                />
              </div>
              <script
                dangerouslySetInnerHTML={{
                  __html: `(function(){try{var el=document.getElementById('site-fixed-watermark');if(!el)return;var lastW=window.innerWidth;var lock=function(){el.style.height=window.innerHeight+'px';};lock();window.addEventListener('resize',function(){if(Math.abs(window.innerWidth-lastW)>2){lastW=window.innerWidth;lock();}},{passive:true});window.addEventListener('orientationchange',function(){setTimeout(function(){lastW=window.innerWidth;lock();},250);},{passive:true});}catch(e){}})();`,
                }}
              />
            </>
          )}
        <SiteHeader
          settings={settings}
          formattedDate={formattedDate}
          theme={theme}
          categories={categories}
        />
        <main className="flex-1 w-full">{children}</main>
        <SiteFooter settings={settings} theme={theme} categories={categories} />
      </body>
    </html>
  );
}
