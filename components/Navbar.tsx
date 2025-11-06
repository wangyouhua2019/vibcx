export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm p-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">我的博客</h1>
        <div className="flex gap-6">
          <a href="/" className="text-gray-600 hover:text-blue-600">首页</a>
          <a href="/blog" className="text-gray-600 hover:text-blue-600">文章</a>
          <a href="/about" className="text-gray-600 hover:text-blue-600">关于</a>
        </div>
      </div>
    </nav>
  );
}