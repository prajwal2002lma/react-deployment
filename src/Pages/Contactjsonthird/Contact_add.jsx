import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const BASE_URL = "https://kcozmsalon.com/test/index.php/Kcozm_Api";

function Contact_add() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // Step 1 
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        "title": "",
        "description": "",
        "full_name": "",
        "email": "",
        "phone": "",
        "permanent_makeup": "",
        "message": "",
    })


    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => {
            const updatedData = {
                ...prev,
                [name]: value
            };

            // 👇 Real-time validation
            validateField(name, value);


            return updatedData;
        });
    }

    const validateField = (name, value) => {
        let error = "";

        switch (name) {

            case "title":
                if (!value.trim()) {
                    error = "Title is required";
                } else if (value.length < 3) {
                    error = "Title must be at least 3 characters";
                }
                break;

            case "description":
                if (!value.trim()) {
                    error = "Description is required";
                } else if (value.length < 10) {
                    error = "Description must be at least 10 characters";
                }
                break;

            case "full_name":
                if (!value.trim()) {
                    error = "Full Name is required";
                } else if (value.length < 3) {
                    error = "Full Name must be at least 3 characters";
                } else if (!/^[A-Za-z\s]+$/.test(value)) {
                    error = "Only letters and spaces allowed";
                }
                break;

            case "email":
                if (!value.trim()) {
                    error = "Email is required";
                } else if (
                    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
                ) {
                    error = "Enter valid email";
                }
                break;

            case "phone":
                if (!value.trim()) {
                    error = "Phone is required";
                } else if (!/^[0-9]{10}$/.test(value)) {
                    error = "Phone must be 10 digits";
                }
                break;

            case "permanent_makeup":
                if (!value.trim()) {
                    error = "Permanent Makeup is required";
                } else if (value.length < 5) {
                    error = "Minimum 5 characters";
                }
                break;

            case "message":
                if (!value.trim()) {
                    error = "Message is required";
                } else if (value.length < 10) {
                    error = "Message must be at least 10 characters";
                }
                break;

            default:
                break;
        }

        setErrors((prev) => ({
            ...prev,
            [name]: error,
        }));
    };

    // Start Validation
    // 👇 Validation Function 
    // Step 2
    const validate = () => {
        let newErrors = {};

        // Title
        if (!formData.title.trim()) {
            newErrors.title = "Title is required";
        }
        else if (formData.title.length < 3) {
            newErrors.title = "Title must be at least 3 characters";
        }

        // Description
        if (!formData.description.trim()) {
            newErrors.description = "Description is required";
        }
        else if (formData.description.length < 10) {
            newErrors.description = "Description must be at least 10 characters";
        }

        // Full Name
        if (!formData.full_name.trim()) {
            newErrors.full_name = "Full Name is required";
        }
        else if (formData.full_name.length < 3) {
            newErrors.full_name = "Full Name must be at least 3 characters";
        }
        else if (!/^[A-Za-z\s]+$/.test(formData.full_name)) {
            newErrors.full_name = "Full Name must contain only letters and spaces";
        }

        // Email
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
        ) {
            newErrors.email = "Enter valid email";
        }

        // Phone
        if (!formData.phone.trim()) {
            newErrors.phone = "Phone is required";
        } else if (!/^[0-9]{10}$/.test(formData.phone)) {
            newErrors.phone = "Phone must be 10 digits";
        }

        // Permanent Makeup
        if (!formData.permanent_makeup.trim()) {
            newErrors.permanent_makeup = "Permanent Makeup is required";
        }
        else if (formData.permanent_makeup.length < 5) {
            newErrors.permanent_makeup = "Permanent Makeup must be at least 5 characters";
        }

        // Message
        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        }
        else if (formData.message.length < 10) {
            newErrors.message = "Message must be at least 10 characters";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // End Validation


    // Start Validation
    // Step 3

    const handleCreate = async () => {

        if (!validate()) {
            return;
        }

        // End Validation

        setLoading(true);

        try {
            const payload = {
                title: formData.title,
                description: formData.description,
                full_name: formData.full_name,
                email: formData.email,
                phone: formData.phone,
                permanent_makeup: formData.permanent_makeup,
                message: formData.message,
            }

            const res = await axios.post(`${BASE_URL}/add_get_contact`, payload)

            if (res.data.success === "1") {
                alert(res.data.message);
                navigate("/contact-list");
            } else {
                alert(res.data.message || "Created  failted")
            }
        } catch (error) {
            console.error(error);
            alert("Api error");

        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            "title": "",
            "description": "",
            "full_name": "",
            "email": "",
            "phone": "",
            "permanent_makeup": "",
            "message": "",
        });
        navigate("/contact-list")
    }


    return (
        <main className="nxl-container">
            <div className="nxl-content">

                {/* Page Header */}
                <div className="page-header">
                    <div className="page-header-left d-flex align-items-center">
                        <div className="page-header-title">
                            <h5 className="m-b-10">Contact Details</h5>
                        </div>

                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">Create</li>
                        </ul>
                    </div>

                    <div className="page-header-right ms-auto">
                        <Link
                            to="/contact-list" className="btn btn-primary">
                            Contact List
                        </Link>
                    </div>
                </div>

                {/* Main Content */}
                <div className="main-content">
                    <div className="row">
                        <div className="col-12">
                            <div className="card stretch stretch-full">
                                <div className="card-body">

                                    <div className="mb-4">
                                        <h5 className="fw-bold">Add Contact</h5>
                                    </div>

                                    {/* Row 1 */}
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label">Title</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter title"
                                                value={formData.title}
                                                name="title"
                                                onChange={handleInputChange}
                                            />
                                            {errors.title && (
                                                <small className="text-danger">
                                                    {errors.title}
                                                </small>
                                            )}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">Description</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter description"
                                                value={formData.description}
                                                name="description"
                                                onChange={handleInputChange}
                                            />
                                            {errors.description && (
                                                <small className="text-danger">
                                                    {errors.description}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    {/* Row 2 */}
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label">Full-Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter full name"
                                                value={formData.full_name}
                                                name="full_name"
                                                onChange={handleInputChange}
                                            />
                                            {errors.full_name && (
                                                <small className="text-danger">
                                                    {errors.full_name}
                                                </small>
                                            )}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">E-mail</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter e-mail"
                                                value={formData.email}
                                                name="email"
                                                onChange={handleInputChange}
                                            />
                                            {errors.email && (
                                                <small className="text-danger">
                                                    {errors.email}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    {/* Row 3 */}
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label">Phone</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter phone number"
                                                value={formData.phone}
                                                name="phone"
                                                onChange={handleInputChange}
                                            />
                                            {errors.phone && (
                                                <small className="text-danger">
                                                    {errors.phone}
                                                </small>
                                            )}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label">Permanent-Makeup</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter permanent-makeup information"
                                                value={formData.permanent_makeup}
                                                name="permanent_makeup"
                                                onChange={handleInputChange}
                                            />
                                            {errors.permanent_makeup && (
                                                <small className="text-danger">
                                                    {errors.permanent_makeup}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    {/* Row 4 */}
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label">Message</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter message"
                                                value={formData.message}
                                                name="message"
                                                onChange={handleInputChange}
                                            />
                                            {errors.message && (
                                                <small className="text-danger">
                                                    {errors.message}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    {/* Buttons */}
                                    <div className="d-flex justify-content-end gap-2 mt-4">
                                        <button className="btn btn-danger"
                                            onClick={handleCancel}
                                            disabled={loading}
                                        >
                                            Cancel
                                        </button>

                                        <button className="btn btn-primary"
                                            onClick={handleCreate}
                                            disabled={loading}
                                        >
                                            Add Contact
                                        </button>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </main>
    );
}

export default Contact_add;