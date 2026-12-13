import Image from "next/image";

/**
 * Real "Chen's Cooking" brand logo (handwritten wordmark + green bowl mark).
 * The wordmark is white, so light surfaces need the recoloured variant:
 * pass `onLight` for the cream navbar / light headers.
 */
export function Logo({
  className = "h-11 w-auto sm:h-12",
  onLight = false,
}: {
  className?: string;
  onLight?: boolean;
}) {
  return (
    <Image
      src={onLight ? "/images/chens-logo-dark.png" : "/images/chens-logo.png"}
      alt="Chen's Cooking"
      width={695}
      height={313}
      priority
      className={className}
    />
  );
}
