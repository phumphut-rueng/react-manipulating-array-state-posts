import { useState } from "react";

import { postData } from "../raw-data/post-data.js";

function Posts() {
  const [newPostData, setNewPostData] = useState(postData);

  // const addLike = (itemID) => {
  //   const copyPost = [...newPostData];
  //   const indexPost = copyPost.findIndex((item) => {
  //     return item.id === itemID;
  //   });

  //   if (indexPost !== -1) {
  //     copyPost[indexPost].likes += 1;
  //   }

  //   setNewPostData(copyPost);
  // };

  // const diskLike = (itemID) => {
  //   const copyPost = [...newPostData];
  //   const indexPost = copyPost.findIndex((item) => {
  //     return item.id === itemID;
  //   });

  //   if (indexPost !== -1) {
  //     if (copyPost[indexPost].likes > 0) {
  //       copyPost[indexPost].likes -= 1;
  //     }
  //   }

  //   setNewPostData(copyPost);
  // };

  const likeAndDisklike = (itemIndex, actionType) => {
    const copyPost = [...newPostData];

    if (itemIndex !== -1) {
      if (actionType === "LIKE") {
        copyPost[itemIndex].likes += 1;
      } else {
        if (copyPost[itemIndex].likes > 0) {
          copyPost[itemIndex].likes -= 1;
        }
      }
    }

    setNewPostData(copyPost);
  };

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      {newPostData.map((item, index) => {
        return (
          <div class="post-list" key={index}>
            <div class="post-item">
              <div class="post-header">
                <h2>
                  {item.title} #{item.id}
                </h2>
                <div class="post-social-media-stats">
                  <span class="stats-topic">Likes: </span>
                  <span class="post-likes">{item.likes}</span>
                </div>
              </div>
              <p class="post-content">{item.content}</p>
              <div class="post-actions">
                <button
                  class="like-button"
                  onClick={() => {
                    likeAndDisklike(index, "LIKE");
                  }}
                >
                  Like
                </button>
                <button
                  class="dislike-button"
                  onClick={() => {
                    likeAndDisklike(index, "DISLIKE");
                  }}
                >
                  Dislike
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Posts;
