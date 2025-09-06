import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import { getMessages } from 'next-intl/server';
import { ThemeProvider } from "@/components/theme-provider";
import "../globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ProSoft Agency - Professional Software Development Services",
  description: "Transform your business with professional web and mobile app development. We create powerful digital solutions that drive growth and deliver exceptional user experiences.",
  keywords: "web development, mobile app development, software development, e-commerce solutions, SEO, digital marketing, UI/UX design, cloud solutions",
  authors: [{ name: "ProSoft Agency" }],
  creator: "ProSoft Agency",
  publisher: "ProSoft Agency",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prosoft.agency",
    title: "ProSoft Agency - Professional Software Development Services",
    description: "Transform your business with professional web and mobile app development. We create powerful digital solutions that drive growth and deliver exceptional user experiences.",
    siteName: "ProSoft Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "ProSoft Agency - Professional Software Development Services",
    description: "Transform your business with professional web and mobile app development. We create powerful digital solutions that drive growth and deliver exceptional user experiences.",
    creator: "@prosoftagency",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <NextIntlClientProvider locale={locale} messages={await getMessages({locale})}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
