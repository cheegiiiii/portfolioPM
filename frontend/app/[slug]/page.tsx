import {PortableText, type SanityDocument} from "next-sanity"
import type { SanityImageSource } from "@sanity/image-url"
import imageUrlBuilder from "@sanity/image-url"
import {client} from "@/sanity/client"
import Link from 'next/link'

const POSTS_QUERY = `*[_type == "post" && slug.current == $slug][0]]`
const {projectId, dataset} = client.config()
const urlFor = (source: SanityImageSource) =>
    projectId && dataset 
        ? imageUrlBuilder({projectId, dataset}).image(source) 
        : null;

const options = {next:{revalidate:30}}

export default async function PostPage({params}: {params:Promise<{slug: string}>}){
    const post = await client.fetch<SanityDocument>(POSTS_QUERY,await params, options)
    const postImageUrl = post.image ? urlFor(post.image)?.width(550).height(310).url():null;
    return(
        <main>
            <Link href={"/"} className="hover:underline"> Back to posts</Link>
            {postImageUrl &&(
                <img src={postImageUrl} alt={post.title} />
            )}
            <h1>{post.title}</h1>
            <div>
                {Array.isArray(post.body) && <PortableText value={post.body}/>}
            </div>
        </main>

)
}