import { GoogleTagManager } from '@next/third-parties/google'

export default function GTMProvider() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID

  if (!gtmId) {
    console.warn('GTM ID not found in environment variables')
    return null
  }

  return <GoogleTagManager gtmId={gtmId} />
}