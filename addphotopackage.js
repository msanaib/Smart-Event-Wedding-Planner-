import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddPhotoPackage = () => {
    const [vendorData, setVendorData] = useState({
        photographypackage: [{ name: "", price: "", items: [{ name: "" }] }],
        dealItems: [],
        dealPrices: [],
    });

    const handlePhotographyPackageChange = (e, dealIndex) => {
        const updatedDeals = [...vendorData.photographypackage];
        updatedDeals[dealIndex].name = e.target.value;

        if (!Array.isArray(updatedDeals[dealIndex].items)) {
            updatedDeals[dealIndex].items = [];
        }

        setVendorData({ ...vendorData, photographypackage: updatedDeals });
    };

    const handlePhotographyPackageItemChange = (e, dealIndex, itemIndex) => {
        const updatedDeals = [...vendorData.photographypackage];
        const updatedItems = [...updatedDeals[dealIndex].items];
        updatedItems[itemIndex].name = e.target.value;
        setVendorData({ ...vendorData, photographypackage: updatedDeals });
    };

    const handlePhotographyPackagePriceChange = (e, dealIndex) => {
        console.log('Entering handleDealPriceChange');

        const updatedDealPrices = [...vendorData.dealPrices];
        updatedDealPrices[dealIndex] = e.target.value;

        setVendorData({ ...vendorData, dealPrices: updatedDealPrices });
        console.log('Updated Deal Prices:', updatedDealPrices);
    };


    const handleAddPhotographyPackage = () => {
        const updatedDeals = [...vendorData.photographypackage];
        const updatedDealPrices = [...vendorData.dealPrices];

        updatedDeals.push({ name: "", price: "", items: [{ name: "" }] });
        updatedDealPrices.push(""); // Add a default value for the new deal

        setVendorData({ ...vendorData, photographypackage: updatedDeals, dealPrices: updatedDealPrices });
    };


    const handleAddPhotographyPackageItem = (dealIndex) => {
        const updatedDeals = [...vendorData.photographypackage];
        const updatedItems = [...updatedDeals[dealIndex].items];
        updatedItems.push({ name: "" });
        updatedDeals[dealIndex].items = updatedItems;
        setVendorData({ ...vendorData, photographypackage: updatedDeals });
    };

    const handleRemovePhotographyPackage = (dealIndex) => {
        const updatedDeals = [...vendorData.deals];
        updatedDeals.splice(dealIndex, 1);
        setVendorData({ ...vendorData, photographypackage: updatedDeals });
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        const formData = new FormData();

        vendorData.photographypackage.forEach((photographypackage, index) => {
            if (photographypackage && photographypackage.name) {
                formData.append(`photographypackage[${index}][name]`, photographypackage.name);
                if (Array.isArray(photographypackage.items)) {
                    photographypackage.items.forEach((item, itemIndex) => {
                        if (item && item.name) {
                            formData.append(`photographypackage[${index}][items][${itemIndex}][name]`, item.name);
                        }
                    });
                }
                formData.append(`photographypackage[${index}][price]`, vendorData.dealPrices[index]);
            }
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
                    photographypackage: [{ name: "", price: "" }],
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
                </div> <div className="d-flex justify-content-center align-items-center flex-grow-1">
                    <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>Update</h1>
                </div>
            </nav>
            <div className="row" style={{ marginTop: '100px' }}>
                <div className="col-md-4 registration-image"></div>
                <div className="col-md-4">
                    <div className="boxa">
                    <form onSubmit={handleSubmit}>
                        {
                            vendorData && vendorData.photographypackage &&
                            vendorData.photographypackage.map((photographypackage, dealIndex) => (
                                <div key={dealIndex}>
                                    {console.log('Current Deal:', photographypackage)}
                                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                        <label>Package {dealIndex + 1}:</label>
                                    </div>
                                    <input
                                        type="text"
                                        id={`photographypackage[${dealIndex}]`}
                                        name={`photographypackage[${dealIndex}]`}
                                        className="form-control"
                                        value={photographypackage.name}
                                        onChange={(e) => handlePhotographyPackageChange(e, dealIndex)}
                                    />

                                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                        <label>Package {dealIndex + 1} Items:</label>
                                    </div>
                                    {Array.isArray(photographypackage.items) && photographypackage.items.map((dealItem, itemIndex) => (
                                        <div key={itemIndex} className="deal-item">
                                            <input
                                                type="text"
                                                placeholder="Item name"
                                                className="form-control"
                                                value={dealItem.name}
                                                onChange={(e) => handlePhotographyPackageItemChange(e, dealIndex, itemIndex)}
                                            />
                                        </div>
                                    ))}

                                    <button
                                        type="button"
                                        onClick={() => handleAddPhotographyPackageItem(dealIndex)}
                                    >
                                        Add Deal Item
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleRemovePhotographyPackage(dealIndex)}
                                    >
                                        Remove Deal
                                    </button>

                                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                        <label>Total Package {dealIndex + 1} Price:</label>
                                    </div>
                                    <input
                                        type="text"
                                        placeholder={`Total Price for Package ${dealIndex + 1}`}
                                        className="form-control"
                                        value={vendorData.dealPrices[dealIndex]}
                                        onChange={(e) => handlePhotographyPackagePriceChange(e, dealIndex)}
                                    />
                                </div>
                            ))}

                        <button type="button" onClick={handleAddPhotographyPackage}>
                            Add Deal
                        </button>

                        <button type="submit" className="btn btn-primary navbar-dark bg-dark al mx-auto my-1">
                            Make Changes
                        </button>
                    </form >
                </div>
                </div>
            </div>
        </header>
    );
};

export default AddPhotoPackage;