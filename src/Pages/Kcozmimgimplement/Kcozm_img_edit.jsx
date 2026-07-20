
// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";

// function Kcozm_img_edit() {
//   const {id} = useParams();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     id:"",
//     sub_heading:"",
//     heading: "",
//     description: "",
//     button_label:"",
//   });

//   const [image, setImage] = useState(null);
//   // sirf NAYI selected file yaha aayegi

//    const[preview,setPreview] = useState(null); 
//    // dikhane ke liye (purani ya nayi)

//    // Get By ID API
//    const getBannerDetails = async () => {
//     try{
//       const response = await axios.post(

//       "https://kcozmsalon.com/test/index.php/Kcozm_Api/get_by_id_home_banner",
//        {
//         id: id,
//        }
//       );
//       if (response.data.success === "1") {
//         setFormData(response.data.data);
//         setPreview(response.data.data.image);
//          // purani image preview me dikhao
//       }
//     } catch (error) {
//       console.log(error);
//     }
//    };

//    useEffect(() => {
//     getBannerDetails();
//    }, []);

//    // Text Input Change
//    const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//    };

//     // Naya Image Select Hone Par
//     const handleImageChange = (e) => {
//       const file = e.target.files[0];
//       if (file) {
//         setImage(file);
//         // nayi file store 
//         setPreview(URL.createObjectURL(file));
//         // nayi preview dikhao
//       }
//     };

//     // Update API
//     const handleSubmit = async (e) => {
//       e.preventDefault();

//       const data = new FormData()
//       data.append("id", formData.id);
//       data.append("sub_heading",formData.sub_heading);
//       data.append("headind",formData.heading);
//       data.append("description",formData.description);
//       data.append("button_label",formData.button_label);

//     //image sirf tab append karo jab user ne New file choose ki ho
//     // Agar nayi file select nahi ki to image field hi mat bhejo,
//     // server apni taraf se purani image as it is rakh lega
//     if (image) {
//       data.append("image", image);
//     }

//     try{
//       const response = await axios.post(
//       "https://kcozmsalon.com/test/index.php/Kcozm_Api/update_home_banner",
//       data,
//       {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       }
//       );

//       if(response.data.success === "1") {
//         alert(response.data.message);
//         navigate("/tet")
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };


//   return (
//     <main className="nxl-container">
//       <div className="nxl-content">

//         {/* PAGE HEADER */}
//         <div className="page-header">
//           <div className="page-header-left d-flex align-items-center">
//             <div className="page-header-title">
//               <h5 className="m-b-10">Home Banner</h5>
//             </div>

//             <ul className="breadcrumb">
//               <li className="breadcrumb-item">
//                 <a href="/">Home</a>
//               </li>
//               <li className="breadcrumb-item">Edit</li>
//             </ul>
//           </div>

//           <div className="page-header-right ms-auto">
//             <Link to="/kcozm-img" className="btn btn-light-brand">
//               Back to List
//             </Link>
//           </div>
//         </div>

//         {/* MAIN CONTENT */}
//         <div className="main-content">
//           <div className="row">
//             <div className="col-12">
//               <div className="card stretch stretch-full">
//                 <div className="card-body">

//                   <div className="row">
//                     <div className="col-lg-8">

//                       <div className="mb-4">
//                         <h5 className="fw-bold">
//                            Edit Home Banner
//                         </h5>
//                       </div>

//                         <form onSubmit={handleSubmit}>

//                       {/* Row 1 */}
//                       <div className="row mb-3">
//                         <div className="col-md-6">
//                           <label className="form-label">
//                               Sub Heading
//                           </label>
//                           <input
//                             type="text"
//                              name="sub_heading"
//                               className="form-control"
//                               placeholder="Enter Sub Heading"
//                               value={formData.sub_heading}
//                               onChange={handleChange}
//                           />
//                         </div>

//                         <div className="col-md-6">
//                           <label className="form-label">
//                             Heading
//                           </label>
//                           <input
//                             type="text"
//                             name="heading"
//                             className="form-control"
//                             placeholder="Enter Heading"
//                             value={formData.heading}
//                             onChange={handleChange}
//                           />
//                         </div>
//                       </div>

//                       {/* Row 2 */}
//                       <div className="row mb-3">
//                         <div className="col-md-6">
//                           <label className="form-label">
//                             Button Label
//                           </label>

//                           <input
//                             type="text"
//                             name="button_label"
//                             className="form-control"
//                             placeholder="Enter Button Label"
//                             value={formData.button_label}
//                             onChange={handleChange}
//                           />
//                         </div>

//                         <div className="col-md-6">
//                           <label className="form-label">
//                              Image
//                           </label>
//                           <input
//                             type="text"
//                             name="image"
//                             accept="image/*"
//                             className="form-control"
//                             onChange={handleImageChange}
//                           />
//                         </div>
//                       </div>

//                       {/* Row 3 */}
//                       <div className="row mb-3">
//                         <div className="col-md-12">
//                           <label className="form-label">
//                              Description
//                           </label>
//                            <textarea
//                               name="description"
//                               className="form-control"
//                               rows="4"
//                               placeholder="Enter Description"
//                               value={formData.description}
//                               onChange={handleChange}
//                             ></textarea>
//                         </div>
//                       </div>

//                        {/* Image Preview - purani ya nayi dono yaha dikhegi */}
//                         {preview && (
//                           <div className="row mb-3">
//                             <div className="col-md-3">
//                               <label className="form-label">
//                                 Current Image
//                               </label>
//                               <img
//                                 src={preview}
//                                 alt="preview"
//                                 className="img-fluid rounded border"
//                               />
//                             </div>
//                           </div>
//                         )}

//                       {/* Buttons */}
//                       <div className="d-flex justify-content-end gap-2 mt-4">
//                         <button
//                         type="button"
//                         className="btn btn-danger"
//                          onClick={() => navigate("/kcozm-img")}
//                           >
//                           Cancel
//                         </button>

//                         <button  type="submit" className="btn btn-primary">
//                          Update Banner
//                         </button>
//                       </div>
//                       </form>

//                     </div>
//                   </div>

//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//       </div>
//     </main>
//   );
// }

// export default Kcozm_img_edit;



import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Kcozm_img_edit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: "",
    sub_heading: "",
    heading: "",
    description: "",
    button_label: "",
  });

  const [errors, setErrors] = useState({}); //for Validation

  const [image, setImage] = useState(null); // sirf NAYI selected file yaha aayegi
  const [preview, setPreview] = useState(null); // dikhane ke liye (purani ya nayi)

  // Get By ID API
  const getBannerDetails = async () => {
    try {
      const response = await axios.post(
        "https://kcozmsalon.com/test/index.php/Kcozm_Api/get_by_id_home_banner",
        {
          id: id,
        }
      );

      if (response.data.success === "1") {
        setFormData(response.data.data);
        setPreview(response.data.data.image); // purani image preview me dikhao
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBannerDetails();
  }, []);

  // Text Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Naya Image Select Hone Par
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file); // nayi file store
      setPreview(URL.createObjectURL(file)); // nayi preview dikhao
    }
  };


  // For Validation
  const validateForm = () => {
   let newErrors = {};

    if (formData.heading.trim() === "") {
      newErrors.heading = "Heading is required";
    }
    if (formData.sub_heading.trim() === "") {
      newErrors.sub_heading = "Sub Heading is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Update API
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // API Call
  

  const data = new FormData();
  data.append("id", formData.id);
  data.append("sub_heading", formData.sub_heading);
  data.append("heading", formData.heading);
  data.append("description", formData.description);
  data.append("button_label", formData.button_label);

  //image sirf tab append karo jab user ne New file choose ki ho
  // Agar nayi file select nahi ki to image field hi mat bhejo,
  // server apni taraf se purani image as it is rakh lega
  if (image) {
    data.append("image", image);
  }

  try {
    const response = await axios.post(
      "https://kcozmsalon.com/test/index.php/Kcozm_Api/update_home_banner",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (response.data.success === "1") {
      alert(response.data.message);
      navigate("/kcozm-img");
    }
  } catch (error) {
    console.log(error);
  }
};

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
            <li className="breadcrumb-item">Edit</li>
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
        <div className="row">
          <div className="col-12">
            <div className="card stretch stretch-full">
              <div className="card-body">

                <div className="row">
                  <div className="col-lg-8">

                    <div className="mb-4">
                      <h5 className="fw-bold">
                        Edit Home Banner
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
                           {errors.sub_heading && (
                            <small className="text-danger">
                              {errors.sub_heading}
                            </small>
                           )}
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
                          
                           {errors.heading && (
                            <small className="text-danger">
                              {errors.heading}
                            </small>
                          )}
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

                            placeholder="Enter Description"
                            value={formData.description}
                            onChange={handleChange}
                          ></textarea>
                        </div>

                      </div>

                      {/* Image Preview - purani ya nayi dono yaha dikhegi */}
                      {preview && (
                        <div className="row mb-3">
                          <div className="col-md-3">
                            <label className="form-label">
                              Current Image
                            </label>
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
                          Update Banner
                        </button>

                      </div>

                    </form>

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

export default Kcozm_img_edit;
