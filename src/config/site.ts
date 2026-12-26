export const SITE = {
  name: 'JardínSeguro',
  domain: 'jardinseguro.com',
  url: 'https://jardinseguro.com',
  contactEmail: 'hola@jardinseguro.com',
  donationUrl: import.meta.env.PUBLIC_DONATION_URL || 'https://5220071477767.gumroad.com/coffee',
  binanceId: import.meta.env.PUBLIC_BINANCE_PAY_ID || '39991160',
  year: 2026,
  tagline: 'Atlas toxicológico en español de plantas seguras y tóxicas para perros, gatos y niños, verificado con la ASPCA.',
} as const;
