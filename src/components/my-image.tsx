"use client";

import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { publicAsset } from "@/data/site";

const DitherReveal = dynamic(
  () => import("./dither-image-reveal").then((mod) => mod.DitherReveal),
  { ssr: false },
);

function ShimmerLoader() {
  return (
    <div className="aspect-square w-full max-w-[320px] animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
  );
}

export default function MyImage() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return <ShimmerLoader />;
  }

  const isDark = resolvedTheme === "dark";
  const imageUrl = publicAsset(isDark ? "/image.webp" : "/me.webp");
  const image = {
    src: imageUrl,
    url: imageUrl,
    alt: isDark ? "Yitbarek K cosplay portrait" : "Yitbarek K portrait",
  };

  return (
    <div className="aspect-square w-full max-w-[320px] overflow-hidden rounded-lg">
      <DitherReveal
        image={image}
        style={{ height: "100%", width: "100%" }}
        color1={isDark ? "#123223" : "#0e0e0e"}
        color2={isDark ? "#bc84f8" : "#ffffff"}
      />
    </div>
  );
}
