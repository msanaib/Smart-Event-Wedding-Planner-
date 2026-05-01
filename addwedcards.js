import React, { useState, useEffect } from "react";
import Axios from "axios";
import { Link } from 'react-router-dom';

const AddWedcards = () => {
    const [vendorData, setVendorData] = useState({
        weddingCards: [{ name: "", price: "" }],
        weddingCardsImages: [],
    });






    const [weddingCardsImages, setWeddingCardsImages] = useState([]);

    const handleWeddingCardsImageChange = (e, index) => {
        const files = e.target.files;
        const updatedImages = [...vendorData.weddingCardsImages];

        if (files.length > 0) {
            updatedImages[index] = files[0]; // Store the file object
        } else {
            updatedImages[index] = null; // Clear the image if no file is selected
        }

        setVendorData((prevData) => ({
            ...prevData,
            weddingCardsImages: updatedImages,
        }));
    };


    const handleWeddingCardsChange = (e, index) => {
        const updatedWeddingCards = [...vendorData.weddingCards];
        updatedWeddingCards[index].name = e.target.value;
        setVendorData({ ...vendorData, weddingCards: updatedWeddingCards });
    };

    const handleWeddingCardsPriceChange = (e, index) => {
        const updatedWeddingCards = [...vendorData.weddingCards];
        updatedWeddingCards[index].price = e.target.value;
        setVendorData({ ...vendorData, weddingCards: updatedWeddingCards });
    };

    const handleAddWeddingCards = () => {
        const updatedWeddingCards = [...vendorData.weddingCards];
        updatedWeddingCards.push({ name: "", price: "" });
        setVendorData({ ...vendorData, weddingCards: updatedWeddingCards });
        setWeddingCardsImages([...weddingCardsImages, null]);
    };

    const handleRemoveWeddingCards = (index) => {
        const updatedWeddingCards = [...vendorData.weddingCards];
        updatedWeddingCards.splice(index, 1);

        const updatedImages = [...weddingCardsImages];
        updatedImages.splice(index, 1);

        setVendorData({ ...vendorData, weddingCards: updatedWeddingCards });
        setWeddingCardsImages(updatedImages);
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        const vendorEmail = localStorage.getItem('vendorEmail');
        console.log('Data before sending:', vendorData.weddingCardsImages);

        const formData = new FormData();

        vendorData.weddingCards.forEach((weddingCards, index) => {
            formData.append(`weddingCards[${index}][name]`, weddingCards.name);
            formData.append(`weddingCards[${index}][price]`, weddingCards.price);
        });

        vendorData.weddingCardsImages.forEach((imageFile, index) => {
            formData.append('weddingCardsImages', imageFile);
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
                    weddingCards: [{ name: "", price: "" }],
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
                                <label htmlFor="weddingCards">Wedding Cards:</label>
                            </div>

                            {vendorData && vendorData.weddingCards &&
                                vendorData.weddingCards.map((weddingCards, index) => (
                                    <div key={index} className="wedding-Cards">
                                        <input
                                            type="text"
                                            placeholder="Wedding Cards"
                                            value={weddingCards.name}
                                            onChange={(e) => handleWeddingCardsChange(e, index)}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Price"
                                            value={weddingCards.price}
                                            onChange={(e) => handleWeddingCardsPriceChange(e, index)}
                                        />
                                        <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                                            <label htmlFor="image">Upload Image:</label>
                                        </div>
                                        <input
                                            type="file"
                                            name="weddingCardsImages"
                                            accept="image/*"
                                            className="form-control"
                                            multiple
                                            onChange={(e) => handleWeddingCardsImageChange(e, index)}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => handleRemoveWeddingCards(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            <button
                                type="button"
                                onClick={handleAddWeddingCards}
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

export default AddWedcards;
