import "./profile.scss";
import Posts from "../../components/posts/Posts";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/authContext";
import Update from "../../components/update/Update";

const Profile = () => {
  const [openUpdate, setOpenUpdate] = useState(false);
  const { currentUser } = useContext(AuthContext);
  const userId = parseInt(useLocation().pathname.split("/")[2]);

  const { isLoading, data: userData } = useQuery(["user", userId], () =>
    makeRequest.get("/users/find/" + userId).then((res) => res.data)
  );

  const { data: relationshipData = [], isLoading: rIsLoading } = useQuery(
    ["relationship", userId],
    () =>
      makeRequest
        .get("/relationships?followedUserId=" + userId)
        .then((res) => res.data)
  );

  const queryClient = useQueryClient();

  const mutation = useMutation(
    (following) =>
      following
        ? makeRequest.delete("/relationships?userId=" + userId)
        : makeRequest.post("/relationships", { userId }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["relationship", userId]);
      },
    }
  );

  const handleFollow = () => {
    mutation.mutate(relationshipData.includes(currentUser.id));
  };

  if (isLoading) return <div className="profile loading">Loading profile...</div>;

  return (
    <div className="profile">
      <div className="profileHeader">
        <div className="coverContainer">
          <img src={userData.coverPic} alt="cover" className="coverImg" />
          <img src={userData.profilePic} alt="profile" className="profileImg" />
        </div>

        <div className="profileInfoCard">
          <h2>{userData.name}</h2>

          {userId === currentUser.id ? (
            <button className="editBtn" onClick={() => setOpenUpdate(true)}>
              Edit Profile
            </button>
          ) : rIsLoading ? (
            <p>Loading relationship...</p>
          ) : (
            <button className="followBtn" onClick={handleFollow}>
              {relationshipData.includes(currentUser.id) ? "Following" : "Follow"}
            </button>
          )}
        </div>
      </div>

      <div className="postsSection">
        <Posts userId={userId} />
      </div>

      {openUpdate && <Update setOpenUpdate={setOpenUpdate} user={userData} />}
    </div>
  );
};

export default Profile;