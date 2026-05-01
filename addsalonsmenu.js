import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddSalonsMenu = () => {
    const [vendorData, setVendorData] = useState({
        salonsmenuItems: [{ name: "", price: "" }],
    });

    const handleSalonsMenuItemChange = (e, index) => {
        const updatedSalonsMenuItems = [...vendorData.salonsmenuItems];
        updatedSalonsMenuItems[index].name = e.target.value;
        setVendorData({ ...vendorData, salonsmenuItems: updatedSalonsMenuItems });
    };

    const handleSalonsMenuItemPriceChange = (e, index) => {
        const updatedSalonsMenuItems = [...vendorData.salonsmenuItems];
        updatedSalonsMenuItems[index].price = e.target.value;
        setVendorData({ ...vendorData, salonsmenuItems: updatedSalonsMenuItems });
    };

    const handleAddSalonsMenuItem = () => {
        const updatedSalonsMenuItems = [...vendorData.salonsmenuItems];
        updatedSalonsMenuItems.push({ name: "", price: "" });
        setVendorData({ ...vendorData, salonsmenuItems: updatedSalonsMenuItems });
    };

    const handleRemoveSalonsMenuItem = (index) => {
        const updatedSalonsMenuItems = [...vendorData.salonsmenuItems];
        updatedSalonsMenuItems.splice(index, 1);
        setVendorData({ ...vendorData, salonsmenuItems: updatedSalonsMenuItems });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');

        const formData = new FormData();

        vendorData.salonsmenuItems.forEach((salonsmenuItems, index) => {
            formData.append(`salonsmenuItems[${index}][name]`, salonsmenuItems.name);
            formData.append(`salonsmenuItems[${index}][price]`, salonsmenuItems.price);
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
                    salonsmenuItems: [{ name: "", price: "" }],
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
                        <form onSubmit={handleSubmit} encType="multipart/form-data">
                            <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                <label>Menu Items:</label>
                            </div>
                            {
                                vendorData && vendorData.salonsmenuItems &&
                                vendorData.salonsmenuItems.map((salonsmenuItem, index) => (
                                    <div key={index} className="salons-menu-item">
                                        <input
                                            type="text"
                                            placeholder="Item name"
                                            value={salonsmenuItem.name}
                                            onChange={(e) => handleSalonsMenuItemChange(e, index)}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Price"
                                            value={salonsmenuItem.price}
                                            onChange={(e) => handleSalonsMenuItemPriceChange(e, index)}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveSalonsMenuItem(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            <button
                                type="button"
                                onClick={handleAddSalonsMenuItem}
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

export default AddSalonsMenu;
