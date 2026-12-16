import type { StructureResolver } from 'sanity/structure'

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('První statická s.r.o. — Správa webu')
    .items([
      S.documentTypeListItem('project').title('01 / Projekty (Reference)'),
      S.documentTypeListItem('partnerGroup').title('02a / B2B spolupráce'),
      S.documentTypeListItem('service').title('02b / Služby (01–06)'),
      S.documentTypeListItem('leader').title('03 / Vedení kanceláře'),
      S.documentTypeListItem('jobPosition').title('04 / Kariéra (Volné pozice)'),
      S.divider(),
      S.listItem()
        .title('05 / Nastavení webu a Kontakt')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Nastavení webu a Kontakt')
        ),
    ])