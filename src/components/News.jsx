import { useEffect, useState } from "react";

export default function News() {

  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  const apiKey = import.meta.env.VITE_NEWS_API_KEY;

  useEffect(() => {

    const fetchNews = async () => {

      try {

        const response = await fetch(
          `https://newsapi.org/v2/top-headlines?country=in&apiKey=${apiKey}`
        );

        const data = await response.json();

        console.log(data); // helps debug

        if (data.articles) {
          setNews(data.articles.slice(0, 5));
        } else {
          console.error("No articles found");
        }

      } catch (error) {

        console.error("Error fetching news:", error);

      } finally {

        setLoading(false);

      }

    };

    fetchNews();

  }, [apiKey]);



  return (

    <div>

      {loading ? (

        <p>Loading News...</p>

      ) : news.length === 0 ? (

        <p>No news available</p>

      ) : (

        news.map((item, index) => (

          <p key={index}>
            {item.title}
          </p>

        ))

      )}

    </div>

  );

}
