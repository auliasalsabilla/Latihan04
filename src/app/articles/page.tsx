import { getArticles } from "./services/getarticles";
import Card from "./components/card_article";

interface Article {
  id: number;
  title: string;
  urlimage: string;
  description: string;
  author: string;
}

export default async function ArticlesPage() {
  const articles: Article[] = await getArticles();

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Daftar Artikel
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles && articles.length > 0 ? (
          articles.map((article) => (
            <li key={article.id} className="list-none">
              <Card
                img={article.urlimage}
                title={article.title}
                desc={article.description}
                author={article.author}
              />
            </li>
          ))
        ) : (
          <p className="text-center text-gray-500">Tidak ada artikel tersedia.</p>
        )}
      </div>
    </div>
  );
}
