import { CodeXml } from 'lucide-react'
import { icons, type IconKey } from '../../lib/icons'

interface IconProps {
  name?: IconKey | string
  className?: string
  size?: number
  style?: React.CSSProperties
}

/** Renders an icon from the registry in `src/lib/icons.ts` (decorative: aria-hidden). */
export function Icon({ name, className, size = 20, style }: IconProps) {
  const Cmp = (name && (icons as Record<string, (typeof icons)[IconKey]>)[name]) || CodeXml
  return <Cmp className={className} size={size} style={style} aria-hidden="true" focusable="false" />
}
