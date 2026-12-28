interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  ariaHidden?: boolean;
}

/** Material Symbols glyph rendered with the rounded toy look of the design. */
export function Icon({ name, className = '', filled = true, ariaHidden = true }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden={ariaHidden}
    >
      {name}
    </span>
  );
}
