import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddCarService = () => {
    const [vendorData, setVendorData] = useState({
        carService: [{ name: "", price: "" }],
        carServiceImages: [],
    });




    const [carServiceImages, setCarServiceImages] = useState([]);

    const handleCarServiceImageChange = (e, index) => {
        const files = e.target.files;
        const updatedImages = [...vendorData.carServiceImages];

        if (files.length > 0) {
            updatedImages[index] = files[0]; // Store the file object
        } else {
            updatedImages[index] = null; // Clear the image if no file is selected
        }

        setVendorData((prevData) => ({
            ...prevData,
            carServiceImages: updatedImages,
        }));
    };



    const handleCarServiceChange = (e, index) => {
        const updatedCarService = [...vendorData.carService];
        updatedCarService[index].name = e.target.value;
        setVendorData({ ...vendorData, carService: updatedCarService });
    };

    const handleCarServicePriceChange = (e, index) => {
        const updatedCarService = [...vendorData.carService];
        updatedCarService[index].price = e.target.value;
        setVendorData({ ...vendorData, carService: updatedCarService });
    };

    const handleAddCarService = () => {
        const updatedCarService = [...vendorData.carService];
        updatedCarService.push({ name: "", price: "" });
        setVendorData({ ...vendorData, carService: updatedCarService });
        setCarServiceImages([...carServiceImages, null]);
    };

    const handleRemoveCarService = (index) => {
        const updatedCarService = [...vendorData.carService];
        updatedCarService.splice(index, 1);

        const updatedImages = [...carServiceImages];
        updatedImages.splice(index, 1);

        setVendorData({ ...vendorData, carService: updatedCarService });
        setCarServiceImages(updatedImages);
    };





    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        console.log('Data before sending:', vendorData.carServiceImages);

        const formData = new FormData();

        vendorData.carService.forEach((carService, index) => {
            formData.append(`carService[${index}][name]`, carService.name);
            formData.append(`carService[${index}][price]`, carService.price);
        });

        vendorData.carServiceImages.forEach((imageFile, index) => {
            formData.append('carServiceImages', imageFile);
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
                    carService: [{ name: "", price: "" }],
                    carServiceImages: [],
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
                </div>
                <div className="d-flex justify-content-center align-items-center flex-grow-1">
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
                                    <label htmlFor="carService">Car Service:</label>
                                </div>
                                {vendorData.carService.map((carService, index) => (
                                    <div key={index} className="car-Service">
                                        <input
                                            type="text"
                                            placeholder="Car Service"
                                            value={carService.name}
                                            onChange={(e) => handleCarServiceChange(e, index)}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Price"
                                            value={carService.price}
                                            onChange={(e) => handleCarServicePriceChange(e, index)}
                                        />
                                        <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                            <label htmlFor="image">Upload Image:</label>
                                        </div>
                                        <input
                                            type="file"
                                            name="carServiceImages"
                                            accept="image/*"
                                            className="form-control"
                                            multiple
                                            onChange={(e) => handleCarServiceImageChange(e, index)}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => handleRemoveCarService(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={handleAddCarService}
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

export default AddCarService;