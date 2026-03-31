import {groq} from 'next-sanity'

export const portfolioQuery = groq`
  *[_type == "portfolio"][0]{
    siteTitle,
    heroTitle,
    heroSubtitle,
    aboutTitle,
    aboutText,
    "logoUrl": logo.asset->url,
    "profileImageUrl": profileImage.asset->url
  }
`