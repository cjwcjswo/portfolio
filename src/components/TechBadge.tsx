interface TechBadgeProps {
  name: string;
}

export default function TechBadge({ name }: TechBadgeProps) {
  return (
    <span className="inline-block px-4 py-2 bg-[#2D2D2D] border border-border rounded font-mono text-sm text-text-primary hover:bg-[#3D3D3D] transition-colors">
      {name}
    </span>
  );
}

