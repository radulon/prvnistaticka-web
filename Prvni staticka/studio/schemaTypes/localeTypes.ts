import { defineType } from 'sanity'

const SHOW_ENGLISH = false // Přepněte na true, až budete chtít spustit anglickou mutaci

export const localeString = defineType({
  name: 'localeString',
  title: 'Lokalizovaný krátký text',
  type: 'object',
  fields: [
    {
      name: 'cs',
      title: 'Čeština',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'en',
      title: 'Angličtina',
      type: 'string',
      hidden: () => !SHOW_ENGLISH,
    },
  ],
})

export const localeText = defineType({
  name: 'localeText',
  title: 'Lokalizovaný odstavec',
  type: 'object',
  fields: [
    {
      name: 'cs',
      title: 'Čeština',
      type: 'text',
      rows: 4,
    },
    {
      name: 'en',
      title: 'Angličtina',
      type: 'text',
      rows: 4,
      hidden: () => !SHOW_ENGLISH,
    },
  ],
})