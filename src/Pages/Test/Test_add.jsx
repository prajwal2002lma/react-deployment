import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const BASE_URL = "https://kcozmsalon.com/test/index.php/Kcozm_Api";

function Test_add() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    "pre_heading": "",
    "main_title": "",
    "description": "",
  })

  const handleInputChange = (e) => {
    const { name,value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const handleCreate = async () => {
    if (! formData.pre_heading.trim()) {
      alert("Please enter heading");
      return;
    }
    setLoading(true);

    try{
      const payload = {
        pre_heading: formData.pre_heading,
        main_title: formData.main_title,
        description: formData.description,
      }

      const res = await axios.post(`${BASE_URL}/add_home_luxury_detail`, payload)

      if (res.data.success ==="1") {
        alert(res.data.message);
        navigate("/kcozm-list");
      }else{
        alert(res.data.message || "Created  failted")
      }
    } catch (error) {
      console.error(error);
      alert("Api error");

    }finally{
      setLoading(false);
    }
  };

  const handleCancel =() => {
    setFormData({
      "Pre_heading": "",
      "main_title": "",
      "description": "",
    });
    navigate ("/kcozm-list");
  }


  return (
    <main className="nxl-container">
      <div className="nxl-content">

        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Kcozm Detail</h5>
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
             to="/kcozm-list" className="btn btn-primary">
              Kcozm List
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
                    <h5 className="fw-bold">Add Kcozm</h5>
                  </div>

                  {/* Row 1 */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Heading one</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter heading"
                        value={formData.pre_heading}
                        name="pre_heading"
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Kcozm Description</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter description"
                        value={formData.description}
                        name="description"
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Main Heading</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter sub heading"
                        value={formData.main_title}
                        name="main_title"
                        onChange={handleInputChange}
                      />
                    </div>

                    {/* <div className="col-md-6">
                      <label className="form-label">Button Label</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter button label"
                      />
                    </div> */}
                  </div>

                  {/* Row 3 */}
                  {/* <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Badge</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter badge text"
                      />
                    </div>
                  </div> */}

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
                      Add Kcozm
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

export default Test_add;