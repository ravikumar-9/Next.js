import BlogDetailsPage from "@/components/Blogs/BlogDetailsPage";

export default async function BlogDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  return <BlogDetailsPage postId={id} />;
}
