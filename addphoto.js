import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddPhoto = () => {
    const [vendorData, setVendorData] = useState({
        photographyStyle: [{ name: "", price: "" }],
    });


    const handlePhotographyStyleChange = (e, index) => {
        if (vendorData && vendorData.photographyStyle) {
            const updatedPhotographyStyle = [...vendorData.photographyStyle];
            updatedPhotographyStyle[index].name = e.target.value;
            setVendorData({ ...vendorData, photographyStyle: updatedPhotographyStyle });
        }
    };

    const handlePhotographyStylePriceChange = (e, index) => {
        if (vendorData && vendorData.photographyStyle) {
            const updatedPhotographyStyle = [...vendorData.photographyStyle];
            updatedPhotographyStyle[index].price = e.target.value;
            setVendorData({ ...vendorData, photographyStyle: updatedPhotographyStyle });
        }
    };

    const handleAddPhotographyStyle = () => {
        if (vendorData && vendorData.photographyStyle) {
            const updatedPhotographyStyle = [...vendorData.photographyStyle];
            updatedPhotographyStyle.push({ name: "", price: "" });
            setVendorData({ ...vendorData, photographyStyle: updatedPhotographyStyle });
        }
    };

    const handleRemovePhotographyStyle = (index) => {
        if (vendorData && vendorData.photographyStyle) {
            const updatedPhotographyStyle = [...vendorData.photographyStyle];
            updatedPhotographyStyle.splice(index, 1);
            setVendorData({ ...vendorData, photographyStyle: updatedPhotographyStyle });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        const formData = new FormData();

        vendorData.photographyStyle.forEach((photographyStyle, index) => {
            formData.append(`photographyStyle[${index}][name]`, photographyStyle.name);
            formData.append(`photographyStyle[${index}][price]`, photographyStyle.price);
        });

        try {
            if (vendorEmail) {
                const response = await Axios.post(
                    'http://localhost:9002/vendors/additems',
                    formData,
                    {
                        headers: { 'Content-Type': 'multipart/form-data' },
                        params: { email: vendorEmail }, // Send email as a query parameter
                    }
                );

                console.log("Response from server:", response.data);
                alert("Successfully updated !");

                // Update the local state with the fetched data
                setVendorData({
                    menuItems: [{ name: "", price: "" }],
                });

                console.log('Vendor Data after sending:', response.data.vendor);
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Failed to update menu.");
        }
    };



    return (
        <header>
            <nav className="navbar navbar-expand-md navbar-dark bg-dark al justify-content-center">
            <div>
                    <Link to="/vendordashboard" style={{ padding: '7px', fontSize: '17px', textDecoration: 'none', color: 'white' }}>
                        Back
                    </Link>
                </div><div className="d-flex justify-content-center align-items-center flex-grow-1">
                    <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>Update</h1>
                </div>
            </nav>
            <div className="row" style={{ marginTop: '100px' }}>
                <div className="col-md-4 registration-image"></div>
                <div className="col-md-4">
                    <div className="boxa">
                    <form onSubmit={handleSubmit} encType="multipart/form-data">
                        <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                            <label>Photograpghy Events:</label>
                        </div>
                        {
                            vendorData && vendorData.photographyStyle &&
                            vendorData.photographyStyle.map((photographyStyle, index) => (
                                <div key={index} className="menu-item">
                                    <input
                                        type="text"
                                        placeholder="Event"
                                        value={photographyStyle.name}
                                        onChange={(e) => handlePhotographyStyleChange(e, index)}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Price"
                                        value={photographyStyle.price}
                                        onChange={(e) => handlePhotographyStylePriceChange(e, index)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleRemovePhotographyStyle(index)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))
                        }
                        <button
                            type="button"
                            onClick={handleAddPhotographyStyle}
                        >
                            Add Event
                        </button>
                        <button type="submit" className="btn btn-primary navbar-dark bg-dark al mx-auto my-1">
                            Make Changes
                        </button>
                    </form>
                </div>
                </div>
            </div>
        </header>
    );
};

export default AddPhoto;
