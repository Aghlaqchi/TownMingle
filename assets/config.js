/* ================================================================
   TownMingle settings: edit this file to turn on payments & earnings
   ================================================================ */
window.TM_CONFIG = {
  // Where listing requests, job posts, tips and sign-ups are sent
  contactEmail: 'hello@townmingle.com',

  // Your Amazon Associates tracking tag, e.g. 'townmingle-20'.
  // Leave empty until Amazon approves you; links still work without it.
  amazonTag: '',

  // Stripe Payment Links (create them in Stripe → Payment Links, paste the URL).
  // While a link is empty, the button opens an email request instead.
  stripe: {
    featuredListing: '',   // Featured directory listing, monthly
    categoryTop:     '',   // Top-of-category placement, monthly
    jobPost:         '',   // One job post, 30 days
    jobPack:         '',   // 5 job posts
    sectionSponsor:  '',   // Section sponsorship, monthly
    newsletterAd:    ''    // One newsletter sponsorship slot
  },

  // Founding-member prices shown on the site (USD). Change freely.
  prices: {
    featuredListing: 79,
    categoryTop: 199,
    jobPost: 99,
    jobPack: 349,
    sectionSponsor: 499,
    newsletterAd: 149
  },

  // Date the tracker was last checked (shown on the site)
  lastChecked: 'December 10, 2026'
};
