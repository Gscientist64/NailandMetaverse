import {React, useEffect, useState, useRef} from 'react';
import './FollowersModal.scss';

const FollowersModal = ({  onClose, followers = [], title = "Followers" }) => {
  

  const modalRef = useRef();
  const [position, setPosition] = useState({ top: 0, left: 0 });

  // useEffect(() => {
  //   if (show && anchorRef?.current) {
  //     const rect = anchorRef.current.getBoundingClientRect();
  //     setPosition({
  //       top: rect.bottom + window.scrollY + 8,
  //       left: rect.left + window.scrollX,
  //     });
  //   }
  // }, [show, anchorRef]);

  // if (!show) return null;

  return (
      <div className="followers-modal"
      onClick={(e) => e.stopPropagation()}
       >
        <div className="header">
          <h6>{title}</h6>
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="followers-list">
          {followers.map((follower, idx) => (
            <div key={idx} className="follower-item">
              <img src={follower.avatar} alt={follower.name} />
              <span>{follower.name}</span>
              <div className="actions">
                {title === "Followers" ? (
                  <>
                    <button className="remove">Remove</button>
                    {follower.isFollowingBack !== undefined && (
                      <button>{follower.isFollowingBack ? 'Message' : 'Follow back'}</button>
                    )}
                  </>
                ) : (
                  <button className="remove">Unfollow</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
  );
};

export default FollowersModal;