import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddCarDecor = () => {
    const [vendorData, setVendorData] = useState({
        carDecor: [{ name: "", price: "" }],
        carDecorImages: [],
    });




    const [carDecorImages, setCarDecorImages] = useState([]);

    const handleCarDecorImagesChange = (e, index) => {
        const files = e.target.files;
        const updatedImages = [...vendorData.carDecorImages];

        if (files.length > 0) {
            updatedImages[index] = files[0]; // Store the file object
        } else {
            updatedImages[index] = null; // Clear the image if no file is selected
        }

        setVendorData((prevData) => ({
            ...prevData,
            carDecorImages: updatedImages,
        }));
    };


    const handleCarDecorPriceChange = (e, index) => {
        const updatedCarDecor = [...vendorData.carDecor];
        updatedCarDecor[index].price = e.target.value;
        setVendorData({ ...vendorData, carDecor: updatedCarDecor });
    };

    const handleAddCarDecor = () => {
        const updatedCarDecor = [...vendorData.carDecor];
        updatedCarDecor.push({ price: "" });
        setVendorData({ ...vendorData, carDecor: updatedCarDecor });
        setCarDecorImages([...carDecorImages, null]);
    };

    const handleRemoveCarDecor = (index) => {
        const updatedCarDecor = [...vendorData.carDecor];
        updatedCarDecor.splice(index, 1);

        const updatedImages = [...carDecorImages];
        updatedImages.splice(index, 1);

        setVendorData({ ...vendorData, carDecor: updatedCarDecor });
        setCarDecorImages(updatedImages);
    };





    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        console.log('Data before sending:', vendorData.carDecorImages);

        const formData = new FormData();

        vendorData.carDecor.forEach((carDecor, index) => {
            formData.append(`carDecor[${index}][price]`, carDecor.price);
        });

        vendorData.carDecorImages.forEach((imageFile, index) => {
            formData.append('carDecorImages', imageFile);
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
                alert("Successfully updated menu!");

                setVendorData({
                    carDecor: [{ name: "", price: "" }],
                    carDecorImages:[],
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
                            <div>
                                <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                    <label htmlFor="carDecor">Car Decoration:</label>
                                </div>
                                {vendorData.carDecor.map((carDecor, index) => (
                                    <div key={index} className="car-Decor">
                                        <input
                                            type="text"
                                            placeholder="Price"
                                            value={carDecor.price}
                                            onChange={(e) => handleCarDecorPriceChange(e, index)}
                                        />
                                        <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                            <label htmlFor="image">Upload Image:</label>
                                        </div>
                                        <input
                                            type="file"
                                            name="carDecorImages"
                                            accept="image/*"
                                            className="form-control"
                                            multiple
                                            onChange={(e) => handleCarDecorImagesChange(e, index)}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => handleRemoveCarDecor(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={handleAddCarDecor}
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

export default AddCarDecor;