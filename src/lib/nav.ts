import { content } from '../config/content'
import { isSectionEnabled } from './flags'

/** Itens de navegação considerando as seções habilitadas em site.ts. */
export const navItems = content.nav.items.filter((item) => !item.requires || isSectionEnabled(item.requires))
