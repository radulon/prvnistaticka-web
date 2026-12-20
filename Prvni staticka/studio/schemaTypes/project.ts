import { defineField, defineType } from 'sanity'

const categoryOptions = [
  { title: 'Obytné stavby', value: 'obytne' },
  { title: 'Občanské stavby', value: 'obcanske' },
  { title: 'Obchodní a průmyslové stavby', value: 'obchodni-prumyslove' },
  { title: 'Rekonstrukce a památky', value: 'rekonstrukce-pamatky' },
  { title: 'Ostatní', value: 'ostatni' },
]

export const projectSchema = defineType({
  name: 'project',
  title: 'Projekty (Reference)',
  type: 'document',
  groups: [
    { name: 'basic', title: 'Základní údaje', default: true },
    { name: 'technical', title: 'Technická vizitka' },
    { name: 'content', title: 'Popis řešení' },
    { name: 'media', title: 'Fotografie a výkresy' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Název stavby',
      type: 'localeString',
      group: 'basic',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL identifikátor (slug)',
      type: 'slug',
      group: 'basic',
      options: { source: 'title.cs', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Kategorie stavby (lze vybrat více)',
      type: 'array',
      group: 'basic',
      of: [{ type: 'string' }],
      options: {
        list: categoryOptions,
        layout: 'grid',
      },
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const doc = context.document as { category?: string } | undefined
          if ((Array.isArray(value) && value.length > 0) || doc?.category) {
            return true
          }
          return 'Vyberte alespoň jednu kategorii stavby.'
        }),
    }),
    defineField({
      name: 'category',
      title: 'Původní hlavní kategorie (starší záznam)',
      description: 'Zobrazuje se jen u dříve vložených staveb. Nově zaškrtávejte pole „Kategorie stavby“ výše.',
      type: 'string',
      group: 'basic',
      options: {
        list: categoryOptions,
        layout: 'radio',
      },
      hidden: ({ document }) => !document?.category,
    }),
    defineField({
      name: 'location',
      title: 'Lokalita (město / region)',
      type: 'string',
      group: 'basic',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Rok projektu / dokončení',
      type: 'string',
      group: 'basic',
      description: 'Např. 2025 nebo 2024–2026',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Stav realizace',
      type: 'string',
      group: 'basic',
      options: {
        list: [
          { title: 'Dokončeno', value: 'completed' },
          { title: 'V realizaci', value: 'in-progress' },
          { title: 'Projekt / Studie', value: 'design' },
        ],
      },
      initialValue: 'completed',
    }),
    defineField({
      name: 'featured',
      title: 'Zobrazit na úvodní straně',
      type: 'boolean',
      group: 'basic',
      initialValue: true,
    }),
    defineField({
      name: 'sortOrder',
      title: 'Pořadí zobrazení (nižší číslo = výše)',
      type: 'number',
      group: 'basic',
      initialValue: 100,
    }),

    // Technická vizitka
    defineField({
      name: 'structuralSystem',
      title: 'Konstrukční systém a materiály',
      type: 'localeString',
      group: 'technical',
      description: 'Např. Monolitický železobetonový skelet, prefabrikované vazníky, dřevěný krov',
    }),
    defineField({
      name: 'architect',
      title: 'Architekt / Generální projektant',
      type: 'string',
      group: 'technical',
    }),
    defineField({
      name: 'investor',
      title: 'Investor / Klient',
      type: 'string',
      group: 'technical',
    }),
    defineField({
      name: 'documentationStage',
      title: 'Stupeň dokumentace a rozsah prací',
      type: 'string',
      group: 'technical',
      description: 'Např. Studie, DUSP, DPS (vyhl. 131/2024 Sb.), výrobní dokumentace výztuže, AD',
    }),
    defineField({
      name: 'software',
      title: 'Použitý software',
      type: 'array',
      group: 'technical',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'SCIA Engineer', value: 'SCIA Engineer' },
          { title: 'Allplan', value: 'Allplan' },
          { title: 'IDEA StatiCa', value: 'IDEA StatiCa' },
          { title: 'FINE', value: 'FINE' },
        ],
        layout: 'grid',
      },
    }),
    defineField({
      name: 'standards',
      title: 'Použité normy',
      type: 'string',
      group: 'technical',
      initialValue: 'ČSN EN 1990 – ČSN EN 1998',
    }),

    // Popis řešení
    defineField({
      name: 'ourRole',
      title: 'Naše role a rozsah účasti',
      type: 'localeText',
      group: 'content',
      description: 'Upřesnění rozsahu našich prací (důležité u staveb s více spolupracujícími kancelářemi).',
    }),
    defineField({
      name: 'assignment',
      title: 'Zadání a kontext stavby',
      type: 'localeText',
      group: 'content',
    }),
    defineField({
      name: 'solution',
      title: 'Konstrukční a statické řešení',
      type: 'localeText',
      group: 'content',
    }),
    defineField({
      name: 'challenge',
      title: 'Technická výzva / Zajímavost detailu',
      type: 'localeText',
      group: 'content',
    }),

    // Média a vazby
    defineField({
      name: 'mainImage',
      title: 'Hlavní náhledová fotografie',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [
        { name: 'caption', title: 'Popisek fotografie', type: 'string' },
        { name: 'alt', title: 'Alternativní text (SEO)', type: 'string' },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Fotogalerie realizace',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'caption', title: 'Popisek', type: 'string' },
            { name: 'alt', title: 'Alternativní text', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'drawings',
      title: 'Konstrukční schémata, řezy a výkresy',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'image',
          fields: [{ name: 'caption', title: 'Název schématu / výkresu', type: 'string' }],
        },
      ],
    }),
    defineField({
      name: 'relatedProjects',
      title: 'Související projekty (max. 3 podobné stavby)',
      type: 'array',
      group: 'media',
      of: [{ type: 'reference', to: [{ type: 'project' }] }],
      validation: (Rule) => Rule.max(3),
    }),
  ],
  preview: {
    select: {
      title: 'title.cs',
      subtitle: 'location',
      year: 'year',
      media: 'mainImage',
    },
    prepare({ title, subtitle, year, media }) {
      return {
        title: title || 'Bez názvu',
        subtitle: subtitle ? `${subtitle}${year ? ` (${year})` : ''}` : year || '',
        media,
      }
    },
  },
})