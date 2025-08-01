import { useSelector } from "react-redux";
import type { RootState } from "../utils/appstore";
import useTrailer from "../hooks/usetrailer";

interface TrailerVideo {
  key: string;
  [key: string]: any;
}

type VideoBackgroundProps = {
  movieId: string | number;
};

const VideoBackground = ({ movieId }: VideoBackgroundProps) => {
  useTrailer(movieId);
  const trailervideo = useSelector((store: RootState) => store.movies?.trailervideos as TrailerVideo | null);
  const videoKey = trailervideo?.key;
  return (
    <div className="w-screen">
      {videoKey ? (
        <iframe className="w-screen aspect-video"
          src={`https://www.youtube.com/embed/${videoKey}` + "?&autoplay=1&mute=1"}
          
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      ) : (
        <p>Loading Trailer...</p>
      )}
    </div>
  );
};

export default VideoBackground;