import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type FeaturedProjectItemProps = {
  name: string;
  description: string;
  src: string;
  alt: string;
  repositoryUrl?: string;
};

export default function FeaturedProjectItem({
  name,
  description,
  src,
  alt,
  repositoryUrl,
}: FeaturedProjectItemProps) {
  return (
    <article className="flex w-full flex-col gap-2 py-4">
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded">
          <Image src={src} alt={alt} fill className="object-cover" />
        </div>
        <div className="flex-1">
          <h2 className="font-mono font-bold text-2xl leading-none mb-2">
            {name}
          </h2>
          <p className="text-xs sm:text-base">{description}</p>
          {repositoryUrl && (
            <Link
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 font-mono text-sm text-primary hover:underline"
            >
              View source on GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
