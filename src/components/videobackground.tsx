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
          allowFullScreen
        ></iframe>
      ) : (
        <div className="w-screen aspect-video bg-black flex items-center justify-center">
          <p className="text-white text-sm sm:text-base md:text-lg">Loading Trailer...</p>
        </div>
      )}
    </div>
  );
};

export default VideoBackground;