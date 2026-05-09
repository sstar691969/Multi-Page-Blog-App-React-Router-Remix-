

import { Link } from "react-router";
import { posts } from "../data/posts";

export default function Home() {
  return (
    <div>
      <h1>Blog Posts</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <Link to={`/post/${post.id}`}>
            <h3>{post.title}</h3>
          </Link>
        </div>
      ))}
    </div>
  );
}