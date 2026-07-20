
import React, { useState } from 'react';

function Header({ toggleSidebar, isSidebarOpen, onLogout }) {
  const handleVoidClick = (e) => {
    e.preventDefault();
  };

  return (
    <header className="nxl-header">
      <div className="header-wrapper">
        
        {/* ✅ HEADER LEFT - Toggle + Search */}
        <div className="header-left d-flex align-items-center gap-4">

          {/* Mobile hamburger */}
          <button
            type="button"
            className="nxl-head-mobile-toggler"
            onClick={toggleSidebar}
          >
            <div className={`hamburger hamburger--arrowturn ${isSidebarOpen ? 'is-active' : ''}`}>
              <div className="hamburger-box">
                <div className="hamburger-inner" />
              </div>
            </div>
          </button>

          {/* Desktop toggle */}
          <div className="nxl-navigation-toggle">
            <button onClick={toggleSidebar} className="icon-btn"
             style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '12px',
                borderRadius: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <i className={isSidebarOpen ? "feather-arrow-right" : "feather-align-left"}/>
            </button>
          </div>

          {/* Search */}
          <div className="dropdown nxl-h-item nxl-header-search">
            <a href="#!" className="nxl-head-link me-0" data-bs-toggle="dropdown" data-bs-auto-close="outside">
              <i className="feather-search"></i>
            </a>
            <div className="dropdown-menu dropdown-menu-end nxl-h-dropdown nxl-search-dropdown">
              <div className="input-group search-form">
                <span className="input-group-text"><i className="feather-search fs-6 text-muted"></i></span>
                <input type="text" className="form-control search-input-field" placeholder="Search...." />
                <span className="input-group-text"><button type="button" className="btn-close"></button></span>
              </div>
            </div>
          </div>

        </div>

        {/* ✅✅✅ HEADER RIGHT - Notification + Profile ✅✅✅ */}
        <div className="header-right d-flex align-items-center ms-auto">

          {/* Theme Toggler - mobile par hide */}
          <div className="nxl-h-item dark-light-theme d-none d-sm-flex">
            <a href="#!" className="nxl-head-link me-0 dark-button"><i className="feather-moon"></i></a>
            <a href="#!" className="nxl-head-link me-0 light-button" style={{ display: 'none' }}><i className="feather-sun"></i></a>
          </div>

          {/* Full Screen - mobile par hide */}
          <div className="nxl-h-item d-none d-sm-flex">
            <div className="full-screen-switcher">
              <a href="#!" className="nxl-head-link me-0">
                <i className="feather-maximize maximize"></i>
                <i className="feather-minimize minimize"></i>
              </a>
            </div>
          </div>

          {/* ✅ NOTIFICATION - Mobile par dikhega */}
          <div className="dropdown nxl-h-item">
            <a className="nxl-head-link me-3" data-bs-toggle="dropdown" href="#!" role="button" data-bs-auto-close="outside">
              <i className="feather-bell"></i>
              <span className="badge bg-danger nxl-h-badge">3</span>
            </a>
            <div className="dropdown-menu dropdown-menu-end nxl-h-dropdown nxl-notifications-menu">
              <div className="d-flex justify-content-between align-items-center notifications-head">
                <h6 className="fw-bold text-dark mb-0">Notifications</h6>
                <a href="#!" className="fs-11 text-success text-end ms-auto">
                  <i className="feather-check"></i>
                  <span>Mark as Read</span>
                </a>
              </div>
              <div className="notifications-item d-flex align-items-center p-3">
                <img src="assets/images/avatar/2.png" alt="" className="rounded me-3 border" style={{ width: '35px' }} />
                <div className="notifications-desc">
                  <a href="#!" className="font-body text-truncate-2-line">
                    <span className="fw-semibold text-dark">Malanie Hanvey</span> We should talk about that at lunch!
                  </a>
                  <div className="notifications-date text-muted">2 minutes ago</div>
                </div>
              </div>
            </div>
          </div>

          {/* ✅ USER PROFILE - Mobile par dikhega */}
          <div className="dropdown nxl-h-item">
            <a href="#!" data-bs-toggle="dropdown" role="button" data-bs-auto-close="outside">
              <img src="/images/1.png" alt="user-image" className="img-fluid user-avtar me-0" />
            </a>
            <div className="dropdown-menu dropdown-menu-end nxl-h-dropdown nxl-user-dropdown">
              <div className="dropdown-header">
                <div className="d-flex align-items-center">
                  <img src="/images/1.png" alt="user-image" className="img-fluid user-avtar" />
                  <div>
                    <h6 className="text-dark mb-0">Alexandra Della <span className="badge bg-soft-success text-success ms-1">PRO</span></h6>
                    <span className="fs-12 fw-medium text-muted">alex@example.com</span>
                  </div>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <a href="#!" className="dropdown-item"><i className="feather-user"></i><span>Profile Details</span></a>
              <a href="#!" className="dropdown-item"><i className="feather-settings"></i><span>Account Settings</span></a>
              <div className="dropdown-divider"></div>
              {/* ✅ YAHAN CHANGE KIYA THA — YE LINE */}
              <a href="#!" className="dropdown-item" onClick={(e) => { e.preventDefault(); onLogout() }}><i className="feather-log-out"></i><span>Logout</span></a>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
}

export default Header;