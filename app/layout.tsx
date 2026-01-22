import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sorvx",
  description:
    "Sorvx offers cutting-edge AI solutions for enthusiasts, featuring our flagship product Sorvx AI Chat.",
  icons: {
    icon: "/images/logo.png",
  },
  generator: 'sagarb.com',
  other: {
    'google-adsense-account': 'ca-pub-3144437923592184',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/logo.ico" type="image/x-icon" />
        <link rel="shortcut icon" href="/images/logo.ico" type="image/x-icon" />
        <meta name="theme-color" content="#0a0a23" />
        <meta property="og:title" content="Sorvx Search" />
        <meta property="og:description" content="Sorvx offers cutting-edge AI solutions for enthusiasts, featuring our flagship product Sorvx AI Chat." />
        <meta property="og:image" content="/images/logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.sorvx.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sorvx Search" />
        <meta name="twitter:description" content="Sorvx offers cutting-edge AI solutions for enthusiasts, featuring our flagship product Sorvx AI Chat." />
        <meta name="twitter:image" content="/images/logo.png" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3144437923592184"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{
          \"@context\": \"https://schema.org\",
          \"@type\": \"Organization\",
          \"name\": \"Sorvx\",
          \"url\": \"https://www.sorvx.com\",
          \"logo\": \"https://www.sorvx.com/images/logo.png\",
          \"sameAs\": [
            \"https://www.facebook.com/sorvxai\",
            \"https://twitter.com/sorvxai\"
          ]
        }` }} />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
