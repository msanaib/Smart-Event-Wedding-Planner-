import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddCake = () => {
    const [vendorData, setVendorData] = useState({
        cakesnSweets: [{ name: "", price: "" }],
        cakesnSweetsImages: [],
    });




    const [cakesnSweetsImages, setCakesnSweetsImages] = useState([]);

    const handleCakesnSweetsImageChange = (e, index) => {
        const files = e.target.files;
        const updatedImages = [...vendorData.cakesnSweetsImages];

        if (files.length > 0) {
            updatedImages[index] = files[0];
        } else {
            updatedImages[index] = null;
        }

        setVendorData((prevData) => ({
            ...prevData,
            cakesnSweetsImages: updatedImages,
        }));
    };




    const handleCakesnSweetsChange = (e, index) => {
        const updatedCakesnSweets = [...vendorData.cakesnSweets];
        updatedCakesnSweets[index].name = e.target.value;
        setVendorData({ ...vendorData, cakesnSweets: updatedCakesnSweets });
    };

    const handleCakesnSweetsPriceChange = (e, index) => {
        const updatedCakesnSweets = [...vendorData.cakesnSweets];
        updatedCakesnSweets[index].price = e.target.value;
        setVendorData({ ...vendorData, cakesnSweets: updatedCakesnSweets });
    };

    const handleAddCakesnSweets = () => {
        const updatedCakesnSweets = [...vendorData.cakesnSweets];
        updatedCakesnSweets.push({ name: "", price: "" });
        setVendorData({ ...vendorData, cakesnSweets: updatedCakesnSweets });
        setCakesnSweetsImages([...cakesnSweetsImages, null]);
    };

    const handleRemoveCakesnSweets = (index) => {
        const updatedCakesnSweets = [...vendorData.cakesnSweets];
        updatedCakesnSweets.splice(index, 1);

        const updatedImages = [...cakesnSweetsImages];
        updatedImages.splice(index, 1);

        setVendorData({ ...vendorData, cakesnSweets: updatedCakesnSweets });
        setCakesnSweetsImages(updatedImages);
    };





    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        console.log('Data before sending:', vendorData.cakesnSweetsImages);

        const formData = new FormData();

        vendorData.cakesnSweets.forEach((cakesnSweets, index) => {
            formData.append(`cakesnSweets[${index}][name]`, cakesnSweets.name);
            formData.append(`cakesnSweets[${index}][price]`, cakesnSweets.price);
        });

        vendorData.cakesnSweetsImages.forEach((imageFile, index) => {
            formData.append('cakesnSweetsImages', imageFile);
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
                    cakesnSweets: [{ name: "", price: "" }],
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
                                <label htmlFor="cakesnSweets">Cakes & Sweets:</label>
                            </div>
                            {vendorData.cakesnSweets.map((cakesnsweets, index) => (
                                <div key={index} className="marquee-Capacity">
                                    <input
                                        type="text"
                                        placeholder="Cakes & Sweets"
                                        value={cakesnsweets.name}
                                        onChange={(e) => handleCakesnSweetsChange(e, index)}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Price"
                                        value={cakesnsweets.price}
                                        onChange={(e) => handleCakesnSweetsPriceChange(e, index)}
                                    />
                                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                        <label htmlFor="image">Upload Image:</label>
                                    </div>
                                    <input
                                        type="file"
                                        name="cakesnSweetsImages"
                                        accept="image/*"
                                        className="form-control"
                                        multiple
                                        onChange={(e) => handleCakesnSweetsImageChange(e, index)}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => handleRemoveCakesnSweets(index)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={handleAddCakesnSweets}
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

export default AddCake;
