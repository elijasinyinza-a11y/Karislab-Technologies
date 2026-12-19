import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  /** Intrinsic width in pixels. Height follows the logo's proportions. */
  width?: number;
  /** Classes for the link wrapper. */
  className?: string;
  /** Classes for the image, e.g. responsive widths. */
  imageClassName?: string;
};

// karislab-technologies-logo.png is 1200 × 250 (transparent background).
const ASPECT = 250 / 1200;

export default function Logo({ width = 230, className, imageClassName }: LogoProps) {
  return (
    <Link href="/" aria-label="Karislab Technologies home" className={className}>
      <Image
        src="/brand/karislab-technologies-logo.png"
        alt="Karislab Technologies"
        width={width}
        height={Math.round(width * ASPECT)}
        className={imageClassName}
        priority
      />
    </Link>
  );
}
