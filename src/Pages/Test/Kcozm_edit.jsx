// *************Edit code STATIC**************************

import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";


const BASE_URL = "https://kcozmsalon.com/test/index.php/Kcozm_Api"

function Kcozm_edit() {
    const {id} = useParams();
    const navigate = useNavigate();

    const [loading , setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const [formData, setFormData] = useState({
        "pre_heading": "",
        "main_title": "",
        "description": ""
    })

    /* ================= GET BY ID ================= */
    useEffect(() =>{
        if(!id) return;

         // Sirf JSON bhej rahe hain (FormData nahi)

        axios.post(`${BASE_URL}/get_by_id_home_luxury_detail`, { id: id })
        .then((res) => {
            if(res.data.success === "1" || res.data.status === "true"){
                const data = res.data.data;
                setFormData({
                pre_heading: data.pre_heading || "",
                description: data.description || "",
                main_title: data.main_title || ""
            })
        } else{
            toast.error("kcozm data not found");
        }
    })
    .catch(() => {
        toast.error("error while fetching");
    })
    .finally(() =>{
        setFetching(false);
    })
             
    }, [id]);


/* ================= INPUT CHANGE ================= */
const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 /* ================= UPDATE ================= */
const handleUpdate = async () => {
    setLoading(true);

    try {
        const payload = {
            id : id,
            pre_heading: formData.pre_heading,
            description: formData.description,
            main_title: formData.main_title
        }
        const res = await axios.post(`${BASE_URL}/update_home_luxury_detail`, payload)

        if(res.data.success === "1" || res.data.status === "true"){
            toast.success(res.data.message);
            navigate("/kcozm-list");

        } else{
            toast.error(res.data.message || "update failed");
        }
    } catch (error) {
        toast.error("something went wrong");
    }
    finally{
        setLoading(false);
    }
}


/* ================= CANCEL ================= */
const handleCancel = () => {
    navigate("/kcozm-list");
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
              <li className="breadcrumb-item">Edit</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/kcozm-list" className="btn btn-light-brand">
              Back to List
            </Link>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="main-content">
          <div className="row">
            <div className="col-12">
              <div className="card stretch stretch-full">
                <div className="card-body">

                  <div className="row">
                    <div className="col-lg-8">

                      <div className="mb-4">
                        <h5 className="fw-bold">
                          Edit Kcozm
                        </h5>
                      </div>

                      {/* Row 1 */}
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">
                            Heading
                          </label>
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
                          <label className="form-label">
                            Description
                          </label>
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
                          <label className="form-label">
                            Main Title
                          </label>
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
                          <label className="form-label">
                            Button Label
                          </label>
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
                          <label className="form-label">
                            Badge
                          </label>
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
                        onClick={handleUpdate}
                        >
                          Update Kcozm
                        </button>
                      </div>

                    </div>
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

export default Kcozm_edit;
