import Link from 'next/link';

interface RoleCardProps {
  roleId: string;
  label: string;
}

export function RoleCard({ roleId, label }: RoleCardProps) {
  return (
    <Link
      href={`/role/${roleId}`}
      className="block bg-gradient-to-br from-blue-50 to-slate-50 rounded-card border border-slate-200 p-card hover:border-primary hover:shadow-md transition-all duration-200"
    >
      <p className="text-sm text-secondary mb-1">I am a</p>
      <h3 className="text-lg font-bold text-primary">{label}</h3>
      <p className="text-xs text-muted mt-1">View curated content →</p>
    </Link>
  );
}
