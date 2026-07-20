//*************Add code STATIC**************************


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Kcozm_img_add() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    sub_heading: "",
    heading: "",
    description: "",
    button_label: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  // Text Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Image Change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Add API
  const handleSubmit = async (e) => {
    e.preventDefault();

    // FormData banaya kyuki image bhejna hai (multipart/form-data)
    const data = new FormData();
    data.append("sub_heading", formData.sub_heading);
    data.append("heading", formData.heading);
    data.append("description", formData.description);
    data.append("button_label", formData.button_label);
    data.append("image", image); // file yaha append hota hai

    try {
      const response = await axios.post(
        "https://kcozmsalon.com/test/index.php/Kcozm_Api/add_home_banner",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success === "1") {
        alert(response.data.message);

        setFormData({
          sub_heading: "",
          heading: "",
          description: "",
          button_label: "",
        });
        setImage(null);
        setPreview(null);

        navigate("/kcozm-img");
      }
    } catch (error) {
      console.log("API Error :", error);
    }
  };

  return (
    <main className="nxl-container">
      <div className="nxl-content">

        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Home Banner</h5>
            </div>

            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Create</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/kcozm-img" className="btn btn-primary">
              Banner List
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
                    <h5 className="fw-bold">
                      Add Home Banner
                    </h5>
                  </div>

                  
                  <form onSubmit={handleSubmit} >

                    {/* Row 1 */}
                    <div className="row mb-3">

                      <div className="col-md-6">
                        <label className="form-label">
                          Sub Heading
                        </label>

                        <input
                          type="text"
                          name="sub_heading"
                          className="form-control"
                          placeholder="Enter Sub Heading"
                          value={formData.sub_heading}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">
                          Heading
                        </label>

                        <input
                          type="text"
                          name="heading"
                          className="form-control"
                          placeholder="Enter Heading"
                          value={formData.heading}
                          onChange={handleChange}
                        />
                      </div>

                    </div>

                    {/* Row 2 */}
                    <div className="row mb-3">

                      <div className="col-md-6">
                        <label className="form-label">
                          Button Label
                        </label>

                        <input
                          type="text"
                          name="button_label"
                          className="form-control"
                          placeholder="Enter Button Label"
                          value={formData.button_label}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">
                          Image
                        </label>

                        <input
                          type="file"
                          name="image"
                          accept="image/*"
                          className="form-control"
                          onChange={handleImageChange}
                        />
                      </div>

                    </div>

                    {/* Row 3 - Description */}
                    <div className="row mb-3">

                      <div className="col-md-12">
                        <label className="form-label">
                          Description
                        </label>

                        <textarea
                          name="description"
                          className="form-control"
                          rows="4"
                          placeholder="Enter Description"
                          value={formData.description}
                          onChange={handleChange}
                        ></textarea>
                      </div>

                    </div>

                    {/* Image Preview */}
                    {preview && (
                      <div className="row mb-3">
                        <div className="col-md-3">
                          <label className="form-label">Preview</label>
                          <img
                            src={preview}
                            alt="preview"
                            className="img-fluid rounded border"
                          />
                        </div>
                      </div>
                    )}

                    {/* Buttons */}
                    <div className="d-flex justify-content-end gap-2 mt-4">

                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => navigate("/kcozm-img")}
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="btn btn-primary"
                      >
                        Add Banner
                      </button>

                    </div>

                  </form>

                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}


export default Kcozm_img_add;