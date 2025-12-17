function VideoItem({ video }) {
    return (
        <div className="video-item">
            <div className="video-thumbnail">
                <img 
                    src={video.thumbnail_url} 
                    alt={video.title}
                    className="thumbnail-image"
                />
                <div className="video-duration">{video.duration}</div>
                <div className="video-hover">
                    <button className="play-btn">▶</button>
                </div>
            </div>
            
            <div className="video-info">
                <div className="video-avatar">
                    <img 
                        src={video.channel.avatar_url} 
                        alt={video.channel.name}
                    />
                </div>
                
                <div className="video-details">
                    <h3 className="video-title" title={video.title}>
                        {video.title}
                    </h3>
                    <div className="channel-info">
                        <span className="channel-name">
                            {video.channel.name}
                            {video.channel.verified && (
                                <span className="verified-badge">✓</span>
                            )}
                        </span>
                    </div>
                    <div className="video-stats">
                        <span>{video.views}</span>
                        <span className="dot">•</span>
                        <span>{video.uploaded_ago}</span>
                    </div>
                </div>
                
                <button className="video-menu-btn" title="Ещё">
                    <span>⋯</span>
                </button>
            </div>
        </div>
    );
}

export default VideoItem;