import Image from "next/image";
import { publicAsset } from "@/data/site";

const AUTHOR_NAME = "Yitbarek K";
const AUTHOR_BIO =
  "Junior full-stack developer and technology educator, sharing what I learn about programming and digital skills.";

export function BlogByline({
  date,
  dateTime,
  readTime,
}: {
  date: string;
  dateTime: string;
  readTime: string;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
      <Image
        src={publicAsset("/me.webp")}
        alt={AUTHOR_NAME}
        width={36}
        height={36}
        className="h-9 w-9 rounded-full object-cover ring-2 ring-foreground/10"
      />
      <span className="font-medium text-foreground">{AUTHOR_NAME}</span>
      <span aria-hidden="true">•</span>
      <time dateTime={dateTime}>{date}</time>
      <span aria-hidden="true">•</span>
      <span>{readTime}</span>
    </div>
  );
}

export function WrittenBy() {
  return (
    <footer className="mt-10 border-t border-muted pt-6">
      <div className="flex items-center gap-4 rounded-xl border border-muted bg-muted/20 p-4 sm:p-5">
        <Image
          src={publicAsset("/me.webp")}
          alt={AUTHOR_NAME}
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-foreground/10"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Written by
          </p>
          <p className="mt-1 font-semibold text-foreground">{AUTHOR_NAME}</p>
          <p className="mt-1 text-sm text-muted-foreground">{AUTHOR_BIO}</p>
        </div>
      </div>
    </footer>
  );
}
