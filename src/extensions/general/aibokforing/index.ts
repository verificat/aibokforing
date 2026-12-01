import type { Extension } from '@/lib/extensions/types'
import { registerBrandingService } from '@/lib/branding/service'

// Register the whitelabel branding values immediately when this extension is loaded.
// Edit the values below to match your brand. Any field omitted falls back to the
// gnubok default (and to whatever you've set via env vars). See WHITELABEL.md.
registerBrandingService({
  appName: 'AI Bokföring',
  appDescription: 'Bokföring & redovisning med AI',
  legalEntity: 'Verificat Veritas AB',
  supportEmail: 'support@verificat.com',
  privacyEmail: 'privacy@verificat.com',
  securityEmail: 'security@verificat.com',
  appUrl: 'https://app.aibokforing.se',
  logoPath: '/aibokforing/logo.svg',
  faviconPath: '/aibokforing/logo.svg',
  appleTouchIconPath: '/aibokforing/apple-touch-icon-192.png',
  pwaIconBasePath: '/aibokforing/icons',
  themeColor: '#1476AE',
  manifestThemeColor: '#1476AE',
  manifestBackgroundColor: '#ffffff',
  // hiddenNavHrefs: ['/salary', '/salary/employees', '/customers'],
})

export const aibokforingBrandingExtension: Extension = {
  id: 'aibokforing',
  name: 'Whitelabel AI Bokföring',
  version: '1.0.0',
}
