

import { useParams, useNavigate } from "react-router";
import { posts } from "../data/posts";

export default function Post() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const post = posts.find(
    (p) => p.id === Number(postId)
  );

  if (!post) {
    return <h1>Post Not Found</h1>;
  }

  return (
    <div>
      <h1>{post.title}</h1>

      <p>{post.content}</p>

      <button onClick={() => navigate("/")}>
        Return to Feed
      </button>
    </div>
  );
}