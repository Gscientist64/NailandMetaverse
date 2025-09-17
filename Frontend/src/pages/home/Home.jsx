import HomeProfile from "../../sharedComponents/homeProfile/HomeProfile";
import Messages from "../../sharedComponents/messages/Messages";
import PostNow from "../../sharedComponents/postNow/PostNow";
import Feed from "../../sharedComponents/feed/Feed";
import "./home.scss";
import { useDispatch, useSelector } from "react-redux";
import { modalOpen } from "../../redux/slices/ModalSlice";
import PostModal from "../../sharedComponents/modals/PostModal";
import ChatWrapper from "../../components/scanChat/chatWrapper/ChatWrapper";

const Home = () => {
  const showPostModal = useSelector((state) => state.modal.modalState);
  const dispatch = useDispatch();

  return (
    <ChatWrapper type="home">
      <div className="home">
        {showPostModal && <PostModal />}
        <div className="home-section">
          <div className="content-col">
            <PostNow onModalShow={() => dispatch(modalOpen(true))} />
            <div className="feed-container">
              <Feed />
            </div>
          </div>
        </div>
      </div>
    </ChatWrapper>
  );
};

export default Home;
