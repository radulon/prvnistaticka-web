import { localeString, localeText } from './localeTypes'
import { projectSchema } from './project'
import { partnerGroupSchema } from './partnerGroup'
import { serviceSchema } from './service'
import { leaderSchema } from './leader'
import { jobPositionSchema } from './jobPosition'
import { siteSettingsSchema } from './siteSettings'

export const schemaTypes = [
  localeString,
  localeText,
  projectSchema,
  partnerGroupSchema,
  serviceSchema,
  leaderSchema,
  jobPositionSchema,
  siteSettingsSchema,
]