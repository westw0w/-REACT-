import { useRef, useState } from "react";

export const useYoutubePlayer = (trailerId: string) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const videoUrl = `https://www.youtube.com/embed/${trailerId}?autoplay=1&controls=0&enablejsapi=1&rel=0`;

  const play = () => {
    iframeRef.current?.contentWindow?.postMessage(
      '{"event":"command","func":"playVideo","args":""}',
      "*"
    );
    setIsPlaying(true);
  };

  const pause = () => {
    iframeRef.current?.contentWindow?.postMessage(
      '{"event":"command","func":"pauseVideo","args":""}',
      "*"
    );
    setIsPlaying(false);
  };

  const toggle = () => (isPlaying ? pause() : play());

  return {
    iframeRef,
    isPlaying,
    isLoading,
    videoUrl,
    play,
    pause,
    toggle,
    setIsLoading,
  };
};