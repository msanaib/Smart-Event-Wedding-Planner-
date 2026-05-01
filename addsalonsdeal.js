import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddSalonsDeal = () => {
    const [vendorData, setVendorData] = useState({
        salonsdeals: [{ name: "", price: "", items: [{ name: "" }] }],
        dealItems: [],
        dealPrices: [],
    });

    const handleSalonsDealChange = (e, dealIndex) => {
        const updatedSalonsDeals = [...vendorData.salonsdeals];
        updatedSalonsDeals[dealIndex].name = e.target.value;

        if (!Array.isArray(updatedSalonsDeals[dealIndex].items)) {
            updatedSalonsDeals[dealIndex].items = [];
        }

        setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
    };

    const handleSalonsDealItemChange = (e, dealIndex, itemIndex) => {
        const updatedSalonsDeals = [...vendorData.salonsdeals];
        const updatedSalonsItems = [...updatedSalonsDeals[dealIndex].items];
        updatedSalonsItems[itemIndex].name = e.target.value;
        setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
    };

    const handleSalonsDealPriceChange = (e, dealIndex) => {
        const updatedSalonsDealPrices = [...vendorData.dealPrices];
        updatedSalonsDealPrices[dealIndex] = e.target.value;
        setVendorData({ ...vendorData, dealPrices: updatedSalonsDealPrices });
    };


    const handleAddSalonsDeal = () => {
        const updatedSalonsDeals = [...vendorData.salonsdeals];
        updatedSalonsDeals.push({ name: "", price: "", items: [{ name: "" }] });
        setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
    };

    const handleAddSalonsDealItem = (dealIndex) => {
        const updatedSalonsDeals = [...vendorData.salonsdeals];
        const updatedSalonsItems = [...updatedSalonsDeals[dealIndex].items];
        updatedSalonsItems.push({ name: "" });
        updatedSalonsDeals[dealIndex].items = updatedSalonsItems;
        setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
    };

    const handleRemoveSalonsDeal = (dealIndex) => {
        const updatedSalonsDeals = [...vendorData.salonsdeals];
        updatedSalonsDeals.splice(dealIndex, 1);
        setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
    };





    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        const formData = new FormData();

        vendorData.salonsdeals.forEach((deal, index) => {
            if (deal && deal.name) {
                formData.append(`salonsdeals[${index}][name]`, deal.name);

                if (Array.isArray(deal.items)) {
                    deal.items.forEach((item, itemIndex) => {
                        if (item && item.name) {
                            formData.append(`salonsdeals[${index}][items][${itemIndex}][name]`, item.name);
                        }
                    });
                }
                formData.append(`salonsdeals[${index}][price]`, vendorData.dealPrices[index]);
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

                // Update the local state with the fetched data
                setVendorData({
                    salonsdeals: [{ name: "", price: "" }],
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
                    <form onSubmit={handleSubmit}>
                        {
                            vendorData && vendorData.salonsdeals &&
                            vendorData.salonsdeals.map((salondeal, dealIndex) => (
                                <div key={dealIndex}>
                                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                        <label>Deal {dealIndex + 1}:</label>
                                    </div>
                                    <input
                                        type="text"
                                        id={`salonsdeals[${dealIndex}]`}
                                        name={`salonsdeals[${dealIndex}]`}
                                        className="form-control"
                                        value={salondeal.name}
                                        onChange={(e) => handleSalonsDealChange(e, dealIndex)}
                                    />

                                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                        <label>Deal {dealIndex + 1} Items:</label>
                                    </div>
                                    {Array.isArray(salondeal.items) && salondeal.items.map((dealItem, itemIndex) => (
                                        <div key={itemIndex} className="deal-item">
                                            <input
                                                type="text"
                                                placeholder="Item name"
                                                value={dealItem.name}
                                                onChange={(e) => handleSalonsDealItemChange(e, dealIndex, itemIndex)}
                                            />
                                        </div>
                                    ))}

                                    <button
                                        type="button"
                                        onClick={() => handleAddSalonsDealItem(dealIndex)}
                                    >
                                        Add Deal Item
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleRemoveSalonsDeal(dealIndex)}
                                    >
                                        Remove Deal
                                    </button>

                                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                        <label>Total Deal {dealIndex + 1} Price:</label>
                                    </div>
                                    <input
                                        type="text"
                                        placeholder={`Total Price for Deal ${dealIndex + 1}`}
                                        value={vendorData.dealPrices[dealIndex]}
                                        onChange={(e) => handleSalonsDealPriceChange(e, dealIndex)}
                                    />
                                </div>
                            ))}

                        <button type="button" onClick={handleAddSalonsDeal}>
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

export default AddSalonsDeal;

