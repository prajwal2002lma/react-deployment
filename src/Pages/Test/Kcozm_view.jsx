//*************View code STATIC**************************
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const BASE_URL = "https://kcozmsalon.com/test/index.php/Kcozm_Api";

function Kcozm_View() {

    const { id } = useParams();
    const [reality, setReality] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        axios.post(`${BASE_URL}//get_by_id_home_luxury_detail`, { id: id })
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
                            <li className="breadcrumb-item">View</li>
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
                    <div className="card stretch stretch-full position-relative">

                        {/* Close Button */}
                        <Link to="/kcozm-list" className="position-absolute top-0 end-0 m-3">
                            <button type="button" className="btn-close"
                                onClick={handleCancel}
                                disabled={loading}>
                            </button>
                        </Link>

                        <div className="card-body">
                            <h5 className="fw-bold mb-4">
                                View Kcozm
                            </h5>

                            <div className="row">
                                <div className="col-lg-12">

                                    {/* Badge */}
                                    {/* <div className="mb-3">
                                        <label className="form-label">
                                            Badge
                                        </label>
                                        <div>
                                            <span className="badge bg-success">
                                                Sample Badge
                                            </span>
                                        </div>
                                    </div> */}

                                    {/* Heading */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Heading
                                        </label>
                                        <p>
                                            {reality?.pre_heading || ""}
                                        </p>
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

                                    {/* Sub Heading + Button Label */}
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                Main Title
                                            </label>
                                            <p>
                                                {reality?.main_title || "-"}
                                            </p>
                                        </div>

                                        {/* <div className="col-md-6">
                                            <label className="form-label">
                                                Button Label
                                            </label>
                                            <div>
                                                <span className="badge bg-primary">
                                                    Get Started
                                                </span>
                                            </div>
                                        </div> */}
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

            </div>
        </main>
    );
}

export default Kcozm_View;








// Easy  Code // 

// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";

// function Kcozm_view() {
//   const { id } = useParams();

//   const [luxury, setLuxury] = useState({});

//   // Get By ID API
//   const getLuxuryDetails = async () => {
//     try {
//       const response = await axios.post(
//         "https://kcozmsalon.com/test/index.php/Kcozm_Api/get_by_id_home_luxury_detail",
//         {
//           id: id,
//         }
//       );

//       if (response.data.success === "1") {
//         setLuxury(response.data.data);
//       }
//     } catch (error) {
//       console.log("API Error :", error);
//     }
//   };

//   useEffect(() => {
//     getLuxuryDetails();
//   }, []);

//   return (
//     <main className="nxl-container">
//       <div className="nxl-content">

//         {/* Header */}
//         <div className="page-header">
//           <div className="page-header-left d-flex align-items-center">
//             <div className="page-header-title">
//               <h5 className="m-b-10">Home Luxury Detail</h5>
//             </div>

//             <ul className="breadcrumb">
//               <li className="breadcrumb-item">
//                 <a href="/">Home</a>
//               </li>
//               <li className="breadcrumb-item">View</li>
//             </ul>
//           </div>

//           <div className="page-header-right ms-auto">
//             <Link to="/kcozm-list" className="btn btn-light-brand">
//               Back To List
//             </Link>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="main-content">
//           <div className="card stretch stretch-full position-relative">
           
//             {/* Close Button */}
//             <Link
//               to="/kcozm-list"
//               className="position-absolute top-0 end-0 m-3"
//             >
//               <button className="btn-close"></button>
//             </Link>

//             <div className="card-body">

//               <h5 className="fw-bold mb-4">
//                 View Luxury Detail
//               </h5>

//               {/* Pre Heading */}
//               <div className="mb-3">
//                 <label className="form-label">
//                   Pre Heading
//                 </label>

//                 <p>{luxury.pre_heading}</p>
//               </div>

//               {/* Main Title */}
//               <div className="mb-3">
//                 <label className="form-label">
//                   Main Title
//                 </label>

//                 <p>{luxury.main_title}</p>
//               </div>

//               {/* Description */}
//               <div className="mb-3">
//                 <label className="form-label">
//                   Description
//                 </label>

//                 <p>{luxury.description}</p>
//               </div>

//               {/* Created At */}
//               <div className="mb-3">
//                 <label className="form-label">
//                   Created At
//                 </label>

//                 <p>{luxury.created_at}</p>
//               </div>

//             </div>
//           </div>
//         </div>

//       </div>
//     </main>
//   );
// }

// export default Kcozm_view;