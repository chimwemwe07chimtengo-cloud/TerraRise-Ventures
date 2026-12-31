import { ArrowLeft } from 'lucide-react';

interface BackLinkProps {
  label: string;
  onClick: () => void;
  className?: string;
}

export function BackLink({ label, onClick, className = '' }: BackLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[4px] font-sans text-[14px] font-medium text-[#303B45] transition-colors hover:text-[#B85314] ${className}`}
    >
      <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
