import "./editprofile.scss";
import React, { useEffect, useState } from "react";
import { Formik, Field } from "formik";
import * as Yup from "yup";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { CiCamera } from "react-icons/ci";
import { SlPicture } from "react-icons/sl";
import TakePhotoModal from "../../components/takePhotoModal";
import { getUserProfile, updateUserProfile } from "../../services/profileService";

const countries = [
  { code: "NG", name: "Nigeria" },
  { code: "US", name: "United States" },
  { code: "DE", name: "Germany" },
  { code: "KE", name: "Kenya" },
  { code: "GH", name: "Ghana" },
  { code: "IN", name: "India" },
];

const validationSchema = Yup.object().shape({
  fullName: Yup.string().required("Required"),
  username: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
});

const ProfileEdit = () => {
  const [profile, setProfile] = useState(null);
  const [showCamera, setShowCamera] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const data = await getUserProfile();
      if (data) setProfile(data);
    };
    fetchProfile();
  }, []);

  if (!profile) return <p>Loading profile...</p>;

  return (
    <Formik
      enableReinitialize
      initialValues={{
        fullName: profile.fullName || "",
        username: profile.username || "",
        gender: profile.gender || "",
        email: profile.email || "",
        address: profile.address || "",
        dob: profile.dob || "",
        education: profile.education || "",
        workspace: profile.workspace || "",
        phoneNumber: profile.phoneNumber || "",
        country: profile.country || "",
        bio: profile.bio || "",
        portfolio: profile.portfolio || "",
        profilePhoto: profile.profilePhoto || "",
      }}
      validationSchema={validationSchema}
      onSubmit={async (values) => {
        const updated = await updateUserProfile(values);
        if (updated) {
          alert("Profile updated successfully!");
          setProfile(updated);
        }
      }}
    >
      {({ setFieldValue, values, handleChange }) => (
        <form>
          <div className="editprofile-wrapper">
            <div className="profile-pic">
              <img
                src={
                  values.profilePhoto instanceof File
                    ? URL.createObjectURL(values.profilePhoto)
                    : values.profilePhoto || "/profile-picture.png"
                }
                alt="profile-pic"
                className="profile-img"
              />
              <h6>{values.fullName}</h6>
            </div>

            <div className="upper-form">
              <div className="edit-left">
                <label className="title">Full name</label>
                <dd>
                  <input
                    type="text"
                    name="fullName"
                    value={values.fullName}
                    onChange={handleChange}
                  />
                </dd>

                <label className="title">Date of Birth</label>
                <dd>
                  <Field type="Date" name="dob" />
                </dd>

                <label className="title">Country</label>
                <dd>
                  <Field as="select" name="country" className="custom-select">
                    <option value="">Select a country</option>
                    {countries.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name}
                      </option>
                    ))}
                  </Field>
                </dd>

                <label className="title">Education</label>
                <dd>
                  <Field type="text" name="education" />
                </dd>

                <label className="title">Phone Number</label>
                <dd>
                  <PhoneInput
                    country={"ng"}
                    value={values.phoneNumber}
                    onChange={(phone) => setFieldValue("phoneNumber", phone)}
                    inputClass="custom-phone-input"
                    containerClass="custom-phone-input"
                    inputStyle={{
                      width: "100%",
                      padding: "22px 38px",
                      borderRadius: "8px",
                      border: "none",
                      fontSize: "16px",
                      backgroundColor: "transparent",
                      color: "#fff",
                    }}
                    buttonStyle={{
                      border: "none",
                      borderRadius: "8px 0 0 8px",
                      backgroundColor: "transparent",
                    }}
                    dropdownStyle={{
                      maxHeight: "200px",
                      overflowY: "auto",
                      color: "black",
                    }}
                  />
                </dd>
              </div>

              <div className="edit-right">
                <label className="title">User name</label>
                <dd>
                  <Field type="text" name="username" />
                </dd>

                <label className="title">Gender</label>
                <dd>
                  <Field as="select" name="gender">
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </Field>
                </dd>

                <label className="title">Address</label>
                <dd>
                  <Field type="text" name="address" />
                </dd>

                <label className="title">Workspace</label>
                <dd>
                  <Field type="text" name="workspace" />
                </dd>

                <label className="title">Email</label>
                <dd>
                  <Field type="email" name="email" />
                </dd>
              </div>
            </div>

            <div className="bio">
              <label className="title">Bio</label>
              <dd>
                <Field type="text" name="bio" className="bio-input" />
              </dd>
            </div>

            <div className="take-pic">
              <div className="pic-upload">
                <dt className="title">Profile picture</dt>
                <div className="info">
                  <SlPicture className="pic-icon" />Upload from file
                </div>
                <input
                  className="photo-btn"
                  type="file"
                  name="uploadpic"
                  onChange={(e) => {
                    const file = e.currentTarget.files[0];
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setFieldValue("profilePhoto", reader.result);
                    };
                    if (file) reader.readAsDataURL(file);
                  }}
                />

                <button
                  type="button"
                  className="photo-btn"
                  onClick={() => setShowCamera(true)}
                >
                  <CiCamera className="pic-icon" />
                  Take a photo
                </button>

                {showCamera && (
                  <TakePhotoModal
                    onCapture={(image) => {
                      setFieldValue("profilePhoto", image);
                      setShowCamera(false);
                    }}
                    onClose={() => setShowCamera(false)}
                  />
                )}
              </div>

              <div className="portfolio">
                <dt className="title">Paste portfolio link</dt>
                <div className="paste">
                  <input
                    className="portfolio-link"
                    value={values.portfolio || ""}
                    onChange={(e) =>
                      setFieldValue("portfolio", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Continue
            </button>
          </div>
        </form>
      )}
    </Formik>
  );
};

export default ProfileEdit;
