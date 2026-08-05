import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'kennyg-cleaning-site-jik3eeh2',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_FHK-Flivunfdm43RsBe5sJSN_83LNshy',
  authRequired: false,
  auth: { mode: 'managed' },
})
