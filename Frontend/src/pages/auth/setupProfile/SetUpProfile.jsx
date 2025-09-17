
import "./setUpProfile.scss";
import { SlPicture } from "react-icons/sl";
import { MdOutlineCameraAlt } from "react-icons/md";
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CountryList from "country-list-with-dial-code-and-flag";
import { getStoredToken } from "../../../api/requestHandler";
import { axiosInstance } from "../../../api/axiosInstance";
import { Paths } from "../../../utilities/path";
import { toast } from "react-toastify";


const SetUpProfile = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [created, setCreated] = useState(false);
  const [IsCreating, setIsCreating] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [stream, setStream] = useState(null);
  const [UserEmail, setUserEmail] = useState('');
  const [UserId, setUserId] = useState('');

  const [countries, setCountries] = useState();
  const [selectedCountry, setSelectedCountry] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [inputs, setInputs] = useState({
    fullName: "",
    userName: "",
    gender: "",
    country: "",
    address: "",
    phone: "",
    bio: "",
  });
  const navigate = useNavigate();
  const { fullName, userName, gender, country, address, phone, bio } =
    inputs;

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };



 

  const handleCreate = () => {
    setIsCreating(true);
    if (!inputs.userName  || !inputs.country || !inputs.gender) {
      toast.error("Username, country and gender are required");
      setIsCreating(false);
      return;
    }
    setCreated(true);
    SetUpProfile()
  };

  const startCamera = async () => {
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      videoRef.current.srcObject = newStream;
      setStream(newStream);
    } catch (err) {
      alert("Unable to access camera.");
    }
  };

  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());
    setStream(null);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      setProfilePic(new File([blob], "captured.png", { type: "image/png" }));
      stopCamera();
      setShowCamera(false);
    });
  };

   const getMe = async()=>{
    const userToken = getStoredToken();
    if(userToken){
      const response = await axiosInstance.get("auth/complete-profile", {headers: {'Authorization': `Bearer ${userToken}`}});
      const {email, id} = response.data;
      setUserEmail(email);
      setUserId(id);
    }
   }

   const SetUpProfile= async()=>{
    const phone_number = `${selectedCountry?.dial_code}${phone}`;
    const payload = {
      full_name: fullName,
      id: UserId,
      email: UserEmail,   
      username: userName,
      bio,
      profile_picture: profilePic,
      country,
      gender,
      phone_number: phone_number,
      address
    };
    const userToken = getStoredToken();
    if(userToken){
      try {
        const response = await axiosInstance.patch(
        "auth/complete-profile",
        payload,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      } catch (error) {
      }
    }
   }

  useEffect(() => {
    if (showCamera) startCamera();
    else stopCamera();

    return () => stopCamera();
  }, [showCamera]);

  useEffect(() => {
    setSelectedCountry(
      CountryList.getAll().find(
        (item) =>
          item.data.name.trim().toLowerCase() === country.trim().toLowerCase()
      )
    );
  }, [country]);

  useEffect(() => {
    getMe();
    setCountries(
      CountryList.getAll().map((country) => ({
        name: country.data.name,
        code: country.data.dial_code,
      }))
    );

  }, []);
  



  return (
    <div className="setup-profile">
      <div className="wrapper">
        {created ? (
          <div className="completed">
            <img src="/robot-logo.png" alt="" />
            <div className="texts">
              <h3>Welcome to Nailand</h3>
              <p>Your account has been successfully created</p>
            </div>
            <button onClick={()=> navigate(`${Paths.AUTH_ROUTE}/${Paths.INTERESTTAGS_ROUTE}`)} className="completed-btn">
              Go to Interest Tag
            </button>
          </div>
        ) : (
          <>
            <h2>Set up profile</h2>
            <form>
              <div className="input-container">
                <label>Full name</label>
                <input
                  required
                  type="text"
                  name="fullName"
                  value={fullName}
                  onChange={handleChange}
                />
              </div>
              <div className="input-container">
                <label>User name</label>
                <input
                  required
                  type="text"
                  name="userName"
                  value={userName}
                  onChange={handleChange}
                />
              </div>
              <div className="input-container">
                <label>Gender</label>
                <select
                  required
                  name="gender"
                  value={gender}
                  onChange={handleChange}
                >
                  <option value=""></option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="input-container">
                <label>Email</label>
                <input
                  readOnly
                  type="email"
                  name="email"
                  value={`${UserEmail}`}
                />
              </div>
              <div className="input-container">
                <label>Country</label>
                <select name="country" value={country} onChange={handleChange}>
                  <option value=""></option>
                  {countries?.map((country, index) => (
                    <option key={index}>{country.name}</option>
                  ))}
                </select>
              </div>
              <div className="input-container">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={address}
                  onChange={handleChange}
                />
              </div>
              <div className="input-container">
                <label>Phone</label>
                <div className="phone-input">
                  <span className="dial-code">
                    {selectedCountry?.dial_code}
                  </span>
                  <input
                    required
                    type="text"
                    name="phone"
                    value={phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="input-container">
                <label>Bio</label>
                <textarea
                  name="bio"
                  value={bio}
                  rows={5}
                  cols={10}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="camera-container">
                <span>Profile picture</span>
                {profilePic ? (
                  <img
                    className="temp-image"
                    src={URL.createObjectURL(profilePic)}
                    alt="profile"
                  />
                ) : null}
                <div className="buttons">
                  {!showCamera && (
                    <>
                      <div className="btn">
                        <SlPicture />
                        <label htmlFor="file2" id="file">
                          Upload from file
                        </label>
                        <input
                          style={{ display: "none" }}
                          type="file"
                          id="file2"
                          accept="image/*"
                          onChange={(e) => setProfilePic(e.target.files[0])}
                        />
                      </div>

                      <div className="btn" onClick={() => setShowCamera(true)}>
                        <MdOutlineCameraAlt />
                        <span>Take a photo</span>
                      </div>
                    </>
                  )}

                  {showCamera && (
                    <div className="camera-preview">
                      <video ref={videoRef} autoPlay playsInline />
                      <canvas ref={canvasRef} style={{ display: "none" }} />
                      <div className="btn" onClick={capturePhoto}>
                        ?? Capture
                      </div>
                      <div className="btn" onClick={() => setShowCamera(false)}>
                        ? Cancel
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                className="completed-btn"
                onClick={handleCreate}
              >
               { IsCreating ? "Creating User..." : "Continue"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default SetUpProfile;
