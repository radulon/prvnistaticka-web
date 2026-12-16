import { defineField, defineType } from 'sanity'

export const partnerGroupSchema = defineType({
  name: 'partnerGroup',
  title: 'B2B spolupráce (Cílové skupiny)',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Pořadí (1–4)',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Název skupiny partnerů',
      type: 'localeString',
      description: 'Např. Architektonické ateliéry, Generální projektanti, Stavební firmy, Developeři',
    }),
    defineField({
      name: 'whenToEngage',
      title: 'Kdy nás zapojit a přínos spolupráce',
      type: 'localeText',
    }),
    defineField({
      name: 'deliverables',
      title: 'Typický výstup',
      type: 'localeString',
    }),
  ],
  preview: {
    select: {
      order: 'order',
      title: 'title.cs',
      subtitle: 'deliverables.cs',
    },
    prepare({ order, title, subtitle }) {
      return {
        title: `${order ? `${order}. ` : ''}${title || 'Skupina partnerů'}`,
        subtitle: subtitle || '',
      }
    },
  },
})