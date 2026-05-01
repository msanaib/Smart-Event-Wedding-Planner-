import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddMusic = () => {
    const [vendorData, setVendorData] = useState({
        musicDjs: [{ name: "", price: "" }],
    });


    const handleMusicChange = (e, index) => {
        if (vendorData && vendorData.musicDjs) {
            const updatedMusicDjs = [...vendorData.musicDjs];
            updatedMusicDjs[index].name = e.target.value;
            setVendorData({ ...vendorData, musicDjs: updatedMusicDjs });
        }
    };

    const handleMusicPriceChange = (e, index) => {
        if (vendorData && vendorData.musicDjs) {
            const updatedMusicDjs = [...vendorData.musicDjs];
            updatedMusicDjs[index].price = e.target.value;
            setVendorData({ ...vendorData, musicDjs: updatedMusicDjs });
        }
    };

    const handleAddMusic = () => {
        if (vendorData && vendorData.musicDjs) {
            const updatedMusicDjs = [...vendorData.musicDjs];
            updatedMusicDjs.push({ name: "", price: "" });
            setVendorData({ ...vendorData, musicDjs: updatedMusicDjs });
        }
    };

    const handleRemoveMusic = (index) => {
        if (vendorData && vendorData.musicDjs) {
            const updatedMusicDjs = [...vendorData.musicDjs];
            updatedMusicDjs.splice(index, 1);
            setVendorData({ ...vendorData, musicDjs: updatedMusicDjs });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        const formData = new FormData();

        vendorData.musicDjs.forEach((musicDjs, index) => {
            formData.append(`musicDjs[${index}][name]`, musicDjs.name);
            formData.append(`musicDjs[${index}][price]`, musicDjs.price);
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
                    musicDjs: [{ name: "", price: "" }],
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
                                <label>Musical Events:</label>
                            </div>
                            {
                                vendorData && vendorData.musicDjs &&
                                vendorData.musicDjs.map((musicDjs, index) => (
                                    <div key={index} className="menu-item">
                                        <input
                                            type="text"
                                            placeholder="Event"
                                            value={musicDjs.name}
                                            onChange={(e) => handleMusicChange(e, index)}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Price"
                                            value={musicDjs.price}
                                            onChange={(e) => handleMusicPriceChange(e, index)}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveMusic(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))
                            }
                            <button
                                type="button"
                                onClick={handleAddMusic}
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

export default AddMusic;
