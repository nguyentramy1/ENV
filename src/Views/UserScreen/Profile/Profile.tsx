import "./Profile.scss";
import { useState } from "react";
import { FaEdit } from "react-icons/fa";

const Profile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "Bắp",
        lastName: "Ngô Thị",
        birthDate: "2002-12-22",
        gender: "Female",
        email: "123hai@gmail.com",
        phone: "0358583479",
        address: "Hà Đông, Hà Nội",
        education: "CMC University",
        experience: "",
        certificate: "",
        skills: "",
        language: "Vietnamese",
        bio: "String lorem ipsum mndfjfhsjhsjs"
    });

    const handleChange = (e: { target: { name: any; value: any; }; }) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="profile-container">
            {/* Header */}
            <div className="profile-header">
                <div className="avatar">
                    <img src="/avatar-placeholder.png" alt="Profile" />
                </div>
                <h2 className={isEditing ? "centered" : ""}>
                    My profile{" "}
                    {!isEditing && (
                        <FaEdit className="edit-icon" onClick={() => setIsEditing(true)} />
                    )}
                </h2>
            </div>

            {/* Bio */}
            <div className="profile-section">
                <h3>Bio</h3>
                {isEditing ? (
                    <input type="text" name="bio" value={formData.bio} onChange={handleChange} />
                ) : (
                    <p>{formData.bio}</p>
                )}
            </div>

            {/* Personal Information */}
            <div className="profile-section">
                <h3>Personal information</h3>
                <div className="info-grid">
                    {isEditing ? (
                        <>
                            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
                            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />
                            <input type="date" name="birthDate" value={formData.birthDate} onChange={handleChange} />
                            <select name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} />
                            <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
                            <input type="text" name="address" value={formData.address} onChange={handleChange} />
                        </>
                    ) : (
                        <>
                            <p><strong>First name:</strong> {formData.firstName}</p>
                            <p><strong>Last name:</strong> {formData.lastName}</p>
                            <p><strong>Date of birth:</strong> {formData.birthDate}</p>
                            <p><strong>Gender:</strong> {formData.gender}</p>
                            <p><strong>Email:</strong> {formData.email}</p>
                            <p><strong>Phone:</strong> {formData.phone}</p>
                            <p><strong>Address:</strong> {formData.address}</p>
                        </>
                    )}
                </div>
            </div>

            {/* Education, Skills, and Certificates */}
            <div className="profile-section">
                <h3>Education, skills and certificate</h3>
                {isEditing ? (
                    <>
                        <p><strong>Education:</strong></p><input type="text" name="education" value={formData.education} onChange={handleChange} />
                        <p><strong>Experience:</strong></p><input type="text" name="experience" value={formData.experience} onChange={handleChange} />
                        <p><strong>Certificate:</strong></p><input type="text" name="certificate" value={formData.certificate} onChange={handleChange} />
                        <p><strong>Skills:</strong></p><input type="text" name="skills" value={formData.skills} onChange={handleChange} />
                    </>
                ) : (
                    <>
                        <p><strong>Education:</strong> {formData.education}</p>
                        <p><strong>Experience:</strong> {formData.experience}</p>
                        <p><strong>Certificate:</strong> {formData.certificate}</p>
                        <p><strong>Skills:</strong> {formData.skills}</p>
                    </>
                )}
            </div>

            {/* Language */}
            <div className="profile-section">
                <h3>Language</h3>
                {isEditing ? (
                    <select name="language" value={formData.language} onChange={handleChange}>
                        <option value="Vietnamese">Vietnamese</option>
                        <option value="English">English</option>
                        <option value="French">French</option>
                    </select>
                ) : (
                    <p>{formData.language}</p>
                )}
            </div>

            {/* Button Done */}
            {isEditing && <button className="save-btn" onClick={() => setIsEditing(false)}>Done</button>}
        </div>
    );
};

export default Profile;
