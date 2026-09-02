import Image from "next/image";

import type { ProjectMedia } from "@/lib/portfolio-data";

type VideoPreviewProps = {
  media: ProjectMedia;
  priority?: boolean;
};

export function VideoPreview({ media }: VideoPreviewProps) {
  return (
    <figure className="media-frame video-frame">
      <video
        aria-label={media.alt}
        className="project-video"
        controls
        muted
        playsInline
        preload="metadata"
        poster={media.poster}
      >
        <source src={media.src} type={media.src.endsWith(".mov") ? "video/quicktime" : "video/mp4"} />
        Your browser does not support embedded video playback.
      </video>
      {media.caption ? <figcaption>{media.caption}</figcaption> : null}
    </figure>
  );
}

export function ProjectImage({ media, priority = false }: VideoPreviewProps) {
  return (
    <figure className="media-frame image-frame">
      <Image
        src={media.src}
        alt={media.alt}
        width={1400}
        height={900}
        priority={priority}
        className="project-image"
      />
      {media.caption ? <figcaption>{media.caption}</figcaption> : null}
    </figure>
  );
}
