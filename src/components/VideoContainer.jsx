import React, { useEffect, useState } from 'react';
import VideoCard, { AdVideoCard } from './VideoCard';
import { YOUTUBE_VIDEOS_API } from '../utils/constants';
import { Link } from 'react-router-dom';

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);      // Always an array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    try {
      const data = await fetch(YOUTUBE_VIDEOS_API);
      const json = await data.json();

      // ✅ Safely handle all cases
      if (Array.isArray(json?.items)) {
        setVideos(json.items);
      } else {
        console.warn("No valid items array found in API response:", json);
        setVideos([]); // ensure videos is always an array
        setError("No videos found — check your API key or quota");
      }
    } catch (err) {
      console.error("Error fetching videos:", err);
      setError("Failed to load videos. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center mt-10 text-lg font-semibold">Loading videos...</div>;
  }

  if (error) {
    return <div className="text-center mt-10 text-red-500">{error}</div>;
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 p-4">
      {/* ✅ Optional chaining ensures no undefined errors */}
      {videos?.length > 0 && <AdVideoCard info={videos[0]} />}

      {videos?.map((video) => (
        <Link key={video?.id} to={`/watch?v=${video?.id}`}>
          <VideoCard info={video} />
        </Link>
      ))}
    </div>
  );
};

export default VideoContainer;
