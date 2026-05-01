import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddMenu = () => {
    const [vendorData, setVendorData] = useState({
        menuItems: [{ name: "", price: "" }],
    });


    const handleMenuItemChange = (e, index) => {
        if (vendorData && vendorData.menuItems) {
            const updatedMenuItems = [...vendorData.menuItems];
            updatedMenuItems[index].name = e.target.value;
            setVendorData({ ...vendorData, menuItems: updatedMenuItems });
        }
    };

    const handleMenuItemPriceChange = (e, index) => {
        if (vendorData && vendorData.menuItems) {
            const updatedMenuItems = [...vendorData.menuItems];
            updatedMenuItems[index].price = e.target.value;
            setVendorData({ ...vendorData, menuItems: updatedMenuItems });
        }
    };

    const handleAddMenuItem = () => {
        if (vendorData && vendorData.menuItems) {
            const updatedMenuItems = [...vendorData.menuItems];
            updatedMenuItems.push({ name: "", price: "" });
            setVendorData({ ...vendorData, menuItems: updatedMenuItems });
        }
    };

    const handleRemoveMenuItem = (index) => {
        if (vendorData && vendorData.menuItems) {
            const updatedMenuItems = [...vendorData.menuItems];
            updatedMenuItems.splice(index, 1);
            setVendorData({ ...vendorData, menuItems: updatedMenuItems });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');

        const formData = new FormData();

        vendorData.menuItems.forEach((menuItems, index) => {
            formData.append(`menuItems[${index}][name]`, menuItems.name);
            formData.append(`menuItems[${index}][price]`, menuItems.price);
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
                                <label>Menu Items:</label>
                            </div>
                            {
                                vendorData && vendorData.menuItems &&
                                vendorData.menuItems.map((menuItem, index) => (
                                    <div key={index} >
                                        <input
                                            type="text"
                                            placeholder="Item name"
                                            className="form-control"
                                            value={menuItem.name}
                                            onChange={(e) => handleMenuItemChange(e, index)}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Price"
                                            className="form-control"
                                            value={menuItem.price}
                                            onChange={(e) => handleMenuItemPriceChange(e, index)}
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-primary navbar-dark bg-dark al mx-auto my-1"
                                            onClick={() => handleRemoveMenuItem(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))
                            }
                            <button
                                type="button"
                                className="btn btn-primary navbar-dark bg-dark al mx-auto my-1"
                                onClick={handleAddMenuItem}
                            >
                                Add Menu Item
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

export default AddMenu;
