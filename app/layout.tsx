import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from "../components/ui/toaster"
import { Toaster as Sonner } from "../components/ui/sonner"
import { TooltipProvider } from "../components/ui/tooltip"
import { InquiryFormProvider } from "../contexts/InquiryFormContext"
import { CategoryLabelsProvider } from "../contexts/CategoryLabelsContext"
import ConditionalLayout from "../components/ConditionalLayout"
import { SITE_NAME, SITE_DESCRIPTION, SITE_TAGLINE, LOGO_SRC } from "../lib/branding"

export const metadata: Metadata = {
  title: `${SITE_NAME} | ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  icons: {
    icon: LOGO_SRC,
    apple: LOGO_SRC,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Great+Vibes&family=Manrope:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="font-body bg-cream text-foreground antialiased"
        suppressHydrationWarning
      >
        <TooltipProvider>
          <CategoryLabelsProvider>
            <InquiryFormProvider>
              <ConditionalLayout>
                {children}
              </ConditionalLayout>
              <Toaster />
              <Sonner />
            </InquiryFormProvider>
          </CategoryLabelsProvider>
        </TooltipProvider>
      </body>
    </html>
  )
}
