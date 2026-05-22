import { notFound } from "next/navigation";
import { getArticleById } from "@/lib/articles";
import { ArticleEditor } from "@/components/ArticleEditor";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) notFound();
  return <ArticleEditor initial={article} isEdit />;
}
