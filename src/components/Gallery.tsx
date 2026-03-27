interface GalleryProps {
  children: React.ReactNode;
  count: number;
}

export function Gallery({ children, count }: GalleryProps) {
  const cols = count <= 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3';

  return (
    <div className={`grid ${cols} gap-4 my-6`}>
      {children}
    </div>
  );
}
