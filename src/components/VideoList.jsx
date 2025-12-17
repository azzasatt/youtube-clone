import { useState, useEffect } from "react";
import VideoItem from "./VideoItem";
import { videos } from "../data/mockData";

function VideoList() {
    const [videoList, setVideoList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Имитация загрузки данных
        setTimeout(() => {
            setVideoList(videos);
            setLoading(false);
        }, 500);
    }, []);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Загрузка видео...</p>
            </div>
        );
    }

    return (
        <div className="video-grid">
            {videoList.map((video) => (
                <VideoItem key={video.id} video={video} />
            ))}
        </div>
    );
}

export default VideoList;