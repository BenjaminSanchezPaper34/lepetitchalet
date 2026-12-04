"use client";

import { useEffect, useRef } from "react";

/**
 * Reel Instagram de la galerie : muet, en boucle, lancé seulement quand il est bien à l'écran
 * (60 % visible) et mis en pause dès qu'il en sort. Rien n'est téléchargé avant (preload none :
 * la photo de couverture sert d'affiche). Avec prefers-reduced-motion, la vidéo ne démarre pas.
 */
export default function ReelAuto({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obs = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          video.play().catch(() => {
            /* lecture refusée (économie de données…) : l'affiche reste visible */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.6 },
    );
    obs.observe(video);
    return () => obs.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={className}
    />
  );
}
