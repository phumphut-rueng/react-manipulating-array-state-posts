import { useState } from "react";
import { postData } from "../raw-data/post-data";



function Posts() {
  const [posts, setPosts] = useState(postData);

  function handleLike(id){
    const newLike = posts.map((post)=>{
      if(post.id === id){
        return {...post,likes: post.likes +1}
      }
      return post;
    })
    setPosts(newLike)
  }

  function handleDisLike(id){
    const newlike = posts.map((post)=>{
      if(post.id === id){
        if(post.likes> 0){
          return {...post,likes: post.likes -1}
        }
      }
      return post;
    })
    setPosts(newlike)
  }

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      {
        posts.map((post,index)=>(
        <div class="post-list" key={post.id}>
        <div class="post-item">
          <div class="post-header">
            <h2>Post Title #{index+1}</h2>
            <div class="post-social-media-stats">
              <span class="stats-topic">Likes: </span>
              <span class="post-likes">{post.likes}</span>
            </div>
          </div>
          <p class="post-content">
            {post.content}
          </p>
          <div class="post-actions">
            <button class="like-button" onClick={()=>handleLike(post.id)}>Like</button>
            <button class="dislike-button" onClick={()=>handleDisLike(post.id)}>Dislike</button>
          </div>
        </div>
      </div>
        ))
      }
    </div>
  );
}

export default Posts;
