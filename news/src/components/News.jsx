import { useState, useEffect } from 'react';

function News() {
    const [news, setNews] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 6;

    function fetchdata(query) {
        setLoading(true);
        setError(null);

        fetch(`https://newsapi.org/v2/everything?q=${query}&apiKey=b2f3560d9a124bd0976899202e8cfdd1`)
            .then(res => res.json())
            .then(data => {
                setNews(data.articles || []);
                setLoading(false);
            })
            .catch(() => {
                setError("Error fetching news");
                setLoading(false);
            });
    }

    useEffect(() => {
        fetchdata("india"); // default news
    }, []);

    const filteredNews = news.filter(article =>
        article.title.toLowerCase().includes(search.toLowerCase())
    );

    const lastIndex = currentPage * itemsPerPage;
    const firstIndex = lastIndex - itemsPerPage;
    const currentNews = filteredNews.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

    return (
        <div className="news-container">
            <h2> News App</h2>

            <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                placeholder="Search news..."
                className="news-search"
            />
            <button onClick={() => fetchdata(search)} className="news-button">Search</button>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

        <div className="news-grid">
    {currentNews.map((article, index) => (
        <div key={index} className="news-card">
            <img
                src={article.urlToImage || "https://via.placeholder.com/400"}
                alt="news"
            />
            <h4>{article.title}</h4>
            <a href={article.url} target="_blank" rel="noopener noreferrer">
                Read More →
            </a>
        </div>
    ))}
</div>

            <div className="news-pagination">
                <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}>Prev</button>
                <span>Page {currentPage} of {totalPages}</span>
                <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
            </div>
        </div>
    );
}

export default News;