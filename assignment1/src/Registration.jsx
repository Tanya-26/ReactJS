import { useState } from "react";

const Registration = () => {
  const initialFormState = {
    user: "",
    email: "",
    pwd: "",
    age: "",
    dob: "",
    gender: "",
    course: "",
    skills: [],
    Country: "",
    address: "",
    website: "",
    prefTime: "",
    favColor: "#000000",
    experience: 0,
    uploadPhoto: "",
    agreeTerms: false,
    photo: null,
  };

  const [regInfo, setRegInfo] = useState(initialFormState);
  const [submittedData, setSubmittedData] = useState(null);

  const availableSkills = ["React", "JavaScript", "CSS", "Node.js", "Python"];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      if (name === "skills") {
        setRegInfo((prev) => ({
          ...prev,
          skills: checked
            ? [...prev.skills, value]
            : prev.skills.filter((skill) => skill !== value),
        }));
      } else if (name === "agreeTerms") {
        setRegInfo((prev) => ({
          ...prev,
          agreeTerms: checked,
        }));
      }
    } else {
      setRegInfo((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(regInfo);
    alert("Registration Successfull")
  };

  const handleCancel = () => {
    setRegInfo(initialFormState);
    setSubmittedData(null);
  };

  return (
    <div className="container-fluid my-4 mx-auto" style={{ width: "80%" }}>
      <h2 className="bg-warning text-center p-2 rounded mb-4">
        Registration Form
      </h2>

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm mb-4">
        {/* Full Name */}
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            name="user"
            value={regInfo.user}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={regInfo.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            name="pwd"
            value={regInfo.pwd}
            onChange={handleChange}
          />
        </div>

        {/* Age */}
        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            className="form-control"
            name="age"
            min="18"
            max="100"
            value={regInfo.age}
            onChange={handleChange}
          />
        </div>

        {/* Date of Birth */}
        <div className="mb-3">
          <label className="form-label">Date of Birth</label>
          <input
            type="date"
            className="form-control"
            name="dob"
            value={regInfo.dob}
            onChange={handleChange}
          />
        </div>

        {/* Gender */}
        <div className="mb-3">
          <label className="form-label d-block">Gender</label>
          {["Male", "Female", "Other"].map((g) => (
            <div key={g} className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                value={g}
                checked={regInfo.gender === g}
                onChange={handleChange}
              />
              <label className="form-check-label">{g}</label>
            </div>
          ))}
        </div>

        {/* Course */}
        <div className="mb-3">
          <label className="form-label">Course</label>
          <select
            className="form-select"
            name="course"
            value={regInfo.course}
            onChange={handleChange}
          >
            <option value="">Select a course</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Science">Data Science</option>
          </select>
        </div>

        {/* Country */}
        <div className="mb-3">
          <label className="form-label">Country</label>
          <input
            type="text"
            className="form-control"
            name="Country"
            value={regInfo.Country}
            onChange={handleChange}
          />
        </div>

        {/* Skills Checkboxes */}
        <div className="mb-3">
          <label className="form-label d-block">Skills</label>
          {availableSkills.map((skill) => (
            <div key={skill} className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="checkbox"
                name="skills"
                value={skill}
                checked={regInfo.skills.includes(skill)}
                onChange={handleChange}
              />
              <label className="form-check-label">{skill}</label>
            </div>
          ))}
        </div>

        {/* Address */}
        <div className="mb-3">
          <label className="form-label">Address</label>
          <textarea
            className="form-control"
            name="address"
            rows="3"
            value={regInfo.address}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Website */}
        <div className="mb-3">
          <label className="form-label">Website</label>
          <input
            type="url"
            className="form-control"
            name="website"
            value={regInfo.website}
            onChange={handleChange}
            placeholder="https://example.com"
          />
        </div>
        {/* Preferred Contact Time */}
        <div className="mb-3">
          <label className="form-label">Preferred Contact Time</label>
          <input
            type="time"
            className="form-control"
            name="prefTime"
            value={regInfo.prefTime}
            onChange={handleChange}
          />
        </div>

        {/* Favorite Color */}
        <div className="mb-3">
          <label className="form-label d-block">Favorite Color</label>
          <input
            type="color"
            className="form-control form-control-color"
            name="favColor"
            value={regInfo.favColor}
            onChange={handleChange}
          />
        </div>
        {/* Experience Bar */}
        <div className="mb-3">
          <label className="form-label">
            Experience (Years): {regInfo.experience}
          </label>
          <input
            type="range"
            className="form-range"
            name="experience"
            min="0"
            max="20"
            value={regInfo.experience}
            onChange={handleChange}
          />
        </div>

        {/* Upload Photo */}
        <div className="mb-3">
          <label className="form-label">Upload Photo</label>
          <input
            type="file"
            className="form-control"
            name="uploadPhoto"
            value={regInfo.uploadPhoto}
            onChange={handleChange}
          />
        </div>

        {/* Terms and Conditions */}
        <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            name="agreeTerms"
            id="agreeTerms"
            checked={regInfo.agreeTerms}
            onChange={handleChange}
            required
          />
          <label className="form-check-label" htmlFor="agreeTerms">
            I agree to all terms and conditions
          </label>
        </div>

        {/* Buttons */}
        <div className="d-flex gap-3">
            <button
            type="button"
            className="btn btn-secondary w-50"
            onClick={handleCancel}
          >
            Reset
          </button>
          <button type="submit" className="btn btn-primary w-50">
            Register
          </button>
          
        </div>
      </form>

      {/* Display Submitted Details Below */}
      {submittedData && (
        <div className="card p-4 shadow-sm bg-light">
          <h3 className="text-success border-bottom pb-2 mb-3">
            Submitted User Details
          </h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item bg-transparent">
              <strong>Full Name:</strong> {submittedData.user || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Email:</strong> {submittedData.email || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Password:</strong>{" "}
              {submittedData.pwd ? "••••••••" : "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Age:</strong> {submittedData.age || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Date of Birth:</strong> {submittedData.dob || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Preferred Contact Time:</strong>{" "}
              {submittedData.prefTime || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Gender:</strong> {submittedData.gender || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Course:</strong> {submittedData.course || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Country:</strong> {submittedData.Country || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Skills:</strong>{" "}
              {submittedData.skills.length > 0
                ? submittedData.skills.join(", ")
                : "None"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Experience:</strong> {submittedData.experience} Years
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Address:</strong> {submittedData.address || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Website:</strong> {submittedData.website || "N/A"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Favorite Color:</strong>{" "}
              <span
                className="d-inline-block border rounded align-middle ms-2"
                style={{
                  backgroundColor: submittedData.favColor,
                  width: "24px",
                  height: "24px",
                }}
              ></span>{" "}
              ({submittedData.favColor})
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Photo File:</strong>{" "}
              {submittedData.uploadPhoto || "No file selected"}
            </li>
            <li className="list-group-item bg-transparent">
              <strong>Agreed to Terms:</strong>{" "}
              {submittedData.agreeTerms ? "Yes" : "No"}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Registration;
