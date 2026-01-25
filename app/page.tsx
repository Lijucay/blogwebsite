import Image from "next/image";
import { getSortedPostsData } from "@/lib/posts";
import Logo from '@/public/logo_icon.png';

export default async function Home({ searchParams }: { searchParams: { filter? : string } }) {
  const allPosts = await getSortedPostsData();
  const activeFilter = searchParams.filter || 'all';

  const filteredPosts = activeFilter === 'all' ? allPosts :
      allPosts.filter(post => post.category.toLowerCase() === activeFilter.toLowerCase())

  return (
      <div className="w-4/5 mx-auto">
        <header className="flex flex-row items-center w-4/5 mx-auto mt-5">
          <a href="/" className="flex flex-row hover:opacity-80 focus:opacity-60">
              <Image className="pointer-events-none select-none" src={Logo.src} width={30} height={30} alt="logo" />
          </a>
        </header>
          <nav className="flex gap-4 mb-8 mt-10 w-100 mx-auto">
              {['all', 'damier', 'qwotable', 'node_to_self'].map(f => (
                  <a key={f} href={`?filter=${f}`} className={`px-4 py-2 rounded-full ${activeFilter === f ? 'bg-black text-white' : 'bg-gray-200'}`}>
                      {f.charAt(0).toUpperCase() + f.slice(1).replaceAll('_', ' ')}
                  </a>
              ))}
          </nav>

          <div className="grid gap-4">
              {filteredPosts.map(post => (
                  <a href={`/blog/${post.id}`} key={post.id} className="border p-4 rounded shadow">
                      <span className="text-xs font-mono uppercase text-black">{post.category.replaceAll('_', ' ')}</span>
                      <h2 className="google-sans-flex-title text-xl font-bold">{post.title}</h2>
                      <p className="text-black">{post.date.toString()}</p>
                  </a>
              ))}
          </div>
      </div>
  );
}
