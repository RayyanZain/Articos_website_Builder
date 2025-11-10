import './globals.css'
import { Manrope, Inter } from 'next/font/google'
import { Suspense } from 'react'
import Script from 'next/script'
import VWOLoader from './components/VWOLoader'
import PostHogProvider, { PostHogPageView } from './providers/PostHogProvider'
import GTMProvider from './providers/GoogleTagManager'
import MixpanelProvider, { MixpanelPageView } from './providers/MixpanelProvider'

const manrope = Manrope({ 
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: 'Build with evidence, not hope',
  description: 'Articos is the AI-first user testing and research platform that delivers human-like insights in 30 minutes - powered by virtual users. No recruitment, no delays.',
  metadataBase: new URL('https://articos.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/title.png',
  },
  openGraph: {
    title: 'Build with evidence, not hope',
    description: 'Articos is the AI-first user testing and research platform that delivers human-like insights in 30 minutes - powered by virtual users. No recruitment, no delays.',
    url: 'https://articos.com',
    siteName: 'Articos',
    images: [
      {
        url: '/og-img.png',
        width: 1200,
        height: 630,
        alt: 'Articos - Build with evidence, not hope',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Build with evidence, not hope',
    description: 'Articos is the AI-first user testing and research platform that delivers human-like insights in 30 minutes - powered by virtual users. No recruitment, no delays.',
    images: ['/og-img.png'],
    creator: '@articos',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '',
    yandex: '',
    yahoo: '',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://articos.com/#organization',
        name: 'Articos',
        url: 'https://articos.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://articos.com/full-white.png',
          width: 1200,
          height: 630
        },
        image: 'https://articos.com/og-img.png',
        sameAs: [
          'https://twitter.com/articos',
          'https://www.linkedin.com/company/articos',
          'https://www.instagram.com/articos'
        ],
        description: 'Articos is the AI-first user testing and research platform that delivers human-like insights in 30 minutes - powered by virtual users.',
        foundingDate: '2024',
        slogan: 'Build with evidence, not hope',
        email: 'hello@articos.com',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          availableLanguage: ['English']
        }
      },
      {
        '@type': 'WebSite',
        '@id': 'https://articos.com/#website',
        url: 'https://articos.com',
        name: 'Articos',
        description: 'AI-first user testing and research platform delivering human-like insights in 30 minutes',
        publisher: {
          '@id': 'https://articos.com/#organization'
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://articos.com/?s={search_term_string}'
          },
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'WebPage',
        '@id': 'https://articos.com/#webpage',
        url: 'https://articos.com',
        name: 'Articos - Build with evidence, not hope',
        isPartOf: {
          '@id': 'https://articos.com/#website'
        },
        about: {
          '@id': 'https://articos.com/#organization'
        },
        description: 'Articos is the AI-first user testing and research platform that delivers human-like insights in 30 minutes - powered by virtual users. No recruitment, no delays.',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: 'https://articos.com/og-img.png'
        }
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://articos.com/#software',
        name: 'Articos Platform',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web-based',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          description: 'Join waitlist for early access'
        },
        description: 'AI-powered user testing and research platform',
        screenshot: 'https://articos.com/og-img.png',
        featureList: [
          'Virtual user testing',
          'AI-powered insights',
          '30-minute results',
          'No recruitment needed',
          'Human-like feedback'
        ],
        provider: {
          '@id': 'https://articos.com/#organization'
        }
      },
      {
        '@type': 'Product',
        '@id': 'https://articos.com/#product',
        name: 'Articos AI User Testing',
        description: 'Revolutionary AI-first user testing platform that delivers actionable insights in 30 minutes',
        brand: {
          '@id': 'https://articos.com/#organization'
        },
        offers: {
          '@type': 'Offer',
          url: 'https://articos.com',
          availability: 'https://schema.org/PreOrder',
          price: '0',
          priceCurrency: 'USD',
          priceValidUntil: '2025-12-31',
          description: 'Join the waitlist for early access'
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          bestRating: '5',
          worstRating: '1',
          ratingCount: '150',
          reviewCount: '45'
        }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://articos.com/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Articos?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Articos is an AI-first user testing and research platform that delivers human-like insights in just 30 minutes using virtual users, eliminating the need for traditional recruitment.'
            }
          },
          {
            '@type': 'Question',
            name: 'How fast can I get user testing results?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Articos delivers comprehensive user testing insights in just 30 minutes, compared to days or weeks with traditional methods.'
            }
          },
          {
            '@type': 'Question',
            name: 'Do I need to recruit real users?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No recruitment is needed. Articos uses advanced AI-powered virtual users that provide human-like insights without the delays and costs of traditional user recruitment.'
            }
          }
        ]
      }
    ]
  }

  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`} style={{ backgroundColor: '#161616' }} suppressHydrationWarning>
      <head>
        <Script
          id="json-ld-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </head>
      <body className="antialiased min-h-screen font-manrope" style={{ backgroundColor: '#161616', minHeight: '100vh' }} suppressHydrationWarning>
        <VWOLoader />
        <GTMProvider />
        <PostHogProvider>
          <MixpanelProvider>
            <Suspense fallback={null}>
              <PostHogPageView />
              <MixpanelPageView />
            </Suspense>
            {children}
          </MixpanelProvider>
        </PostHogProvider>
      </body>
    </html>
  )
}


