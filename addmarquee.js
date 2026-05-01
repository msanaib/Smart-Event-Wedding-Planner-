import React, { useState } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddMarquee = () => {
    const [vendorData, setVendorData] = useState({
        marqueeCapacity: [{ name: "", price: "" }],
        marqueeDecorImages: [],
    });


    const handleMarqueeCapacityChange = (e, index) => {
        const updatedMarqueeCapacitys = [...vendorData.marqueeCapacity];
        updatedMarqueeCapacitys[index].name = e.target.value;
        setVendorData({ ...vendorData, marqueeCapacity: updatedMarqueeCapacitys });
    };

    const handleMarqueeCapacityPriceChange = (e, index) => {
        const updatedMarqueeCapacitys = [...vendorData.marqueeCapacity];
        updatedMarqueeCapacitys[index].price = e.target.value;
        setVendorData({ ...vendorData, marqueeCapacity: updatedMarqueeCapacitys });
    };

    const handleAddMarqueeCapacity = () => {
        const updatedMarqueeCapacitys = [...vendorData.marqueeCapacity];
        updatedMarqueeCapacitys.push({ name: "", price: "" });
        setVendorData({ ...vendorData, marqueeCapacity: updatedMarqueeCapacitys });
    };

    const handleRemoveMarqueeCapacity = (index) => {
        const updatedMarqueeCapacitys = [...vendorData.marqueeCapacity];
        updatedMarqueeCapacitys.splice(index, 1);
        setVendorData({ ...vendorData, marqueeCapacity: updatedMarqueeCapacitys });
    };

    const [marqueeDecorImages, setmarqueeDecorImages] = useState([]);

    const handleMarqueeDecorImageChange = (e) => {
        const files = e.target.files;
        const updatedImages = [...vendorData.marqueeDecorImages];

        for (let i = 0; i < files.length; i++) {
            updatedImages.push(files[i]);
        }

        setVendorData((prevData) => ({
            ...prevData,
            marqueeDecorImages: updatedImages,
        }));

        console.log('Great! You have selected some new images:', updatedImages);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        console.log('Data before sending:', vendorData.marqueeDecorImages);

        const formData = new FormData();

        vendorData.marqueeCapacity.forEach((marqueeCapacity, index) => {
            formData.append(`marqueeCapacity[${index}][name]`, marqueeCapacity.name);
            formData.append(`marqueeCapacity[${index}][price]`, marqueeCapacity.price);
        });

        vendorData.marqueeDecorImages.forEach((imageFile, index) => {
            formData.append('marqueeDecorImages', imageFile);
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
                    marqueeCapacity: [{ name: "", price: "" }],
                    marqueeDecorImages: [],
                });

                // Update the local state with the fetched data
                // setVendorData(response.data.vendor);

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
                                <label htmlFor="marqueeCapacity" style={{ color: 'white', marginLeft: '100px' }}>Marquee Capacity:</label>
                            </div>
                            {vendorData.marqueeCapacity.map((marqueecapacity, index) => (
                                <div key={index} className="marquee-Capacity">
                                    <input
                                        type="text"
                                        placeholder="Marquee Capacity"
                                        className="form-control"
                                        value={marqueecapacity.name}
                                        onChange={(e) => handleMarqueeCapacityChange(e, index)}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Price"
                                        className="form-control"
                                        value={marqueecapacity.price}
                                        onChange={(e) => handleMarqueeCapacityPriceChange(e, index)}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-primary navbar-dark bg-dark al mx-auto my-1"
                                        onClick={() => handleRemoveMarqueeCapacity(index)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button"
                                className="btn btn-primary navbar-dark bg-dark al mx-auto my-1"
                                onClick={handleAddMarqueeCapacity}
                            >
                                Add More
                            </button>
                            <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                <label htmlFor="marqueeDecorImages" style={{ color: 'white', marginLeft: '100px' }}>Decorations :</label>
                            </div>
                            <input
                                type="file"
                                name="marqueeDecorImages"
                                accept="image/*"
                                className="form-control"
                                multiple
                                onChange={(e) => handleMarqueeDecorImageChange(e)}
                            />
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

export default AddMarquee;

