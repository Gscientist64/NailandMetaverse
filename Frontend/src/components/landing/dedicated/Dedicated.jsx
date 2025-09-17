import React from 'react';
import "./dedicated.scss";

const Dedicated = () => {
  const dedicateRoles = []; // Empty array until real data is available

  return (
    <div>
      <div className="dedicated-content">
        <h5>Have you met our Dedicated Team</h5>
        <img src="question.png" alt="" />
      </div>
      <div className="dedicated-role">
        {dedicateRoles.length > 0 ? (
          dedicateRoles.map((role, index) => (
            <div key={index}>
              <img src={role.imgSrc} alt="" />
            </div>
          ))
        ) : (
          <p>No team members yet.</p>
        )}
      </div>
    </div>
  );
};

export default Dedicated;
