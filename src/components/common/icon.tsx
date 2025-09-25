import { ReactNode, CSSProperties } from 'react'
import { icons } from 'lucide-react'

type IconProps = {
  icon: string
} & Partial<{
  color: string
  size: string
  fill: string
  className: string
  onClick: () => void
  style: CSSProperties
}>

export default function Icon({ icon, ...rest }: IconProps): ReactNode {
  const toPascalCase = (icon: string) => {
    return icon
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('')
  }
  const IconComponent = icons[toPascalCase(icon) as keyof typeof icons]

  return <IconComponent {...rest} />
}
