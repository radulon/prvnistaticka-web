import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const sanityClient = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-01-01',
  useCdn: false, // Vždy načte nejčerstvější publikovaná data ze Sanity
})

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: any) {
  return builder.image(source)
}

export const categoryLabels: Record<string, string> = {
  'obytne': 'Obytné stavby',
  'obcanske': 'Občanské stavby',
  'obchodni-prumyslove': 'Obchodní a průmyslové stavby',
  'rekonstrukce-pamatky': 'Rekonstrukce a památky',
  'ostatni': 'Ostatní',
}

export const statusLabels: Record<string, string> = {
  'completed': 'Dokončeno',
  'in-progress': 'V realizaci',
  'design': 'Projekt / Studie',
}

export function formatProject(p: any) {
  // Podpora nového pole categories (více kategorií) i původního pole category
  const rawCategories: string[] =
    Array.isArray(p.categories) && p.categories.length > 0
      ? p.categories
      : p.category
        ? [p.category]
        : []

  const categoryNames = rawCategories.map((c) => categoryLabels[c] || c)

  const mainImageUrl = p.mainImage
    ? urlFor(p.mainImage).width(1600).auto('format').quality(86).url()
    : 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80'

  const mainImageThumbUrl = p.mainImage
    ? urlFor(p.mainImage).width(960).auto('format').quality(84).url()
    : 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=960&q=80'

  const galleryUrls = (p.gallery || []).map((img: any) => ({
    url: urlFor(img).width(1800).auto('format').quality(88).url(),
    thumbUrl: urlFor(img).width(1100).auto('format').quality(84).url(),
    caption: img.caption || '',
    alt: img.alt || p.title || 'Fotografie realizace',
  }))

  const drawingUrls = (p.drawings || []).map((img: any) => ({
    url: urlFor(img).width(1800).auto('format').quality(92).url(),
    thumbUrl: urlFor(img).width(1100).auto('format').quality(90).url(),
    caption: img.caption || 'Konstrukční schéma / výkres',
    alt: img.caption || `Konstrukční výkres — ${p.title || ''}`,
  }))

  return {
    ...p,
    slug: p.slug || p._id,
    categories: rawCategories,
    categoryNames,
    categoryLabel: categoryNames.length > 0 ? categoryNames.join(' • ') : 'Projekt',
    statusLabel: statusLabels[p.status] || 'Dokončeno',
    mainImageUrl,
    mainImageThumbUrl,
    mainImageCaption: p.mainImage?.caption || '',
    mainImageAlt: p.mainImage?.alt || p.title || 'Fotografie stavby',
    galleryUrls,
    drawingUrls,
  }
}

export async function getSiteData() {
  const query = `{
    "settings": *[_type == "siteSettings" && _id == "siteSettings"][0],
    "projects": *[_type == "project"] | order(sortOrder asc, year desc) {
      _id,
      "title": title.cs,
      "slug": slug.current,
      category,
      categories,
      location,
      year,
      status,
      featured,
      "structuralSystem": structuralSystem.cs,
      architect,
      investor,
      documentationStage,
      software,
      standards,
      "ourRole": ourRole.cs,
      "assignment": assignment.cs,
      "solution": solution.cs,
      "challenge": challenge.cs,
      mainImage,
      gallery,
      drawings,
      relatedProjects[]->{
        _id,
        "title": title.cs,
        "slug": slug.current,
        location,
        year,
        category,
        categories,
        "structuralSystem": structuralSystem.cs,
        mainImage
      }
    },
    "partners": *[_type == "partnerGroup"] | order(order asc) {
      order,
      "title": title.cs,
      "whenToEngage": whenToEngage.cs,
      "deliverables": deliverables.cs
    },
    "services": *[_type == "service"] | order(number asc) {
      number,
      "title": title.cs,
      "targetAudience": targetAudience.cs,
      "description": description.cs,
      "outputs": outputs.cs
    },
    "leaders": *[_type == "leader"] | order(sortOrder asc) {
      fullName,
      "authorization": authorization.cs,
      "specialization": specialization.cs,
      email,
      phone,
      photo
    },
    "jobs": *[_type == "jobPosition" && isActive == true] | order(number asc) {
      number,
      "title": title.cs,
      "employmentType": employmentType.cs,
      "summary": summary.cs,
      responsibilities,
      requirements,
      offer,
      applicationEmail,
      emailSubject
    }
  }`

  return await sanityClient.fetch(query)
}