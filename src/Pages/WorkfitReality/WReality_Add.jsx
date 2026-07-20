import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const BASE_URL = "https://workfit.co.in/WorkFit/index.php/API";

function WReality_Add() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    reality_badge: "",
    reality_heading: "",
    reality_description: "",
    reality_subheading: "",
    reality_btn_label: "",
  });

  /* ================= INPUT CHANGE ================= */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= CREATE REALITY SHIFT ================= */
  const handleCreate = async () => {
    if (!formData.reality_heading.trim()) {
      alert("Please enter heading");
      return;
    }

    setLoading(true);

    try {
  
      const payload = {
        reality_badge: formData.reality_badge,
        reality_heading: formData.reality_heading,
        reality_description: formData.reality_description,
        reality_subheading: formData.reality_subheading,
        reality_btn_label: formData.reality_btn_label,
      };

      // Axios by-default JSON 
      const res = await axios.post(`${BASE_URL}/add_reality_shift`, payload);

      if (res.data.success === "1") {
        alert(res.data.message);
        navigate("/team");
      } else {
        alert(res.data.message || "Create failed");
      }
    } catch (error) {
      console.error(error);
      alert("API Error");
    } finally {
      setLoading(false);
    }
  };

  /* ================= CANCEL ================= */
  const handleCancel = () => {
    setFormData({
      reality_badge: "",
      reality_heading: "",
      reality_description: "",
      reality_subheading: "",
      reality_btn_label: "",
    });
    navigate("/team");
  };

  return (
    <main className="nxl-container">
      <div className="nxl-content">
        {/* [ page-header ] start */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Reality Shift</h5>
            </div>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="index.html">Home</a>
              </li>
              <li className="breadcrumb-item">Create</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/team" className="btn btn-primary">
              <i className="feather-plus me-2" />
              Reality List
            </Link>
          </div>
        </div>
        {/* [ page-header ] end */}

        {/* [ Main Content ] start */}
        <div className="main-content">
          <div className="row">
            <div className="col-12">
              <div className="card stretch stretch-full">
                <div className="card-body">
                  <div className="row">
                    <div className="col-lg-8">
                      <div className="mb-4">
                        <h5 className="fw-bold">Add Reality Shift</h5>
                      </div>

                      {/* ROW 1: heading + description  */}
                      <div className="row mb-3">
                        <div className="col-md-6 mb-3 mb-md-0">
                          <label className="form-label">Heading</label>
                          <input
                            type="text"
                            className="form-control"
                            name="reality_heading"
                            value={formData.reality_heading}
                            onChange={handleInputChange}
                            placeholder="Enter heading"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Description</label>
                          <input
                            type="text"
                            className="form-control"
                            name="reality_description"
                            value={formData.reality_description}
                            onChange={handleInputChange}
                            placeholder="Enter description"
                          />
                        </div>
                      </div>

                      {/*  ROW 2: subheading + btn_label */}
                      <div className="row mb-3">
                        <div className="col-md-6 mb-3 mb-md-0">
                          <label className="form-label">Sub Heading</label>
                          <input
                            type="text"
                            className="form-control"
                            name="reality_subheading"
                            value={formData.reality_subheading}
                            onChange={handleInputChange}
                            placeholder="Enter sub heading"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Button Label</label>
                          <input
                            type="text"
                            className="form-control"
                            name="reality_btn_label"
                            value={formData.reality_btn_label}
                            onChange={handleInputChange}
                            placeholder="Enter button label"
                          />
                        </div>
                      </div>

                      {/*  ROW 3: badge */}
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">Badge</label>
                          <input
                            type="text"
                            className="form-control"
                            name="reality_badge"
                            value={formData.reality_badge}
                            onChange={handleInputChange}
                            placeholder="Enter badge text"
                          />
                        </div>
                      </div>

                      {/* ACTION BUTTONS  */}
                      <div className="d-flex justify-content-end gap-2 mt-4">
                        <button
                          className="btn btn-md bg-soft-danger text-danger"
                          onClick={handleCancel}
                          disabled={loading}
                        >
                          Cancel
                        </button>
                        <button
                          className="btn btn-md btn-primary"
                          onClick={handleCreate}
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                              />
                              Adding...
                            </>
                          ) : (
                            "Add Reality Shift"
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* [ Main Content ] end */}
      </div>
    </main>
  );
}

export default WReality_Add;