export const studioConfig = {
  brandName: 'BECORA STUDIO',
  shortMark: 'BECORA',
  tagline: 'Ideas. Engineered. Elevated.',
  positioning: 'Boutique digital studio',
  founderName: 'Rebecca Mathews',
  founderLinkedIn: 'https://www.linkedin.com/in/rebecca-s-mathews/',
  githubUrl: 'https://github.com/bytesofbec',
  // Configure personal portfolio URL once final domain is live
  personalPortfolioUrl:
    import.meta.env.VITE_PORTFOLIO_URL || 'https://rebeccamathews-portfolio.netlify.app/',
  // Configure a real form endpoint (e.g. Formspree) or contact email via env
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  contactEmail: import.meta.env.VITE_STUDIO_EMAIL || '',
  location: 'India · Working with clients remotely',
} as const;
