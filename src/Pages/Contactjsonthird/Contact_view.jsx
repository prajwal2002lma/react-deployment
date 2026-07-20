//*************View code STATIC**************************
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const BASE_URL = "https://kcozmsalon.com/test/index.php/Kcozm_Api";

function Contact_view() {

    const { id } = useParams();
    const [reality, setReality] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        axios.post(`${BASE_URL}/get_by_id_get_contact`, { id: id })
            .then((res) => {
                if (res.data.success === "1" || res.data.status === "true") {
                    setReality(res.data.data);
                } else {
                    toast.error("Kcozm detail not found");
                }
            })
            .catch(() => {
                toast.error("Error while fetching data");
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    const handleCancel = () => {
        navigate("/contact-list");
    };

    return (
        <main className="nxl-container">
            <div className="nxl-content">

                {/* PAGE HEADER */}
                <div className="page-header">
                    <div className="page-header-left d-flex align-items-center">
                        <div className="page-header-title">
                            <h5 className="m-b-10">Kcozm</h5>
                        </div>

                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">View</li>
                        </ul>
                    </div>

                    <div className="page-header-right ms-auto">
                        <Link to="/contact-list" className="btn btn-light-brand">
                            Back to List
                        </Link>
                    </div>
                </div>

                {/* MAIN CONTENT */}
                <div className="main-content">
                    <div className="card stretch stretch-full position-relative">

                        {/* Close Button */}
                        <Link to="/contact-list" className="position-absolute top-0 end-0 m-3">
                            <button type="button" className="btn-close"
                                onClick={handleCancel}
                                disabled={loading}>
                            </button>
                        </Link>

                        <div className="card-body">
                            <h5 className="fw-bold mb-4">
                                View Contact Detail
                            </h5>
                            

                            <div className="row">
                                <div className="col-lg-12">

                                    {/* Title */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Title
                                        </label>
                                        <p>
                                            {reality?.title || "-"}
                                        </p>
                                    </div>

                                </div>
                            </div>

                            {/* Description */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Description
                                </label>
                                <p>
                                    {reality?.description || "-"}
                                </p>
                            </div>

                            {/* full_name */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Full Name
                                </label>
                                <p>
                                    {reality?.full_name || "-"}
                                </p>
                            </div>

                            {/* email */}
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <label className="form-label">
                                        E-mail
                                    </label>
                                    <p>
                                        {reality?.email || "-"}
                                    </p>
                                </div>

                                {/* phone */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label">
                                            Phone
                                        </label>
                                        <p>
                                            {reality?.phone || "-"}
                                        </p>
                                    </div>

                                    {/* permanent_makeup */}
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Permanent Makeup
                                            </label>
                                            <p>
                                                {reality?.permanent_makeup || "-"}
                                            </p>
                                        </div>
                                    </div>


                                    {/* Message*/}
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Message
                                            </label>
                                            <p>
                                                {reality?.message || "-"}
                                            </p>
                                        </div>
                                    </div>



                                    {/* Created At */}
                                    <div className="mb-0">
                                        <label className="form-label">
                                            Created At
                                        </label>
                                        <p>
                                            {reality?.created_at || "-"}
                                        </p>
                                    </div>




                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </div >
        </main >
    );
}

export default Contact_view;