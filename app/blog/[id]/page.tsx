import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { blogPosts as staticBlogPosts } from '@/lib/data';
import { getBlogPostById, getBlogPosts } from '@/lib/database';

interface BlogDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  // Await params first (Next.js 16 requirement)
  const { id } = await params;
  
  // Try to fetch from database, fallback to static data
  let post, blogPosts;
  
  try {
    post = await getBlogPostById(id);
    if (!post) {
      post = staticBlogPosts.find(p => p.id === id);
    }
    blogPosts = await getBlogPosts();
    if (blogPosts.length === 0) {
      blogPosts = staticBlogPosts;
    }
  } catch (error) {
    console.error('Database error, using static data:', error);
    post = staticBlogPosts.find(p => p.id === id);
    blogPosts = staticBlogPosts;
  }

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-12 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Artikel
          </Link>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <span className="inline-block px-4 py-2 bg-green-600 text-white rounded-full text-sm font-semibold mb-4">
                {post.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {post.title}
              </h1>
              <div className="flex items-center text-gray-600 mb-8">
                <User className="w-5 h-5 mr-2" />
                <span className="mr-6">{post.author}</span>
                <Calendar className="w-5 h-5 mr-2" />
                <span>
                  {new Date(post.date).toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden mb-12 bg-gradient-to-br from-green-100 to-emerald-100">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl font-bold text-green-600/30">
                  {post.title.charAt(0)}
                </span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                {post.excerpt}
              </p>
              <div className="text-gray-700 leading-relaxed space-y-6">
                <p>
                  {post.content}
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute 
                  irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
                  pariatur.
                </p>
                <p>
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 
                  mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit 
                  voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae 
                  ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
                <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">
                  Kesimpulan
                </h2>
                <p>
                  Dengan memahami manfaat dan cara penggunaan yang tepat, produk herbal dapat menjadi 
                  solusi alami untuk menjaga kesehatan tubuh. Selalu konsultasikan dengan ahli kesehatan 
                  sebelum mengonsumsi produk herbal secara rutin, terutama jika Anda memiliki kondisi 
                  kesehatan tertentu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Artikel Terkait
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {blogPosts
              .filter(p => p.id !== post.id)
              .slice(0, 3)
              .map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.id}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
                >
                  <div className="relative h-48 bg-gradient-to-br from-green-100 to-emerald-100">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-5xl font-bold text-green-600/30">
                        {relatedPost.title.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-green-600 transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{relatedPost.excerpt}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}

