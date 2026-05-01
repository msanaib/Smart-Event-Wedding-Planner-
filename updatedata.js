import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function UpdateProfile() {
    const { vendorId } = useParams(); // Get the vendorId from URL params
    console.log(vendorId); // Check the value in the console

    const [vendorData, setVendorData] = useState({
        name: '',
        contactNumber: '',
        email: '',
        service: '',
        startingPrice: '',
        brand: '',
        officeAddress: '',
        intro: '',
        previousProjects: '',
    });

    const navigate = useNavigate();
    const [authenticated, setAuthenticated] = useState(false); // Track user authentication

    useEffect(() => {
        // Check user authentication when the component loads
        const isAuthenticated = checkAuthentication(); // Implement this function
        setAuthenticated(isAuthenticated);

        if (isAuthenticated) {
            // Fetch the vendor's existing data using vendorId
            fetch(`http://localhost:9002/vendors/${vendorId}`)
                .then((response) => response.json())
                .then((data) => {
                    // Populate the vendorData state with the fetched data
                    setVendorData(data);
                })
                .catch((error) => {
                    console.error('Error fetching vendor data:', error);
                });
        }
    }, [vendorId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setVendorData({ ...vendorData, [name]: value });
    };

    const handleUpdate = () => {
        if (!authenticated) {
            alert('You need to be logged in to update your profile.');
            return;
        }

        // Proceed with the update as the user is authenticated
        fetch(`http://localhost:9002/vendors/update/${vendorId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(vendorData),
        })
            .then((response) => {
                if (response.status === 200) {
                    return response.json();
                } else {
                    // Handle the response status appropriately
                    return Promise.reject('Profile update failed');
                }
            })
            .then((data) => {
                if (data.vendor) {
                    alert('Profile updated successfully');
                    navigate('/vendor/dashboard');
                } else {
                    alert('Failed to update profile. Please try again.');
                }
            })
            .catch((error) => {
                console.error('Error updating profile:', error);
            });
    };

    const checkAuthentication = () => {
        const jwtToken = localStorage.getItem('jwtToken');
        return !!jwtToken;
    };



    return (
        <div>
            <h1>Update Your Profile</h1>
            <form>
                <div className="form-groups">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={vendorData.name}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-groups">
                    <label>Contact Number</label>
                    <input
                        type="text"
                        name="contactNumber"
                        value={vendorData.contactNumber}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-groups">
                    <label>Email</label>
                    <input
                        type="text"
                        name="email"
                        value={vendorData.email}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-groups">
                    <label>Service</label>
                    <input
                        type="text"
                        name="service"
                        value={vendorData.service}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-groups">
                    <label>Starting Price</label>
                    <input
                        type="text"
                        name="startingPrice"
                        value={vendorData.startingPrice}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-groups">
                    <label>Brand</label>
                    <input
                        type="text"
                        name="brand"
                        value={vendorData.brand}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-groups">
                    <label>Office Address</label>
                    <input
                        type="text"
                        name="officeAddress"
                        value={vendorData.officeAddress}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-groups">
                    <label>Introduction</label>
                    <textarea
                        name="intro"
                        value={vendorData.intro}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-groups">
                    <label>Previous Projects</label>
                    <textarea
                        name="previousProjects"
                        value={vendorData.previousProjects}
                        onChange={handleInputChange}
                    />
                </div>
                <button type="button" onClick={handleUpdate}>
                    Update Profile
                </button>
            </form>
        </div>
    );
}

export default UpdateProfile;
