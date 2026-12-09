import { useState, type ReactNode } from 'react'
import { asset } from '../../lib/asset'

interface Props extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string
  alt: string
  /** Rendered when `src` is empty or fails to load */
  fallback: ReactNode
}

/** <img> with lazy loading + graceful fallback when the file is missing. */
export function SmartImage({ src, alt, fallback, loading = 'lazy', decoding = 'async', ...rest }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (!src || failedSrc === src) return <>{fallback}</>
  return (
    <img
      src={asset(src)}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={() => setFailedSrc(src)}
      {...rest}
    />
  )
}
