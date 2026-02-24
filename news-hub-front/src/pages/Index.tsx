import { useQuery } from "@tanstack/react-query";
import { fetchArticles } from "@/services/api";
import NewsCard from "@/components/NewsCard";
import { Zap, Loader2 } from "lucide-react";

const Index = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["articles"],
    queryFn: () => fetchArticles(1, 20),
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-2.5 px-4 py-4">
          <Zap className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            News<span className="text-primary">Hub</span>
          </h1>
        </div>
      </header>

      {/* News Grid */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <p className="text-lg font-medium">Failed to load articles</p>
            <p className="text-sm mt-1">Make sure the backend is running on port 5001</p>
          </div>
        )}

        {data && data.articles.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <p className="text-lg font-medium">No articles yet</p>
            <p className="text-sm mt-1">Run the news fetch script to load real articles</p>
          </div>
        )}

        {data && data.articles.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.articles.map((article) => (
              <NewsCard key={article._id} article={article} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
