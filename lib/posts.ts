import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// 文章所在目录
const postsDirectory = path.join(process.cwd(), 'content/posts');

// 获取所有文章
export function getAllPosts() {
  // 读取 content/posts 文件夹下所有 .md 文件
  const fileNames = fs.readdirSync(postsDirectory);
  
  const allPostsData = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
      // 文件名作为 slug (去掉 .md)
      const slug = fileName.replace(/\.md$/, '');
      
      // 读取文件内容
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      
      // 用 gray-matter 解析
      const { data, content } = matter(fileContents);
      
      return {
        slug,
        title: data.title,
        date: data.date.toString(),
        excerpt: data.excerpt,
        content
      };
    });
  
  // 按日期排序（新的在前）
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

// 根据 slug 获取单篇文章
export function getPostBySlug(slug: string) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug,
    title: data.title,
    date: data.date.toString(),
    excerpt: data.excerpt,
    content
  };
}