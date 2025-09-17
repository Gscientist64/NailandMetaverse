import { useState } from "react";
import "./scan-setup.scss";
import { useNavigate } from "react-router-dom";
import { interestTags } from "../../../mockData";
import ChatWrapper from "../../../components/scanChat/chatWrapper/ChatWrapper";
import CommunityBar from "../../../components/scanChat/communityBar/CommunityBar";

const ScanSetup = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [isdistanceOpen, setIsDistanceOpen] = useState(false);
  const [isInterestOpen, setIsInterestOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState("");
  const [openCategoryId, setOpenCategoryId] = useState(null);

  const navigate = useNavigate();

  const handleSelectedRange = (range) => {
    setSelectedRange(range);
    setIsDistanceOpen((prev) => !prev);
  };

  const handleRangeToggle = () => {
    setIsDistanceOpen((prev) => !prev);
    setIsInterestOpen(false);
  };

  const handleInterestToggle = () => {
    setIsInterestOpen((prev) => !prev);
    setIsDistanceOpen(false);
    setOpenCategoryId(null);
  };

  const toggleCategory = (categoryId) => {
    setOpenCategoryId((prevId) => (prevId === categoryId ? null : categoryId));
  };

  const handleScanning = () => {
    setIsScanning(true);
    setTimeout(() => {
      navigate("/scan-chat/scan-results");
    }, 2000);
  };

  return (
    <ChatWrapper>
      <div className="scan-setup">
        <CommunityBar />
        <div className="s-setup-wrapper">
          <span
            className="cancel-setup"
            // onClick={() => setIsScanSetup(false)}
          >
            X
          </span>
          {isScanning ? (
            <div className="scanning"></div>
          ) : (
            <div
              className="sc-wrapper"
              style={{ gap: isInterestOpen && "100px" }}
            >
              <div className="settings">
                <div className="setting">
                  <div className="s-left">
                    <img src="/s-icon1.png" alt="" />
                    <span>Allow your location settings turn on</span>
                  </div>
                  <div className="s-right">
                    <img
                      className="action-img"
                      src="/location-toggle-icon.png"
                      alt=""
                    />
                  </div>
                </div>

                <div className="setting radius-search">
                  {isdistanceOpen && (
                    <div className="distances">
                      <span
                        onClick={() => setIsDistanceOpen((prev) => !prev)}
                        className="distance-cancel"
                      >
                        X
                      </span>
                      <div className="distance-item">
                        <span onClick={() => handleSelectedRange("50km")}>
                          50km
                        </span>
                        <span
                          style={{ marginRight: "26px" }}
                          onClick={() => handleSelectedRange("80km")}
                        >
                          80km
                        </span>
                      </div>
                      <div className="distance-item">
                        <span onClick={() => handleSelectedRange("120km")}>
                          120km
                        </span>
                        <span
                          style={{ marginRight: "26px" }}
                          onClick={() => handleSelectedRange("Wider scan")}
                        >
                          Wider scan
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="s-left">
                    <img src="/s-icon4.png" alt="" />
                    <span>Adjust your search radius</span>
                  </div>
                  <div className="s-right">
                    {selectedRange ? (
                      <span
                        className="selected-range"
                        onClick={handleRangeToggle}
                      >
                        {selectedRange}
                      </span>
                    ) : isdistanceOpen ? (
                      <img
                        onClick={handleRangeToggle}
                        className="action-img"
                        src="/arrow-icon2.png"
                        alt=""
                      />
                    ) : (
                      <img
                        onClick={handleRangeToggle}
                        className="action-img"
                        src="/arrow-icon.png"
                        alt=""
                      />
                    )}
                  </div>
                </div>

                <div className="setting interest">
                  {isInterestOpen && (
                    <div className="interest-tags">
                      <span
                        onClick={() => setIsInterestOpen(false)}
                        className="tag-cancel"
                      >
                        X
                      </span>
                      {interestTags.map((tag, index) => (
                        <div key={tag.id}>
                          <div
                            className="i-tag"
                            onClick={() => toggleCategory(tag.id)}
                          >
                            <span
                              className="it-left"
                              style={{ marginTop: tag.id === 1 && "-30px" }}
                            >
                              {tag.category}
                            </span>
                          </div>
                          <div className="tag">
                            {tag.tags.map((t) => (
                              <div className="inner-tags" key={t.id}>
                                <input type="checkbox" />
                                <span>{t.tag}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="s-left">
                    <img src="/s-icon3.png" alt="" />
                    <span>Refine your search interest</span>
                  </div>
                  <div className="s-right">
                    {isInterestOpen ? (
                      <img
                        onClick={handleInterestToggle}
                        className="action-img"
                        src="/arrow-icon2.png"
                        alt=""
                      />
                    ) : (
                      <img
                        onClick={handleInterestToggle}
                        className="action-img"
                        src="/arrow-icon.png"
                        alt=""
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="buttons">
                <button onClick={() => navigate(-1)}>Back</button>
                <button onClick={handleScanning} className="scan">
                  Scan
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ChatWrapper>
  );
};

export default ScanSetup;
