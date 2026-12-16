import { defineField, defineType } from 'sanity'

export const serviceSchema = defineType({
  name: 'service',
  title: 'Služby (01–06)',
  type: 'document',
  fields: [
    defineField({
      name: 'number',
      title: 'Číslo položky',
      type: 'string',
      description: 'Formát 01, 02, ..., 06',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Název služby',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'targetAudience',
      title: 'Cílové skupiny (štítek)',
      type: 'localeString',
      description: 'Např. Architektonické ateliéry, developeři',
    }),
    defineField({
      name: 'description',
      title: 'Detailní popis činnosti',
      type: 'localeText',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'outputs',
      title: 'Výstupy dokumentace',
      type: 'localeString',
      description: 'Např. DUSP, DPS dle vyhlášky č. 131/2024 Sb., výkresy tvaru a výztuže',
    }),
  ],
  preview: {
    select: { num: 'number', title: 'title.cs', subtitle: 'targetAudience.cs' },
    prepare({ num, title, subtitle }) {
      return {
        title: `${num || '00'} / ${title || 'Nová služba'}`,
        subtitle: subtitle || '',
      }
    },
  },
})