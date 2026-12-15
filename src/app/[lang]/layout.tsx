import type { Metadata } from "next";
import { ThemeProvider } from "@/components/contexts/theme-provider";
import { Navbar } from "@/components/navbar";
import { Space_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { getDictionary } from "@/lib/dictionaries";
import { ClientDictionary } from "@/components/contexts/dictionary-provider";
import { locales } from "@/lib/locale";
import "@/styles/globals.css";
import 'katex/dist/katex.min.css';

type LayoutProps = { params: Promise<{ lang: string }> };

const sansFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
  weight: "400",
});

const monoFont = Space_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  weight: "400",
});

export async function generateMetadata(params: LayoutProps): Promise<Metadata> {
  const { lang } = await params.params;
  const locale = locales.find((supportedLocale) => supportedLocale === lang);
  if (!locale) notFound();
  const dict = await getDictionary(locale);
  return {
    title: dict.metadata.title,
    metadataBase: new URL("https://ariadocs.vercel.app/"),
    description: dict.metadata.description,
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<
  {
    children: React.ReactNode;
  } & LayoutProps
>) {
  const { lang } = await params;
  const locale = locales.find((supportedLocale) => supportedLocale === lang);
  if (!locale) notFound();
  const dict = await getDictionary(locale);
  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${sansFont.variable} ${monoFont.variable} font-regular antialiased tracking-wide`}
        suppressHydrationWarning
      >
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {`(() => {
let theme = "system";
try {
  const savedTheme = window.localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
    theme = savedTheme;
  }
} catch {
  theme = "system";
}
const resolvedTheme =
  theme === "system"
    ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    : theme;
document.documentElement.classList.add(resolvedTheme);
document.documentElement.style.colorScheme = resolvedTheme;
})();`}
        </Script>
        <ClientDictionary dict={dict}>
          <ThemeProvider>
            <Navbar dict={dict} />
            <main className="sm:container mx-auto w-[90vw] h-auto scroll-smooth">
              {children}
            </main>
            <Footer dict={dict} />
          </ThemeProvider>
        </ClientDictionary>
      </body>
    </html>
  );
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}
