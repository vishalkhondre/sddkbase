import Link from 'next/link';

interface Props {
  href: string;
  fileName: string;
  /** Button label (default: "Download"). */
  label?: string;
  variant?: 'primary' | 'secondary';
}

const variantClass: Record<NonNullable<Props['variant']>, string> = {
  primary:
    'bg-primary text-primary-foreground hover:opacity-90',
  secondary:
    'border border-input bg-background text-foreground hover:bg-muted',
};

export function DownloadButton({ href, fileName, label = 'Download', variant = 'primary' }: Props) {
  return (
    <Link
      href={href}
      download={fileName}
      className={`inline-flex items-center justify-center min-h-[44px] px-4 rounded-md text-sm font-medium transition-colors ${variantClass[variant]}`}
    >
      {label}
    </Link>
  );
}
