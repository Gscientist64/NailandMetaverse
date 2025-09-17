import { useEffect, useRef, useState } from "react";
import { interestTags } from "../../../mockData";
import "./interestTags.scss";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../../api/axiosInstance";
import { getStoredToken, removeToken } from "../../../api/requestHandler";
import { Paths } from "../../../utilities/path";

const InterestTags = () => {
  const [interestsData, setInterestsData] = useState([]);
  const selectedTagRef = useRef([]);
  const [, forceUpdate] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userToken = getStoredToken();

  const getInterestTags = async () => {
    if (userToken) {
      try {
        setLoading(true);
        const response = await axiosInstance.get("interests", {
          headers: { Authorization: `Bearer ${userToken}` },
        });
        console.log(response.data);
        setInterestsData(response.data);
        setLoading(false);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate(`${Paths.AUTH_ROUTE}/${Paths.REGISTER_ROUTE}`);
          removeToken();
          alert("Session expired, please re-register");
        } else if (error.message === "Network Error") {
          alert("Check your internet connection");
        }
      }
    }
  };

  const handleSelect = (mainInterest, tag) => {
    const selected = selectedTagRef.current;

    const existing = selected.find(item => item.name === mainInterest.name);

    if (existing) {
      const isSelected = existing.sub_interests.includes(tag.name);
      if (isSelected) {
        existing.sub_interests = existing.sub_interests.filter(sub => sub !== tag.name);
        if (existing.sub_interests.length === 0) {
          selectedTagRef.current = selected.filter(item => item.name !== mainInterest.name);
        }
      } else {
        if (existing.sub_interests.length >= 3) {
          alert(`Maximum 3 sub-interests allowed for ${mainInterest.name}`);
          return;
        }
        existing.sub_interests.push(tag.name);
      }
    } else {
      if (selected.length >= 5) {
        alert("Interest tags should not exceed a maximum of 5 categories.");
        return;
      }
      selected.push({ name: mainInterest.name, sub_interests: [tag.name] });
    }

    forceUpdate(n => n + 1);
  };

  const isChecked = (mainInterest, tagName) => {
    const existing = selectedTagRef.current.find(item => item.name === mainInterest.name);
    return existing ? existing.sub_interests.includes(tagName) : false;
  };

  const handleContinue = async () => {
    if (userToken) {
      try {
        const response = await axiosInstance.patch(
          "interests",
          { interests: selectedTagRef.current },
          { headers: { Authorization: `Bearer ${userToken}` } }
        );
        const {message}=response.data;
        if(message){
          navigate(Paths.LANDING_ROUTE)
        }
        
      } catch (error) {
        console.log(error);
        alert("Failed to save interests. Please try again.");
      }
    }
  };

  useEffect(() => {
    getInterestTags();
  }, []);

  return (
    <div className="interest-tags">
      <div className="itags-top">
        <h2>Interest Tag</h2>
        <p>
          Select at least 3 and a maximum of 5 tags from up to 3 different
          interest categories. This helps us personalize your experience.
        </p>
      </div>

      <div className="itags-bottom">
        <ul>
          {interestsData?.map((interestTag) => (
            <li key={interestTag.id}>
              <span className="cat-name">{interestTag.name}</span>
              <div className="tags">
                {interestTag.sub_interests.map((tag, index) => (
                  <div className="tag-container" key={index}>
                    <input
                      type="checkbox"
                      checked={isChecked(interestTag, tag.name)}
                      onChange={() => handleSelect(interestTag, tag)}
                    />
                    <span className="tag">{tag.name.name}</span>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <button onClick={handleContinue}>Continue to set up profile</button>
      </div>
    </div>
  );
};

export default InterestTags;