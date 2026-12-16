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

export async function getSiteData() {
  const query = `{
    "settings": *[_type == "siteSettings" && _id == "siteSettings"][0],
    "projects": *[_type == "project"] | order(sortOrder asc, year desc) {
      _id,
      "title": title.cs,
      "slug": slug.current,
      category,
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
        location,
        year,
        category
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