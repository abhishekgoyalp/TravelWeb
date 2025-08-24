import React, { useState } from "react";
import "./Form.css";
import axios from "axios";

export const Form = (props) => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        destination: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:5000/contact",
                formData   // axios auto converts JS object → JSON
            );

            console.log("Success:", response.data);
            alert("Form submitted successfully!");
        } catch (error) {
            console.error("Error:", error);
            alert("Failed to submit form.");
        }
    };
    return (
        <>
            <div className="contact-container">
                <div className="overlay"></div>

                <div className="form-box">
                    <h2>{props.title}</h2>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                        {props.pageName !== "Request Callback" ? (
                            <input
                                type="text"
                                name="destination"
                                placeholder="Preferred Destination"
                                value={formData.destination}
                                onChange={handleChange}
                            />
                        ) : <input
                            type="text"
                            name="destination"
                            placeholder={props.destination}
                            value={formData.destination}
                            disabled
                        />}

                        <textarea
                            name="message"
                            rows="4"
                            placeholder="Your Message"
                            value={formData.message}
                            onChange={handleChange}
                        ></textarea>

                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>
        </>
    )
}