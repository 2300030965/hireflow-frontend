const GRADIENTS = [
  'from-[#5145CD] to-[#8B5CF6]',
  'from-[#8B5CF6] to-[#06B6D4]',
  'from-[#111827] to-[#5145CD]',
  'from-[#2563EB] to-[#06B6D4]',
  'from-[#4338CA] to-[#7C3AED]',
];

const getInitials = (name = '') => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'HF';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

const getGradientIndex = (name = '') => {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % GRADIENTS.length;
  }
  return Math.abs(hash);
};

export const CompanyAvatar = ({ name = 'HireFlow', size = 'md', className = '' }) => {
  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9 text-xs rounded-lg'
      : size === 'lg'
      ? 'h-14 w-14 text-lg rounded-2xl'
      : 'h-11 w-11 text-sm rounded-xl';

  const gradient = GRADIENTS[getGradientIndex(name)];

  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center bg-gradient-to-br ${gradient} font-bold text-white shadow-sm ${sizeClass} ${className}`}
    >
      {getInitials(name)}
    </div>
  );
};
