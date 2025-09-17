import React, { useRef, useState } from "react";
import Webcam from "react-webcam";

const TakePhotoModal = ({ onCapture, onClose }) => {
  const webcamRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);

  const videoConstraints = {
   width: 1280,
   height: 720,
   facingMode: "user",
 };

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
    onCapture(imageSrc);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width={300}
          videoConstraints={videoConstraints}
          onUserMediaError={(err) => console.error("Camera error:", err)}
        />
        <div className="actions">
          <button onClick={capture}>Capture</button>
          <button onClick={onClose}>Close</button>
        </div>
        {capturedImage && <img src={capturedImage} alt="Captured" />}
      </div>
    </div>
  );
};

export default TakePhotoModal;