//*************View code STATIC**************************
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function Kcozm_img_view() {
  const { id } = useParams();
  const [banner,setBanner] = useState({});
  
  //Get By Id API
  const getBannerDetails = async() => {
    try {
        const response =await axios.post(
            "https://kcozmsalon.com/test/index.php/Kcozm_Api/get_by_id_home_banner",
            {
                id: id,
            }
        );

        if(response.data.success === "1"){
            setBanner(response.data.data);
        }
  } catch (error) {
  console.log("API Error:",error);
  } 
};

 useEffect(() => {
    getBannerDetails();
  }, []);

 return (
    <main className="nxl-container">
      <div className="nxl-content">

        {/* PAGE HEADER */}
        <div className="page-header">
          <div className="page-header-left d-flex align-items-center">
            <div className="page-header-title">
              <h5 className="m-b-10">Home Banner</h5>
            </div>

            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">View</li>
            </ul>
          </div>

          <div className="page-header-right ms-auto">
            <Link to="/kcozm-img" className="btn btn-light-brand">
              Back to List
            </Link>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="main-content">
          <div className="card stretch stretch-full position-relative">

            {/* Close Button */}
            <Link
              to="/kcozm-img"
              className="position-absolute top-0 end-0 m-3"
            >
              <button
                type="button"
                className="btn-close"
              ></button>
            </Link>

            <div className="card-body">
              <h5 className="fw-bold mb-4">
                View Home Banner
              </h5>

              <div className="row">
                <div className="col-lg-12">

                  {/* Image */}
                  <div className="mb-3">
                    <label className="form-label">
                      Image
                    </label>
                    <br />

                    <img
                      src={banner.image}
                      alt="banner"
                      className="img-fluid rounded border"
                      style={{ maxWidth: "300px" }}
                    />
                  </div>

                  {/* Sub Heading */}
                  <div className="mb-3">
                    <label className="form-label">
                      Sub Heading
                    </label>

                    <p>{banner.sub_heading}</p>
                  </div>

                  {/* Heading */}
                  <div className="mb-3">
                    <label className="form-label">
                      Heading
                    </label>

                    <p>{banner.heading}</p>
                  </div>

                  {/* Button Label */}
                  <div className="mb-3">
                    <label className="form-label">
                      Button Label
                    </label>

                    <p>{banner.button_label}</p>
                  </div>

                  {/* Description */}
                  <div className="mb-3">
                    <label className="form-label">
                      Description
                    </label>

                    <p>{banner.description}</p>
                  </div>

                  {/* Created At */}
                  <div className="mb-0">
                    <label className="form-label">
                      Created At
                    </label>

                    <p>{banner.created_at}</p>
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

export default Kcozm_img_view;