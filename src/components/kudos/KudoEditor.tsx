'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { RichTextToolbar } from './RichTextToolbar';

interface KudoEditorProps {
  placeholder: string;
  hint: string;
  onChange: (html: string) => void;
}

export function KudoEditor({ placeholder, hint, onChange }: KudoEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        codeBlock: false,
        code: false,
        horizontalRule: false,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-[var(--color-text-gold)] underline',
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          'min-h-[120px] px-4 py-3 font-[family-name:var(--font-montserrat)] text-base font-bold text-white focus:outline-none prose prose-invert prose-sm max-w-none',
      },
    },
    onUpdate: ({ editor: e }) => {
      onChange(e.getHTML());
    },
  });

  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-hidden rounded border border-[var(--color-border-gold)] focus-within:border-[var(--color-border-gold-accent)]">
        <RichTextToolbar editor={editor} />
        <EditorContent editor={editor} />
      </div>
      <p className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-[#999]">
        {hint}
      </p>
    </div>
  );
}
