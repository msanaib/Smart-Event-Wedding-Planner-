import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddDeal = () => {
    const [vendorData, setVendorData] = useState({
        deals: [{ name: "", price: "", items: [{ name: "" }] }],
        dealItems: [],
        dealPrices: [],
    });



    const handleDealChange = (e, dealIndex) => {
        const updatedDeals = [...vendorData.deals];
        updatedDeals[dealIndex].name = e.target.value;

        if (!Array.isArray(updatedDeals[dealIndex].items)) {
            updatedDeals[dealIndex].items = [];
        }

        setVendorData({ ...vendorData, deals: updatedDeals });
    };

    const handleDealItemChange = (e, dealIndex, itemIndex) => {
        const updatedDeals = [...vendorData.deals];
        const updatedItems = [...updatedDeals[dealIndex].items];
        updatedItems[itemIndex].name = e.target.value;
        setVendorData({ ...vendorData, deals: updatedDeals });
    };

    const handleDealPriceChange = (e, dealIndex) => {
        console.log('Entering handleDealPriceChange');

        const updatedDealPrices = [...vendorData.dealPrices];
        updatedDealPrices[dealIndex] = e.target.value;

        setVendorData({ ...vendorData, dealPrices: updatedDealPrices });
        console.log('Updated Deal Prices:', updatedDealPrices);
    };


    const handleAddDeal = () => {
        const updatedDeals = [...vendorData.deals];
        const updatedDealPrices = [...vendorData.dealPrices];

        updatedDeals.push({ name: "", price: "", items: [{ name: "" }] });
        updatedDealPrices.push(""); // Add a default value for the new deal

        setVendorData({ ...vendorData, deals: updatedDeals, dealPrices: updatedDealPrices });
    };


    const handleAddDealItem = (dealIndex) => {
        const updatedDeals = [...vendorData.deals];
        const updatedItems = [...updatedDeals[dealIndex].items];
        updatedItems.push({ name: "" });
        updatedDeals[dealIndex].items = updatedItems;
        setVendorData({ ...vendorData, deals: updatedDeals });
    };

    const handleRemoveDeal = (dealIndex) => {
        const updatedDeals = [...vendorData.deals];
        updatedDeals.splice(dealIndex, 1);
        setVendorData({ ...vendorData, deals: updatedDeals });
    };




    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        const formData = new FormData();

        vendorData.deals.forEach((deal, index) => {
            if (deal && deal.name) {
                formData.append(`deals[${index}][name]`, deal.name);
                if (Array.isArray(deal.items)) {
                    deal.items.forEach((item, itemIndex) => {
                        if (item && item.name) {
                            formData.append(`deals[${index}][items][${itemIndex}][name]`, item.name);
                        }
                    });
                }
                formData.append(`deals[${index}][price]`, vendorData.dealPrices[index]);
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
                    dealItems: [{ name: "", price: "" }],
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
                                vendorData && vendorData.deals &&
                                vendorData.deals.map((deal, dealIndex) => (
                                    <div key={dealIndex}>
                                        {console.log('Current Deal:', deal)}
                                        <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                            <label>Deal {dealIndex + 1}:</label>
                                        </div>
                                        <input
                                            type="text"
                                            id={`deals[${dealIndex}]`}
                                            name={`deals[${dealIndex}]`}
                                            className="form-control"
                                            value={deal.name}
                                            onChange={(e) => handleDealChange(e, dealIndex)}
                                        />

                                        <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                            <label>Deal {dealIndex + 1} Items:</label>
                                        </div>
                                        {Array.isArray(deal.items) && deal.items.map((dealItem, itemIndex) => (
                                            <div key={itemIndex} className="deal-item">
                                                <input
                                                    type="text"
                                                    placeholder="Item name"
                                                    value={dealItem.name}
                                                    onChange={(e) => handleDealItemChange(e, dealIndex, itemIndex)}
                                                />
                                            </div>
                                        ))}

                                        <button
                                            type="button"
                                            onClick={() => handleAddDealItem(dealIndex)}
                                        >
                                            Add Deal Item
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleRemoveDeal(dealIndex)}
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
                                            onChange={(e) => handleDealPriceChange(e, dealIndex)}
                                        />
                                    </div>
                                ))}

                            <button type="button" onClick={handleAddDeal}>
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

export default AddDeal;

