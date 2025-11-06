import { getAllPosts } from '@/lib/posts';

export default function BlogList() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-pink-50">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-transparent bg-clip-text">
            我的博客
          </h1>
          <div className="flex gap-8">
            <a href="/" className="text-gray-600 hover:text-emerald-600 transition-colors">首页</a>
            <a href="/blog" className="text-emerald-600 font-medium">文章</a>
            <a href="/about" className="text-gray-600 hover:text-emerald-600 transition-colors">关于</a>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* 页面标题 */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">所有文章</h2>
          <p className="text-gray-600 text-lg">共 {posts.length} 篇文章</p>
        </div>
        
        {/* 文章网格 */}
        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <a 
              key={post.slug} 
              href={`/blog/${post.slug}`}
              className="group"
            >
              <article className="bg-white rounded-2xl shadow-lg p-8 h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                {/* 日期标签 */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  {new Date(post.date).toLocaleDateString('zh-CN', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
                
                {/* 标题 */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {post.title}
                </h3>
                
                {/* 摘要 */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                
                {/* 阅读更多 */}
                <div className="flex items-center gap-2 text-emerald-600 font-medium">
                  阅读全文
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </article>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}