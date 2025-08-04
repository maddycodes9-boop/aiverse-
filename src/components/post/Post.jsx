import "./post.scss";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import moment from "moment";
import { Link } from "react-router-dom";

import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteOutlinedIcon from "@mui/icons-material/FavoriteOutlined";
import TextsmsOutlinedIcon from "@mui/icons-material/TextsmsOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

import Comments from "../comments/Comments";

const Post = ({ post }) => {
  const [commentOpen, setCommentOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { currentUser } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const { data: userData } = useQuery(["user", post.userId], () =>
    makeRequest.get("/users/find/" + post.userId).then((res) => res.data)
  );

  const { data: likes } = useQuery(["likes", post.id], () =>
    makeRequest.get("/likes?postId=" + post.id).then((res) => res.data)
  );

  const likeMutation = useMutation(
    (liked) =>
      liked
        ? makeRequest.delete("/likes?postId=" + post.id)
        : makeRequest.post("/likes", { postId: post.id }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["likes"]);
      },
    }
  );

  const deleteMutation = useMutation(
    () => makeRequest.delete("/posts/" + post.id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["posts"]);
      },
    }
  );

  const handleLike = () => {
    likeMutation.mutate(likes?.includes(currentUser.id));
  };

  const handleDelete = () => {
    deleteMutation.mutate();
  };

  return (
    <div className="post">
      <div className="postHeader">
        <Link
          to={`/profile/${post.userId}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <img className="avatar" src={userData?.profilePic} alt="avatar" />
        </Link>
        <div className="userInfo">
          <span className="name">{userData?.name}</span>
          <span className="time">{moment(post.createdAt).fromNow()}</span>
        </div>
        {post.userId === currentUser.id && (
          <div className="moreMenu">
            <MoreHorizIcon onClick={() => setMenuOpen(!menuOpen)} />
            {menuOpen && (
              <button className="deleteBtn" onClick={handleDelete}>
                Delete
              </button>
            )}
          </div>
        )}
      </div>

      <div className="postImage">
        <img src={post.img} alt="Post" />
      </div>

      <div className="postContent">
        <div>
          <div className="caption">{post.caption}</div>
          <div className="desc">{post.desc}</div>
        </div>
        <div className="actions">
          {likes?.includes(currentUser.id) ? (
            <FavoriteOutlinedIcon className="icon liked" onClick={handleLike} />
          ) : (
            <FavoriteBorderOutlinedIcon className="icon" onClick={handleLike} />
          )}
          <TextsmsOutlinedIcon
            className="icon"
            onClick={() => setCommentOpen(!commentOpen)}
          />
          <span className="likeCount">{likes?.length || 0} likes</span>
        </div>
      </div>

      {commentOpen && <Comments postId={post.id} />}
    </div >
  );
};

export default Post;
