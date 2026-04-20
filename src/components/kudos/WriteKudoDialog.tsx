'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { RecipientSearch, type ProfileResult } from './RecipientSearch';
import { KudoEditor } from './KudoEditor';
import { HashtagSelector } from './HashtagSelector';
import { ImageUploader } from './ImageUploader';
import { MOCK_HASHTAGS_LIST, type HashtagOption } from '@/data/kudos-mock';

interface WriteKudoDialogProps {
  isOpen: boolean;
  onClose: () => void;
  translations: {
    writeKudoTitle: string;
    writeKudoRecipientLabel: string;
    writeKudoSearchPlaceholder: string;
    writeKudoEditorPlaceholder: string;
    writeKudoEditorHint: string;
    writeKudoHashtagLabel: string;
    writeKudoAddHashtag: string;
    writeKudoMaxHashtags: string;
    writeKudoImageLabel: string;
    writeKudoAddImage: string;
    writeKudoMaxImages: string;
    writeKudoAnonymous: string;
    writeKudoCancel: string;
    writeKudoSubmit: string;
    writeKudoSubmitting: string;
    writeKudoSuccess: string;
  };
}

export function WriteKudoDialog({
  isOpen,
  onClose,
  translations: t,
}: WriteKudoDialogProps) {
  const router = useRouter();
  const [recipient, setRecipient] = useState<ProfileResult | null>(null);
  const [content, setContent] = useState('');
  const [hashtags, setHashtags] = useState<HashtagOption[]>([]);
  const [selectedHashtags, setSelectedHashtags] = useState<HashtagOption[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const isValid =
    recipient !== null &&
    content.replace(/<[^>]*>/g, '').trim().length > 0 &&
    selectedHashtags.length >= 1;

  // Fetch hashtags from DB when dialog opens
  useEffect(() => {
    if (!isOpen) return;
    setRecipient(null);
    setContent('');
    setSelectedHashtags([]);
    setImages([]);
    setIsAnonymous(false);
    setIsSubmitting(false);
    setError(null);

    fetch('/api/hashtags')
      .then((res) => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then((data) => {
        const list = data as HashtagOption[];
        setHashtags(list.length > 0 ? list : MOCK_HASHTAGS_LIST);
      })
      .catch(() => setHashtags(MOCK_HASHTAGS_LIST));
  }, [isOpen]);

  // Escape key to close
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSubmit = useCallback(async () => {
    if (!isValid || isSubmitting) return;
    setIsSubmitting(true);
    setError(null);

    // Strip HTML tags from Tiptap output — save plain text to DB
    const plainContent = content
      .replace(/<\/p>\s*<p>/gi, '\n\n')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim();

    try {
      const res = await fetch('/api/kudos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientId: recipient?.id,
          content: plainContent,
          hashtags: selectedHashtags.map((h) => h.id),
          visibility: isAnonymous ? 'anonymous' : 'public',
        }),
      });

      if (!res.ok) {
        const data: { error?: string } = await res.json();
        throw new Error(data.error || 'Failed to send kudo');
      }

      onClose();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  }, [isValid, isSubmitting, recipient, content, selectedHashtags, isAnonymous, onClose, router]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-modal-overlay)]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="write-kudo-title"
    >
      <div
        ref={dialogRef}
        className="flex max-h-[90vh] w-[90vw] max-w-[680px] flex-col overflow-y-auto rounded-lg border border-[var(--color-border-gold)] bg-[var(--color-bg-dark)] p-4 md:w-[80vw] md:p-5 lg:p-6"
      >
        {/* Title */}
        <h2
          id="write-kudo-title"
          className="mb-6 text-center font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 tracking-[0.5px] text-[var(--color-text-gold)]"
        >
          {t.writeKudoTitle}
        </h2>

        {/* Error toast */}
        {error && (
          <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="flex flex-col gap-4">
          {/* Recipient */}
          <RecipientSearch
            label={t.writeKudoRecipientLabel}
            placeholder={t.writeKudoSearchPlaceholder}
            selected={recipient}
            onSelect={setRecipient}
          />

          {/* Rich Text Editor */}
          <KudoEditor
            placeholder={t.writeKudoEditorPlaceholder}
            hint={t.writeKudoEditorHint}
            onChange={setContent}
          />

          {/* Hashtags */}
          <HashtagSelector
            label={t.writeKudoHashtagLabel}
            addLabel={t.writeKudoAddHashtag}
            maxLabel={t.writeKudoMaxHashtags}
            hashtags={hashtags}
            selected={selectedHashtags}
            onChange={setSelectedHashtags}
          />

          {/* Images */}
          <ImageUploader
            label={t.writeKudoImageLabel}
            addLabel={t.writeKudoAddImage}
            maxLabel={t.writeKudoMaxImages}
            images={images}
            onChange={setImages}
          />

          {/* Anonymous */}
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="h-5 w-5 rounded border-[var(--color-border-gold)] bg-transparent accent-[var(--color-text-gold)]"
            />
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white">
              {t.writeKudoAnonymous}
            </span>
          </label>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-end gap-3">
          {/* Cancel */}
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--color-border-gold)] bg-[var(--color-btn-secondary-bg)] px-4 py-2.5 font-[family-name:var(--font-montserrat)] text-base font-bold text-[var(--color-text-gold)] transition-colors hover:bg-white/[0.08]"
          >
            {t.writeKudoCancel}
          </button>

          {/* Submit */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isValid || isSubmitting}
            className="rounded bg-[var(--color-btn-login)] px-4 py-2.5 font-[family-name:var(--font-montserrat)] text-base font-bold text-[var(--color-text-dark)] transition-colors hover:bg-[var(--color-btn-login-hover)] disabled:cursor-not-allowed disabled:bg-[var(--color-btn-disabled-bg)] disabled:text-[var(--color-text-dark)]/50"
          >
            {isSubmitting ? t.writeKudoSubmitting : t.writeKudoSubmit}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
