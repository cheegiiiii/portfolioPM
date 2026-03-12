import Image from "next/image";
import { type SanityDocument } from "next-sanity";
import {client} from "@/sanity/client"
import Link from "next/link";

const POSTS_QUERY = `
*[_type == "post" && defined(slug.current)]|order(publishedAt desc)[0...12]{_id, title, slug, publishedAt}
`
const options = {next:{revalidate:30}};

export default async function Home() {
const posts = await client.fetch<SanityDocument[]>(POSTS_QUERY,{}, options)
  return (
    <div className="flex min-h-screen items-center justify-center bg-black font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-black dark:bg-black sm:items-start">
      <div className="text-white">
      {posts.map((post) => (
        <div key={post._id}>
          <Link href={`/${post.slug.current}`}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
          </Link>
        </div>
      ))}
      </div>
      </main>
    </div>
  );
}
