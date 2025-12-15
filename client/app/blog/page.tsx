
const temp_blogs = [
    {id: 1, title: "Blog 1", content: "Content 1"},
    {id: 2, title: "Blog 2", content: "Content 2"},
    {id: 3, title: "Blog 3", content: "Content 3"},
];

export default function BlogPage() {
    const temp_blogs_list = temp_blogs.map(blog =>
        <div key={blog.id}>
            {blog.title}
        </div>
    )
    return (
        <div>
            <h1>Blog</h1>
            {temp_blogs_list}
        </div>
    )
}