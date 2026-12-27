import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query';
import { notFound } from 'next/navigation';

import NotesClient from './Notes.client';
import { fetchNotes } from '@/lib/api';
import type { NoteTag } from '@/types/note';

const PER_PAGE = 12;

const tags: NoteTag[] = [
  'Work',
  'Personal',
  'Meeting',
  'Shopping',
  'Todo',
];

interface FilteredNotesPageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function FilteredNotesPage({
  params,
}: FilteredNotesPageProps) {
  const { slug } = await params;

  if (slug.length !== 1) {
    notFound();
  }

  const selectedTag = slug[0];

  if (
    selectedTag !== 'all' &&
    !tags.includes(selectedTag as NoteTag)
  ) {
    notFound();
  }

  const tag =
    selectedTag === 'all'
      ? undefined
      : selectedTag;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['notes', 1, PER_PAGE, '', tag ?? 'all'],
    queryFn: () =>
      fetchNotes({
        page: 1,
        perPage: PER_PAGE,
        search: '',
        ...(tag ? { tag } : {}),
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={tag ?? 'all'} tag={tag} />
    </HydrationBoundary>
  );
}