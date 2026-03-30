import React from 'react';

interface ProseContainerProps {
  children: React.ReactNode;
}

export function ProseContainer({ children }: ProseContainerProps) {
  return (
    <div className="prose prose-slate lg:prose-lg max-w-prose mx-auto prose-headings:scroll-mt-20 prose-a:text-primary prose-img:rounded-lg">
      {children}
    </div>
  );
}
