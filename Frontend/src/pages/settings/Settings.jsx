import { useDispatch } from "react-redux";
import ChatWrapper from "../../components/scanChat/chatWrapper/ChatWrapper";
import { FiPhoneCall } from "react-icons/fi";
import { SlCalender } from "react-icons/sl";
import { IoEyeOutline } from "react-icons/io5";
import { MdOutlineLocationOn } from "react-icons/md";
import { MdOutlineVpnKey } from "react-icons/md";
import { MdLockOutline } from "react-icons/md";
import { MdOutlineAutoDelete } from "react-icons/md";
import "./settings.scss";
import { modalClose } from "../../redux/slices/ModalSlice";

const Settings = ()=>{
   return(
   <ChatWrapper type="settings">
      <div className="settings-overlay">
      <div className="settings-modal">
        <button className="close-btn" >×</button>
        <div className="header">
          <img src="/profile-picture.png" alt="profile" />
          <div>
            <h5>Rapheal Stone</h5>
            <p>@mobups</p>
          </div>
        </div>
        <div className="section">
          <h6>Privacy</h6>
          <p><span><FiPhoneCall /></span>Phone number  </p>
          <p><span><SlCalender /></span>Date of birth  </p>
          <p><span><IoEyeOutline /></span>Last seen/online</p>
          <p><span><MdOutlineLocationOn />
          </span>Location</p>
        </div>
        <div className="section">
          <h6>Security</h6>
          <p><span><MdOutlineVpnKey /></span>Two-step verification</p>
          <p><span><MdLockOutline /></span>Passcode Lock</p>
          <p><span><MdOutlineAutoDelete /></span>Auto Delete Message</p>
        </div>
      </div>
    </div>
   </ChatWrapper>
 );
};

export default Settings;