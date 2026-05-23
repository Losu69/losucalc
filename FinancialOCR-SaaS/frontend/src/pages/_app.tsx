import React, { ReactNode } from 'react'
import Head from 'next/head'
import '@styles/globals.css'

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <Head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Financial OCR SaaS - AI-powered financial table extraction" />
        <title>Financial OCR SaaS</title>
      </Head>
      <body>
        {children}
      </body>
    </html>
  )
}
