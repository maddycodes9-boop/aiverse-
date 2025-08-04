import "./share.scss";
import { useContext, useState, useRef, useEffect } from "react";
import { AuthContext } from "../../context/authContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";

const Share = () => {
  const { currentUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({ caption: "", description: "" });
  const [isExpanded, setIsExpanded] = useState(false);
  const textareaRef = useRef(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isExpanded && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isExpanded]);

  const mutation = useMutation(
    async () => {
      const response = await makeRequest.post("/posts", formData, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["posts"]);
        setFormData({ caption: "", description: "" });
        setIsExpanded(false);
      },
      onError: (error) => {
        console.error("Post creation failed:", error);
      },
    }
  );

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.caption && !formData.description) return;
    mutation.mutate();
  };

  return (
    <div className="share">
      <div className="container">
        <div className="top">
          <img src={currentUser.profilePic} alt="Profile" />
          <input
            type="text"
            name="caption"
            placeholder={`What's on your mind, ${currentUser.name}?`}
            onClick={() => setIsExpanded(true)}
            onChange={handleChange}
            value={formData.caption}
          />
        </div>

        {isExpanded && (
          <>
            <div className="expanded-content">
              <textarea
                ref={textareaRef}
                name="description"
                placeholder="Add a detailed description (used for image generation)..."
                value={formData.description}
                onChange={handleChange}
                rows={4}
              />
            </div>
            <hr />
            <div className="bottom">
              <div className="right">
                <button type="button" onClick={() => setIsExpanded(false)}>
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={mutation.isLoading || (!formData.caption && !formData.description)}
                >
                  {mutation.isLoading ? "Posting..." : "Share"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Share;