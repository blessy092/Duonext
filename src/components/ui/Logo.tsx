import Image from "next/image";
import logo from "../../../public/brand/logo.png";

export function Logo({ size, priority }: { size: number; priority?: boolean }) {
  return (
    <Image
      src={logo}
      alt="The DuoNext logo: two friends holding hands with bouquets"
      width={size}
      height={Math.round((size * logo.height) / logo.width)}
      loading={priority ? "eager" : "lazy"}
    />
  );
}
