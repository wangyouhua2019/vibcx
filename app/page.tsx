export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      {/* 导航栏 - 透明玻璃效果 */}
      <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">✨ 我的博客</h1>
          <div className="flex gap-8">
            <a href="/" className="text-white/80 hover:text-white transition-colors">首页</a>
            <a href="/blog" className="text-white/80 hover:text-white transition-colors">文章</a>
            <a href="/about" className="text-white/80 hover:text-white transition-colors">关于</a>
          </div>
        </div>
      </nav>

      {/* 主内容区 */}
      <div className="pt-24 px-6">
        {/* Hero 区域 */}
        <div className="max-w-4xl mx-auto text-center py-32">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-emerald-500/20 backdrop-blur-sm rounded-full text-emerald-200 text-sm font-medium border border-emerald-400/30 mb-8">
              欢迎来到我的数字花园 🌱
            </span>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, 我是
            <span className="bg-gradient-to-r from-emerald-400 to-pink-400 text-transparent bg-clip-text"> 你的名字</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            在这里记录我的学习、思考和创作。探索技术，分享见解，连接世界。
          </p>
          <a 
            href="/blog"
            className="group inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
          >
            开始阅读
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        {/* 装饰性元素 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </main>
  );
}