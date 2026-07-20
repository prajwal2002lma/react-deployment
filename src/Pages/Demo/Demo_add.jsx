import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const BASE_URL = "https://workfit.co.in/WorkFit/index.php/API"

function Demo_add() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    reality_badge: "",
    reality_heading: "",
    reality_descriptions: "",
    reality_subheading: "",
    reality_btn_label: "",
  })

  const handleInputChange =(e) =>{
    const {name,value} = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const handleCreate = async () => {
    if (!formData.reality_heading.trim()) {
      alert("please enter heading");
      return;
    }

    try {
      const payload = {
        reality_badge: formData.reality_badge,
        reality_heading: formData.reality_heading,
        reality_description: formData.reality_description,
        reality_subheading: formData.reality_subheading,
        reality_btn_label: formData.reality_btn_label
      };

      const res = await axios.post(`${BASE_URL}/add_reality_shift`, payload)

      if (res.data.success === "1") {
        alert(res.data.message);
        navigate("/demo")
      } else {
        alert(res.data.message || "failed");
      }
    } catch (error) {
      console.error(error);
      alert("Api error");
    } finally{
      setLoading(false);
    }
  };

  const handleCancel = () =>{
    setFormData({
      reality_badge: "",
      reality_heading: "",
      reality_description: "",
      reality_subheading: "",
      reality_btn_label: ""
    })
    navigate("/demo");
  }
  return (
    <main className="nxl-container">
      <div className="nxl-content">

        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Reality Shift</h5>
            </div>

            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Create</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/demo" className="btn btn-primary">
              Reality List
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
                    <h5 className="fw-bold">Add Reality Shift</h5>
                  </div>

                  {/* Row 1 */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Heading</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter heading"
                        value={formData.reality_heading}
                        name="reality_heading"
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Description</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter description"
                        value={formData.reality_description}
                        name="reality_description"
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Sub Heading</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter sub heading"
                        value={formData.reality_subheading}
                        name="reality_subheading"
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Button Label</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter button label"
                        value={formData.reality_btn_label}
                        name="reality_btn_label"
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Badge</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter badge text"
                        value={formData.reality_badge}
                        name="reality_badge"
                        onChange={handleInputChange}
                      />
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
                      Add Reality Shift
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

export default Demo_add;