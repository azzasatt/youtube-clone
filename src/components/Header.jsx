function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <button className="menu-btn">
                    <span className="menu-icon">☰</span>
                </button>
                <div className="logo">
                    <span className="logo-icon">▶</span>
                    <span className="logo-text">YouTube</span>
                </div>
            </div>
            
            <div className="header-center">
                <div className="search-container">
                    <input 
                        type="text" 
                        className="search-input" 
                        placeholder="Поиск"
                    />
                    <button className="search-btn">
                        <span className="search-icon">⌕</span>
                    </button>
                </div>
                <button className="voice-search-btn" title="Голосовой поиск">
                    <span className="voice-icon">🎤</span>
                </button>
            </div>
            
            <div className="header-right">
                <button className="header-icon-btn" title="Создать">
                    <span className="icon-create">+</span>
                </button>
                <button className="header-icon-btn" title="Уведомления">
                    <span className="icon-notifications">!</span>
                </button>
                <button className="user-btn">
                    <div className="user-avatar">
                        <span>И</span>
                    </div>
                </button>
            </div>
        </header>
    );
}

export default Header;