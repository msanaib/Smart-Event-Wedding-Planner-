import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddFlowers = () => {
    const [vendorData, setVendorData] = useState({
        florist: [{ name: "", price: "" }],
        floristImages: [],
    });




    const [floristImages, setFloristImages] = useState([]);

    const handleFloristImageChange = (e, index) => {
        const files = e.target.files;
        const updatedImages = [...vendorData.floristImages];

        if (files.length > 0) {
            updatedImages[index] = files[0]; // Store the file object
        } else {
            updatedImages[index] = null; // Clear the image if no file is selected
        }

        setVendorData((prevData) => ({
            ...prevData,
            floristImages: updatedImages,
        }));
    };



    const handleFloristChange = (e, index) => {
        const updatedFlorist = [...vendorData.florist];
        updatedFlorist[index].name = e.target.value;
        setVendorData({ ...vendorData, florist: updatedFlorist });
    };

    const handleFloristPriceChange = (e, index) => {
        const updatedFlorist = [...vendorData.florist];
        updatedFlorist[index].price = e.target.value;
        setVendorData({ ...vendorData, florist: updatedFlorist });
    };

    const handleAddFlorist = () => {
        const updatedFlorist = [...vendorData.florist];
        updatedFlorist.push({ name: "", price: "" });
        setVendorData({ ...vendorData, florist: updatedFlorist });
        setFloristImages([...floristImages, null]);
    };

    const handleRemoveFlorist = (index) => {
        const updatedFlorist = [...vendorData.florist];
        updatedFlorist.splice(index, 1);

        const updatedImages = [...floristImages];
        updatedImages.splice(index, 1);

        setVendorData({ ...vendorData, florist: updatedFlorist });
        setFloristImages(updatedImages);
    };





    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        console.log('Data before sending:', vendorData.floristImages);

        const formData = new FormData();

        vendorData.florist.forEach((florist, index) => {
            formData.append(`florist[${index}][name]`, florist.name);
            formData.append(`florist[${index}][price]`, florist.price);
        });

        vendorData.floristImages.forEach((imageFile, index) => {
            formData.append('floristImages', imageFile);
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

                setVendorData({
                    florist: [{ name: "", price: "" }],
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
                </div>
                <div className="d-flex justify-content-center align-items-center flex-grow-1">
                    <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>Update</h1>
                </div>
            </nav>
            <div className="row" style={{ marginTop: '100px' }}>
                <div className="col-md-4 registration-image"></div>
                <div className="col-md-4">
                    <div className="boxa">
                        <form onSubmit={handleSubmit} encType="multipart/form-data">
                            <div>
                                <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                    <label htmlFor="florist">Florist:</label>
                                </div>
                                {vendorData.florist.map((florist, index) => (
                                    <div key={index} className="florist">
                                        <input
                                            type="text"
                                            placeholder="Florist"
                                            value={florist.name}
                                            onChange={(e) => handleFloristChange(e, index)}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Price"
                                            value={florist.price}
                                            onChange={(e) => handleFloristPriceChange(e, index)}
                                        />
                                        <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                            <label htmlFor="image">Upload Image:</label>
                                        </div>
                                        <input
                                            type="file"
                                            name="floristImages"
                                            accept="image/*"
                                            className="form-control"
                                            multiple
                                            onChange={(e) => handleFloristImageChange(e, index)}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => handleRemoveFlorist(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={handleAddFlorist}
                                >
                                    Add More
                                </button>
                            </div>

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

export default AddFlowers;