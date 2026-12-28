interface PictureGuideProps {
  imageUrl: string;
  imageAlt: string;
  piecesSnapped: number;
  totalPieces: number;
}

/** Sidebar card: small reference picture plus snap progress. */
export function PictureGuide({ imageUrl, imageAlt, piecesSnapped, totalPieces }: PictureGuideProps) {
  return (
    <article className="bg-surface-container-lowest rounded-xl border-4 border-surface-dim border-b-8 p-gutter-md flex flex-col gap-gutter-sm">
      <header className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-title-md text-on-surface">Picture Guide</h2>
        <span className="font-headline text-label-lg text-tertiary tabular-nums">
          {piecesSnapped}/{totalPieces} Snapped
        </span>
      </header>
      <div className="rounded-md overflow-hidden border-4 border-surface-container-high aspect-square">
        <img src={imageUrl} alt={imageAlt} className="w-full h-full object-cover" />
      </div>
    </article>
  );
}
