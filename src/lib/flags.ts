import { site } from '../config/site'
import type { SectionId } from '../config/types'

const bool = (value: string | undefined, fallback: boolean) =>
  value === undefined || value === '' ? fallback : value === 'true' || value === '1'

/** Modo demonstração: config em site.ts, sobrescrito por VITE_DEMO_MODE. */
export const isDemo = bool(import.meta.env.VITE_DEMO_MODE, site.demo.enabled)

export const isSectionEnabled = (id: SectionId) => site.sections[id]
