import { PageSkeleton } from '@/components/structures/page/states/PageSkeleton'

export default function Loading() {
  return <PageSkeleton blocks={[{ shape: 'board', rows: 1 }]} />
}
