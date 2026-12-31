import React from 'react';

interface BrandMarkProps {
  size?: number;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 32 }) => (
  <img
    src="/icon.png"
    alt="Habits & Budget logo"
    width={size}
    height={size}
    referrerPolicy="no-referrer"
    className="shrink-0 rounded-lg object-cover"
    style={{ width: size, height: size }}
  />
);
