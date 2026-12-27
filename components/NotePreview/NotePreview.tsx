'use client';

import { useRouter } from 'next/navigation';

import Modal from '@/components/Modal/Modal';
import NoteDetailsClient from '@/app/notes/[id]/NoteDetails.client';
import css from './NotePreview.module.css';

export default function NotePreview() {
  const router = useRouter();

  return (
    <Modal onClose={() => router.back()}>
      <div className={css.container}>
        <NoteDetailsClient />
      </div>
    </Modal>
  );
}
