import React, { useState } from 'react';

interface AvatarProps {
  name: string;
  src?: string;
  sizeClass?: string;
}

export const AvatarWithFallback: React.FC<AvatarProps> = ({
  name,
  src,
  sizeClass = 'w-11 h-11 text-sm',
}) => {
  const [imgError, setImgError] = useState(false);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${sizeClass} rounded-full object-cover border border-stone-200 shrink-0 bg-stone-100`}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={`${sizeClass} rounded-full bg-indigo-950 text-amber-50 font-display font-semibold flex items-center justify-center shrink-0 border border-indigo-900`}
    >
      {initials}
    </div>
  );
};
