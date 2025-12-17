import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import VideoList from "./components/VideoList";

function App() {
    return (
        <div className="app">
            <Header />
            <div className="main-container">
                <Sidebar />
                <main className="content">
                    <div className="categories">
                        <button className="category-btn active">Все</button>
                        <button className="category-btn">Музыка</button>
                        <button className="category-btn">Игры</button>
                        <button className="category-btn">Новости</button>
                        <button className="category-btn">Спорт</button>
                        <button className="category-btn">Обучение</button>
                        <button className="category-btn">Фильмы</button>
                        <button className="category-btn">Технологии</button>
                        <button className="category-btn">Кулинария</button>
                        <button className="category-btn">Путешествия</button>
                    </div>
                    <VideoList />
                </main>
            </div>
        </div>
    );
}

export default App;