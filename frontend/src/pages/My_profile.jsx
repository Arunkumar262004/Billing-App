import React, { useState, useEffect } from 'react'

const My_profile = () => {
    const [profileData, setProfileData] = useState({
        userName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        dateOfBirth: '',
        gender: '',
        bio: ''
    })

    const [isEditing, setIsEditing] = useState(false)

    useEffect(() => {
        document.title = "My Profile - Account Settings"
        // Simulate fetching user data from an API
        fetchProfileData()
    }, [])

    const fetchProfileData = () => {
        // This would typically be an API call
        // For now, using mock data
        const mockData = {
            userName: 'JohnDoe123',
            email: 'john.doe@example.com',
            phone: '+1 (555) 123-4567',
            address: '123 Main Street',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'United States',
            dateOfBirth: '1990-01-01',
            gender: 'male',
            bio: 'Software developer passionate about React and modern web technologies.'
        }
        setProfileData(mockData)
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setProfileData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Handle form submission - save data to backend
        console.log('Saving profile data:', profileData)
        setIsEditing(false)
        // Show success message
        alert('Profile updated successfully!')
    }

    const handleCancel = () => {
        fetchProfileData() // Reset to original data
        setIsEditing(false)
    }

    return (
        <div className='container mt-4'>
            <div className='d-flex justify-content-between align-items-center mb-4'>
                <h2>My Profile</h2>
                {!isEditing ? (
                    <button 
                        className='btn btn-primary'
                        onClick={() => setIsEditing(true)}
                    >
                        <i className='bi bi-pencil'></i> Edit Profile
                    </button>
                ) : (
                    <div>
                        <button 
                            className='btn btn-success me-2'
                            onClick={handleSubmit}
                        >
                            <i className='bi bi-check-lg'></i> Save Changes
                        </button>
                        <button 
                            className='btn btn-secondary'
                            onClick={handleCancel}
                        >
                            <i className='bi bi-x-lg'></i> Cancel
                        </button>
                    </div>
                )}
            </div>

            <div className="card shadow-sm">
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            {/* Personal Information Section */}
                            <div className="col-12">
                                <h5 className="border-bottom pb-2">Personal Information</h5>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">User Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="userName"
                                    value={profileData.userName}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={profileData.email}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Phone Number</label>
                                <input
                                    type="tel"
                                    className="form-control"
                                    name="phone"
                                    value={profileData.phone}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Date of Birth</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="dateOfBirth"
                                    value={profileData.dateOfBirth}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Gender</label>
                                <select
                                    className="form-select"
                                    name="gender"
                                    value={profileData.gender}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                    <option value="prefer-not">Prefer not to say</option>
                                </select>
                            </div>

                            {/* Address Section */}
                            <div className="col-12 mt-3">
                                <h5 className="border-bottom pb-2">Address Information</h5>
                            </div>

                            <div className="col-12">
                                <label className="form-label">Street Address</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="address"
                                    value={profileData.address}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">City</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="city"
                                    value={profileData.city}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">State</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="state"
                                    value={profileData.state}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">ZIP Code</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="zipCode"
                                    value={profileData.zipCode}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Country</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="country"
                                    value={profileData.country}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                />
                            </div>

                            {/* Bio Section */}
                            <div className="col-12 mt-3">
                                <h5 className="border-bottom pb-2">About Me</h5>
                            </div>

                            <div className="col-12">
                                <label className="form-label">Bio</label>
                                <textarea
                                    className="form-control"
                                    name="bio"
                                    rows="3"
                                    value={profileData.bio}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Tell us a little about yourself..."
                                ></textarea>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            {/* Additional Info Card */}
            <div className="card mt-3 bg-light">
                <div className="card-body">
                    <div className="d-flex align-items-center">
                        <i className="bi bi-info-circle-fill text-primary me-2"></i>
                        <span>Account created on: January 1, 2024</span>
                    </div>
                    <div className="d-flex align-items-center mt-2">
                        <i className="bi bi-shield-check text-success me-2"></i>
                        <span>Email verified: Yes</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default My_profile