import "./scanchat.scss";
import ChatWrapper from "../../components/scanChat/chatWrapper/ChatWrapper";
import { useEffect, useState } from "react";
import { interestTags } from "../../mockData";
import { useNavigate } from "react-router-dom";

const ScanChat = () => {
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
      <div className="scan-chat">
        {isScanning ? (
          <div className="scanning">
            <img src="/scan-icon.png" alt="" />
            <span>Scanning chat...</span>
          </div>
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
                    <div className="item">
                      <span onClick={() => handleSelectedRange("50km")}>
                        50km
                      </span>
                      <span onClick={() => handleSelectedRange("80km")}>
                        80km
                      </span>
                    </div>
                    <div className="item">
                      <span onClick={() => handleSelectedRange("120km")}>
                        120km
                      </span>
                      <span onClick={() => handleSelectedRange("Wider scan")}>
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
                    {interestTags.map((tag) => (
                      <div key={tag.id}>
                        <div
                          className="i-tag"
                          onClick={() => toggleCategory(tag.id)}
                        >
                          <span className="it-left">{tag.category}</span>
                          <img
                            src={
                              openCategoryId === tag.id
                                ? "/arrow-icon2.png"
                                : "/arrow-icon.png"
                            }
                            alt=""
                          />
                        </div>
                        {openCategoryId === tag.id && (
                          <div className="tag">
                            {tag.tags.map((t) => (
                              <div className="inner-tags" key={t.id}>
                                <input type="checkbox" />
                                <span>{t.tag}</span>
                              </div>
                            ))}
                          </div>
                        )}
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
              <button onClick={() => navigate("/")}>Back</button>
              <button onClick={handleScanning} className="scan">
                Scan
              </button>
            </div>
          </div>
        )}
      </div>
    </ChatWrapper>
  );
};

export default ScanChat;
