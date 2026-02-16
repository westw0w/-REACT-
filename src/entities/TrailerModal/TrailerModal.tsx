import { useYoutubePlayer } from "./lib/useYoutubePlayer";
import type { ITrailerModalProps } from "./types";

import Loader from "@/shared/Loader/Loader";
import CustomIcon from "@/shared/CustomIcon";

import styles from "./TrailerModal.module.scss";

const TrailerModal = ({ trailerUrl, title, onClose }: ITrailerModalProps) => {
  const {
    iframeRef,
    isPlaying,
    isLoading,
    videoUrl,
    toggle,
    setIsLoading,
  } = useYoutubePlayer(trailerUrl);

  return (
    <div className={styles.modal} onClick={toggle} role="dialog" aria-modal="true">
      <div className={styles.modalContent}>
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Закрыть трейлер"
        >
          <CustomIcon iconId="icon-player-close" className={styles.buttonIcon} />
        </button>
        <div className={styles.videoContainer} onClick={(e) => e.stopPropagation()}>
          <iframe
            ref={iframeRef}
            className={styles.video}
            src={videoUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onError={() => {
              setIsLoading(false);
            }}
            onLoad={() => setIsLoading(false)}
            aria-label="Трейлер фильма"
          />
          {isLoading && (
            <div className={styles.loader}>
              <Loader />
            </div>
          )}
          {!isPlaying && !isLoading && (
            <>
              <div className={`${styles.videoIconField} ${styles.paused}`}>
                <CustomIcon iconId="icon-player-play" className={styles.videoIcon} />
              </div>
              <div className={styles.videoTitleWrapper}>
                <h2 className={styles.videoTitle}>{title}</h2>
              </div>
            </>
          )}
          {isPlaying && !isLoading && (
            <div className={styles.videoIconField}>
              <CustomIcon iconId="icon-player-pause" className={styles.videoIcon} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;