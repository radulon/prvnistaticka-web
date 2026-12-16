import { defineField, defineType } from 'sanity'

export const jobPositionSchema = defineType({
  name: 'jobPosition',
  title: 'Kariéra (Volné pozice)',
  type: 'document',
  fields: [
    defineField({
      name: 'isActive',
      title: 'Zobrazit pozici na webu (Aktivní)',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'number',
      title: 'Pořadové číslo',
      type: 'string',
      description: 'Formát 01, 02, 03, 04',
    }),
    defineField({
      name: 'title',
      title: 'Název pozice',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'employmentType',
      title: 'Typ úvazku a místo výkonu práce',
      type: 'localeString',
      description: 'Např. Plný úvazek / IČO • Praha 4',
    }),
    defineField({
      name: 'summary',
      title: 'Stručné představení role',
      type: 'localeText',
    }),
    defineField({
      name: 'responsibilities',
      title: 'Náplň práce (odrážky)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'requirements',
      title: 'Co očekáváme (odrážky)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'offer',
      title: 'Co nabízíme (odrážky)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'applicationEmail',
      title: 'E-mail pro zaslání životopisu',
      type: 'string',
      initialValue: 'info@prvnistaticka.cz',
    }),
    defineField({
      name: 'emailSubject',
      title: 'Předvyplněný předmět e-mailu',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      num: 'number',
      title: 'title.cs',
      active: 'isActive',
    },
    prepare({ num, title, active }) {
      return {
        title: `${num || '00'} / ${title || 'Pozice'}`,
        subtitle: active ? 'Aktivní na webu' : 'Skryto',
      }
    },
  },
})