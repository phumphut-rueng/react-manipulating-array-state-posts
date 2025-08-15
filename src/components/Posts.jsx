import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  const [_data, _setData] = useState([...postData]);

  const _handleLike = (id) => {
    const tempData = _data.map((e) =>
      e.id === id ? { ...e, likes: e.likes + 1 } : e
    );
    _setData(tempData);
  };
  const _handleDisLike = (id) => {
    const tempData = _data.map((e) =>
      e.id === id && e.likes > 0 ? { ...e, likes: e.likes - 1 } : e
    );
    _setData(tempData);
  };

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">
        {_data &&
          _data.map((e) => (
            <div key={e.id} class="post-item">
              <div class="post-header">
                <h2>{e.title}</h2>
                <div class="post-social-media-stats">
                  <span class="stats-topic">Likes: </span>
                  <span class="post-likes">{e.likes}</span>
                </div>
              </div>
              <p class="post-content">{e.content}</p>
              <div class="post-actions">
                <button class="like-button" onClick={() => _handleLike(e.id)}>
                  Like
                </button>
                <button
                  class="dislike-button"
                  onClick={() => _handleDisLike(e.id)}
                >
                  Dislike
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Posts;
