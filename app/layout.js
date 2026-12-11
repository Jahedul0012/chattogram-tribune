import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ThemeClientInit from '@/components/ThemeClientInit';
import { getCategories, getSettings } from '@/lib/data';
import { formatFullDate } from '@/lib/format';
import { resolveThemeConfig } from '@/lib/themes';

export const metadata = {
  title: {
    default: 'Jahedul Islam Hridoy Tribune — Voice of the Port City',
    template: '%s | Jahedul Islam Hridoy Tribune',
  },
  description:
    'Jahedul Islam Hridoy Tribune is an independent English-language news portal covering Chattogram, the Bay of Bengal port economy, coastal Bangladesh, national affairs, sports, opinion, and world news.',
};

export const dynamic = 'force-dynamic';

export default async function RootLayout({ children }) {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);
  const formattedDate = formatFullDate(new Date());
  const theme = resolveThemeConfig(settings);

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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,500..800;1,6..72,500..700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="font-sans bg-[var(--page-bg)] text-slate-900 dark:bg-[#090D16] dark:text-slate-100 antialiased min-h-screen flex flex-col overflow-x-hidden transition-colors duration-200">
        <ThemeClientInit defaultMode={theme.darkModeDefault} />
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
