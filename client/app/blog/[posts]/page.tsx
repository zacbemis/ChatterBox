import { use } from "react";

export default function BlogPostPage( {params}: {params: Promise<{posts: string}>} ) {
    const { posts } = use(params);
    return (
        <div>
            <h1>{posts}</h1>
            <p>get content from db</p>
        </div>
    )
}