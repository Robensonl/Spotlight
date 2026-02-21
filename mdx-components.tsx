import Image from 'next/image'
import { type MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents) {
  return {
    ...components,
    Image,
    img: (props: any) => {
      const { src, alt, ...rest } = props
      return (
        <Image
          src={src}
          alt={alt || ''}
          {...rest}
          className="rounded-lg"
        />
      )
    },
  }
}
