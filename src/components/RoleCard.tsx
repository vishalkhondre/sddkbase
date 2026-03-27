import Link from 'next/link';

interface RoleCardProps {
  roleId: string;
  label: string;
}

export function RoleCard({ roleId, label }: RoleCardProps) {
  return (
    <Link
      href={`/role/${roleId}`}
      className="block bg-gradient-to-br from-primary/10 to-muted rounded-card border border-border p-card hover:border-primary hover:shadow-md transition-all duration-200"
    >
      <p className="text-sm text-muted-foreground mb-1">I am a</p>
      <h3 className="text-lg font-bold text-primary">{label}</h3>
      <p className="text-xs text-muted-foreground mt-1">View curated content →</p>
    </Link>
  );
}
