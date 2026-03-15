import { UsesList } from '@/components/UsesList'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Uses',
  description: 'Software I use, gadgets I love, and other things I recommend.',
}

export default function Uses() {
  return <UsesList />
}
