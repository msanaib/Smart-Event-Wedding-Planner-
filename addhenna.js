import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddHenna = () => {
    const [vendorData, setVendorData] = useState({
        hennaArtist: [{ name: "", price: "" }],
        hennaArtistImages: [],
    });


    const [hennaArtistImages, setHennaArtistImages] = useState([]);

    const handleHennaArtistImagesChange = (e, index) => {
        const files = e.target.files;
        const updatedImages = [...vendorData.hennaArtistImages];

        if (files.length > 0) {
            updatedImages[index] = files[0]; // Store the file object
        } else {
            updatedImages[index] = null; // Clear the image if no file is selected
        }

        setVendorData((prevData) => ({
            ...prevData,
            hennaArtistImages: updatedImages,
        }));
    };


    const handleHennaArtistPriceChange = (e, index) => {
        const updatedHennaArtist = [...vendorData.hennaArtist];
        updatedHennaArtist[index].price = e.target.value;
        setVendorData({ ...vendorData, hennaArtist: updatedHennaArtist });
    };

    const handleAddHennaArtist = () => {
        const updatedHennaArtist = [...vendorData.hennaArtist];
        updatedHennaArtist.push({ price: "" });
        setVendorData({ ...vendorData, hennaArtist: updatedHennaArtist });
        setHennaArtistImages([...hennaArtistImages, null]);
    };

    const handleRemoveHennaArtist = (index) => {
        const updatedHennaArtist = [...vendorData.hennaArtist];
        updatedHennaArtist.splice(index, 1);

        const updatedImages = [...hennaArtistImages];
        updatedImages.splice(index, 1);

        setVendorData({ ...vendorData, hennaArtist: updatedHennaArtist });
        setHennaArtistImages(updatedImages);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        console.log('Data before sending:', vendorData.hennaArtistImages);

        const formData = new FormData();

        vendorData.hennaArtist.forEach((hennaArtist, index) => {
            formData.append(`hennaArtist[${index}][price]`, hennaArtist.price);
        });

        vendorData.hennaArtistImages.forEach((imageFile, index) => {
            formData.append('hennaArtistImages', imageFile);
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
                    hennaArtist: [{ name: "", price: "" }],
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
                                    <label htmlFor="hennaArtist">Designs :</label>
                                </div>
                                {vendorData.hennaArtist.map((hennaArtist, index) => (
                                    <div key={index} className="hennaArtist">
                                        <input
                                            type="text"
                                            placeholder="Price"
                                            value={hennaArtist.price}
                                            onChange={(e) => handleHennaArtistPriceChange(e, index)}
                                        />
                                        <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                            <label htmlFor="image">Upload Image:</label>
                                        </div>
                                        <input
                                            type="file"
                                            name="hennaArtistImages"
                                            accept="image/*"
                                            className="form-control"
                                            multiple
                                            onChange={(e) => handleHennaArtistImagesChange(e, index)}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => handleRemoveHennaArtist(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={handleAddHennaArtist}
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

export default AddHenna;