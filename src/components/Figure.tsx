'use client';

interface FigureProps {
  src: string;
  alt?: string;
  caption?: string;
}

export function Figure({ src, alt, caption }: FigureProps) {
  return (
    <figure className="my-6 text-center">
      <img
        src={src}
        alt={alt || ''}
        className="mx-auto rounded-lg max-w-full h-auto"
        onError={(e) => {
          const target = e.currentTarget;
          target.style.display = 'none';
          const placeholder = document.createElement('div');
          placeholder.className = 'mx-auto rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-sm text-slate-400 text-center';
          placeholder.textContent = alt || 'Image unavailable';
          target.parentElement?.insertBefore(placeholder, target);
        }}
      />
      {caption && (
        <figcaption className="text-sm text-slate-500 mt-2 italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
