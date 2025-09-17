import React, { useState } from "react";
import "./postModal.scss";
import { IoIosArrowBack } from "react-icons/io";
import { BsEmojiSmile } from "react-icons/bs";
import EmojiPicker from "emoji-picker-react";
import { useForm } from "react-hook-form";
import { modalClose } from "../../redux/slices/ModalSlice";
import { useDispatch } from "react-redux";
import OptionModal from "./optionModal/OptionModal";
import { createPost } from "../../api/posts";

const PostModal = () => {
  const dispatch = useDispatch();
  const [emojiClicked, setEmojiClicked] = useState(false);
  const [option, setOption] = useState(false);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, setValue } = useForm();

  const closeModal = () => dispatch(modalClose(false));
  const closeOptionsModal = () => setOption(false);

  const handleEmojiClicked = (emojiData) => {
    setValue("message", (prev) => (prev || "") + (emojiData?.emoji || ""));
  };

  const onSubmit = async (data) => {
    const text = (data?.message || "").trim();
    if (!text && images.length === 0) {
      alert("Type something or attach an image.");
      return;
    }
    if (loading) return;
    setLoading(true);
    try {
      const created = await createPost(text, images);
      const postObj = created?.post || created;
      if (postObj) {
        window.dispatchEvent(new CustomEvent("post:created", { detail: postObj }));
      }
      dispatch(modalClose(false));
      setImages([]);
      setValue("message", "");
    } catch (err) {
      console.error("Create post failed:", err);
      alert(err?.response?.data?.error || err?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-container" onClick={closeModal}>
      <div className="modal-post app-bg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header flex items-center justify-between">
          <button className="close-btn" onClick={closeModal} aria-label="Close">
            <IoIosArrowBack />
          </button>
          <h4>Create Post</h4>
          <div style={{ width: 32 }} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="modal-body">
          <textarea
            {...register("message")}
            placeholder="What's on your mind?"
            rows={4}
          />
          <div className="image-picker">
            <input
              type="file"
              multiple
              onChange={(e) => setImages(Array.from(e.target.files || []))}
            />
          </div>
          <div className="footer-actions">
            <button type="button" onClick={() => setEmojiClicked((v) => !v)}>
              <BsEmojiSmile />
            </button>
            <button type="button" onClick={() => setOption(true)}>More</button>
            <button className="submit-btn" type="submit" disabled={loading}>
              {loading ? "Posting..." : "Post"}
            </button>
          </div>
        </form>

        {emojiClicked && (
          <div className="emoji-picker">
            <EmojiPicker onEmojiClick={handleEmojiClicked} />
          </div>
        )}

        {option && <OptionModal onClose={closeOptionsModal} />}
      </div>
    </div>
  );
};

export default PostModal;
