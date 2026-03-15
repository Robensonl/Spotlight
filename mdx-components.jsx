import Image from 'next/image'

export function useMDXComponents(components) {
  return {
    ...components,
    Image,
    img: (props) => {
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
