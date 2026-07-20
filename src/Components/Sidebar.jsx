import { Link, NavLink } from 'react-router-dom'
import React, { useState } from 'react'

function Sidebar({ isSidebarOpen, toggleSidebar }) {
  const [openMenu, setOpenMenu] = useState(null)

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu)
  }

  // Helper function for mobile close
  const handleMobileClose = () => {
    if (window.innerWidth < 1024) {
      toggleSidebar()
    }
  }

  const MenuItem = ({ id, icon, title, children }) => (
    <li className={`nxl-item nxl-hasmenu ${openMenu === id ? 'open' : ''}`}>
      <a
        href="#"
        className="nxl-link"
        onClick={(e) => {
          e.preventDefault()
          toggleMenu(id)
        }}
      >
        <span className="nxl-micon">
          <i className={icon}></i>
        </span>
        <span className="nxl-mtext">{title}</span>
        <span className="nxl-arrow">
          <i className="feather-chevron-right"></i>
        </span>
      </a>
      <ul className="nxl-submenu" style={{ display: openMenu === id ? 'block' : 'none' }}>
        {children}
      </ul>
    </li>
  )

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && <div className="nxl-menu-overlay" onClick={toggleSidebar}></div>}
      
      <nav className={`nxl-navigation ${isSidebarOpen ? 'mob-navigation-active' : ''}`}>
        <div className="navbar-wrapper">
          
          {/* LOGO */}
          <div className="m-header">
            <Link to="/" className="b-brand" onClick={handleMobileClose}>
              <img src="/images/main-logo.png" className="logo logo-lg" />
              <img src="/images/logo-abbr.png" className="logo logo-sm" />
            </Link>
          </div>

          <div className="navbar-content">
            <ul className="nxl-navbar">

              {/* <li className="nxl-item nxl-caption">
                <label>Navigation</label>
              </li> */}

              {/* DASHBOARD */}
              {/* <MenuItem id="dashboard" icon="feather-airplay" title="Dashboards">
                <li className="nxl-item"><NavLink to="/crm" className="nxl-link" onClick={handleMobileClose}>CRM</NavLink></li>
                <li className="nxl-item"><NavLink to="/analytics" className="nxl-link" onClick={handleMobileClose}>Analytics</NavLink></li>
              </MenuItem> */}

             

              

              {/* Reality*/}
              <MenuItem id="team" icon="feather-zap" title="Reality Check">
                <li className="nxl-item"><NavLink to="/team" className="nxl-link" onClick={handleMobileClose}>Reality Check</NavLink></li>
                {/* <li className="nxl-item"><NavLink to="/team-view-all" className="nxl-link" onClick={handleMobileClose}>Reality View</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/team-edit/:id" className="nxl-link" onClick={handleMobileClose}>Reality Edit</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/team-create" className="nxl-link" onClick={handleMobileClose}>Reality Create</NavLink></li> */}
              </MenuItem>

            
            
             {/* demo */}
              <MenuItem id="demo" icon="feather-user" title="Demo">
                <li className="nxl-item"><NavLink to="/demo" className="nxl-link" onClick={handleMobileClose}>Demo</NavLink></li>
                {/* <li className="nxl-item"><NavLink to="/count-view-all" className="nxl-link" onClick={handleMobileClose}>About View</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-edit/:id" className="nxl-link" onClick={handleMobileClose}>About Edit</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-create" className="nxl-link" onClick={handleMobileClose}>About Create</NavLink></li> */}
              </MenuItem>

              
             {/* Kcozm_List_Edit_View_JSON_Data */}
              <MenuItem id="kcozm-list" icon="feather-user" title="Kcozm-List">
                <li className="nxl-item"><NavLink to="/kcozm-list" className="nxl-link" onClick={handleMobileClose}>Kcozm-List</NavLink></li>
                {/* <li className="nxl-item"><NavLink to="/count-view-all" className="nxl-link" onClick={handleMobileClose}>About View</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-edit/:id" className="nxl-link" onClick={handleMobileClose}>About Edit</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-create" className="nxl-link" onClick={handleMobileClose}>About Create</NavLink></li> */}
              </MenuItem>


             {/* Test_Add_JSON */}
              <MenuItem id="kcozm-list" icon="feather-user" title="Kcozm-Add">
                <li className="nxl-item"><NavLink to="/kcozm-list" className="nxl-link" onClick={handleMobileClose}>Kcozm-Add</NavLink></li>
                {/* <li className="nxl-item"><NavLink to="/count-view-all" className="nxl-link" onClick={handleMobileClose}>About View</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-edit/:id" className="nxl-link" onClick={handleMobileClose}>About Edit</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-create" className="nxl-link" onClick={handleMobileClose}>About Create</NavLink></li> */}
              </MenuItem>

              {/* Kcozm_IMG_JSON_Data*/}
               <MenuItem id="kcozm-img" icon="feather-user" title="Kcozm-Img">
                <li className="nxl-item"><NavLink to="/kcozm-img" className="nxl-link" onClick={handleMobileClose}>Kcozm-Img</NavLink></li>
                {/* <li className="nxl-item"><NavLink to="/count-view-all" className="nxl-link" onClick={handleMobileClose}>About View</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-edit/:id" className="nxl-link" onClick={handleMobileClose}>About Edit</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-create" className="nxl-link" onClick={handleMobileClose}>About Create</NavLink></li> */}
              </MenuItem>

              {/* Contact_JSON*/}
               <MenuItem id="contact-list" icon="feather-user" title="Contact Form">
                <li className="nxl-item"><NavLink to="/contact-list" className="nxl-link" onClick={handleMobileClose}>Contact-List</NavLink></li>
                {/* <li className="nxl-item"><NavLink to="/count-view-all" className="nxl-link" onClick={handleMobileClose}>About View</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-edit/:id" className="nxl-link" onClick={handleMobileClose}>About Edit</NavLink></li> */}
                {/* <li className="nxl-item"><NavLink to="/count-create" className="nxl-link" onClick={handleMobileClose}>About Create</NavLink></li> */}
              </MenuItem>
             



         

            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Sidebar