import { sidebarItems } from "../data/mockData";

function Sidebar() {
    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                {sidebarItems.map((item) => (
                    <div key={item.id}>
                        {item.separator && <div className="sidebar-separator"></div>}
                        <button 
                            className={`sidebar-item ${item.id === 1 ? 'active' : ''}`}
                            title={item.name}
                        >
                            <span className="sidebar-text">{item.name}</span>
                            {item.subscribed && <span className="subscribed-dot"></span>}
                        </button>
                    </div>
                ))}
            </nav>
            
            <div className="sidebar-footer">
                <p className="sidebar-title">Подписки</p>
                {sidebarItems
                    .filter(item => item.subscribed)
                    .map((item) => (
                        <button key={item.id} className="sidebar-channel">
                            <span className="channel-avatar">
                                {item.name.split(' ').map(word => word[0]).join('').substring(0, 2)}
                            </span>
                            <span className="channel-name">{item.name}</span>
                        </button>
                    ))
                }
            </div>
        </aside>
    );
}

export default Sidebar;