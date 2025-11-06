import { getPostBySlug, getAllPosts } from '@/lib/posts';
import ReactMarkdown from 'react-markdown';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-transparent bg-clip-text">
            我的博客
          </h1>
          <div className="flex gap-8">
            <a href="/" className="text-gray-600 hover:text-emerald-600 transition-colors">首页</a>
            <a href="/blog" className="text-gray-600 hover:text-emerald-600 transition-colors">文章</a>
            <a href="/about" className="text-gray-600 hover:text-emerald-600 transition-colors">关于</a>
          </div>
        </div>
      </nav>

      {/* 文章容器 */}
      <article className="max-w-4xl mx-auto px-6 py-16">
        {/* 返回按钮 */}
        <a 
          href="/blog"
          className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-8 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          返回文章列表
        </a>

        {/* 文章卡片 */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          {/* 文章头部 - 带渐变背景 */}
          <header className="bg-gradient-to-br from-emerald-500 to-pink-500 px-12 py-16 text-white">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-3 h-3 bg-white/60 rounded-full"></span>
              <time className="text-white/90 font-medium">
                {new Date(post.date).toLocaleDateString('zh-CN', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </time>
            </div>
            <h1 className="text-5xl font-bold leading-tight">
              {post.title}
            </h1>
          </header>

          {/* 文章正文 */}
          <div className="px-12 py-16">
            <div className="prose prose-lg prose-slate max-w-none
              prose-headings:text-gray-900 prose-headings:font-bold
              prose-h1:text-4xl prose-h1:mb-6
              prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4
              prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-emerald-600 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-gray-900 prose-strong:font-bold
              prose-ul:my-6 prose-li:text-gray-700
              prose-code:text-emerald-600 prose-code:bg-emerald-50 prose-code:px-2 prose-code:py-1 prose-code:rounded
            ">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
          </div>

          {/* 文章底部 */}
          <footer className="px-12 py-8 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <a 
                href="/blog"
                className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium group"
              >
                <span className="group-hover:-translate-x-1 transition-transform">←</span>
                查看更多文章
              </a>
              <button className="text-gray-600 hover:text-gray-900">
                分享 ↗
              </button>
            </div>
          </footer>
        </div>
      </article>
    </main>
  );
}