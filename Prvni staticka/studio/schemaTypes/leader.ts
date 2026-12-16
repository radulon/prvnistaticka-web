import { defineField, defineType } from 'sanity'

export const leaderSchema = defineType({
  name: 'leader',
  title: 'Vedení kanceláře',
  type: 'document',
  fields: [
    defineField({
      name: 'sortOrder',
      title: 'Pořadí (abecedně: 1 = Přikryl, 2 = Šťastný)',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'fullName',
      title: 'Jméno včetně titulů',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'authorization',
      title: 'Odborná autorizace',
      type: 'localeString',
      initialValue: {
        cs: 'Autorizovaný inženýr ČKAIT — statika a dynamika staveb',
        en: 'Chartered Structural Engineer (ČKAIT)',
      },
    }),
    defineField({
      name: 'specialization',
      title: 'Odborné zaměření v kanceláři',
      type: 'localeText',
    }),
    defineField({
      name: 'email',
      title: 'Přímý e-mail',
      type: 'string',
      validation: (Rule) => Rule.email().required(),
    }),
    defineField({
      name: 'phone',
      title: 'Přímý telefon',
      type: 'string',
    }),
    defineField({
      name: 'photo',
      title: 'Portrétní fotografie (volitelné)',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'email',
      media: 'photo',
    },
  },
})