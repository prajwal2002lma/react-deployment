import React, { useState } from "react";
import "./Sidebar2.css";
import {
  FiGrid,
  FiFileText,
  FiLayers,
  FiSend,
  FiDollarSign,
  FiUsers,
  FiAlertCircle,
  FiBriefcase,
  FiBox,
  FiSettings,
  FiLogIn,
  FiHelpCircle,
  FiChevronDown,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";

const Sidebar2 = () => {
  const [open, setOpen] = useState(null);

  const toggle = (menu) => {
    setOpen(open === menu ? null : menu);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>DURALUX</h2>
      </div>

      <div className="sidebar-menu">
        <p className="menu-title">NAVIGATION</p>

        <ul>

          {/* Dashboards */}
          <li onClick={() => toggle("dashboard")}>
            <FiGrid /> <span>Dashboards</span>
            <FiChevronDown className={open === "dashboard" ? "rotate" : ""} />
          </li>
          {open === "dashboard" && (
            <ul className="submenu">
              <li><NavLink to="/crm">CRM</NavLink></li>
              <li><NavLink to="/analytics">Analytics</NavLink></li>
            </ul>
          )}

          {/* Reports */}
          <li onClick={() => toggle("reports")}>
            <FiFileText /> <span>Reports</span>
            <FiChevronDown className={open === "reports" ? "rotate" : ""} />
          </li>
          {open === "reports" && (
            <ul className="submenu">
              <li><NavLink to="/sales-report">Sales Report</NavLink></li>
              <li><NavLink to="/reports/leads">Leads Report</NavLink></li>
              <li><NavLink to="/reports/project">Project Report</NavLink></li>
              <li><NavLink to="/reports/timesheets">Timesheets</NavLink></li>
            </ul>
          )}

          {/* Applications */}
          <li onClick={() => toggle("apps")}>
            <FiLayers /> <span>Applications</span>
            <FiChevronDown className={open === "apps" ? "rotate" : ""} />
          </li>
          {open === "apps" && (
            <ul className="submenu">
              <li><NavLink to="/apps/chat">Chat</NavLink></li>
              <li><NavLink to="/apps/email">Email</NavLink></li>
              <li><NavLink to="/apps/tasks">Tasks</NavLink></li>
              <li><NavLink to="/apps/notes">Notes</NavLink></li>
              <li><NavLink to="/apps/storage">Storage</NavLink></li>
              <li><NavLink to="/apps/calendar">Calendar</NavLink></li>
            </ul>
          )}

          {/* Proposal */}
          <li onClick={() => toggle("proposal")}>
            <FiSend /> <span>Proposal</span>
            <FiChevronDown className={open === "proposal" ? "rotate" : ""} />
          </li>
          {open === "proposal" && (
            <ul className="submenu">
              <li><NavLink to="/proposal">Proposal</NavLink></li>
              <li><NavLink to="/proposal/view">View</NavLink></li>
              <li><NavLink to="/proposal/edit">Edit</NavLink></li>
              <li><NavLink to="/proposal/create">Create</NavLink></li>
            </ul>
          )}

          {/* Payment */}
          <li onClick={() => toggle("payment")}>
            <FiDollarSign /> <span>Payment</span>
            <FiChevronDown className={open === "payment" ? "rotate" : ""} />
          </li>
          {open === "payment" && (
            <ul className="submenu">
              <li><NavLink to="/payment">Payment</NavLink></li>
              <li><NavLink to="/payment/invoice-view">Invoice View</NavLink></li>
              <li><NavLink to="/payment/invoice-create">Invoice Create</NavLink></li>
            </ul>
          )}

          {/* Customers */}
          <li onClick={() => toggle("customers")}>
            <FiUsers /> <span>Customers</span>
            <FiChevronDown className={open === "customers" ? "rotate" : ""} />
          </li>
          {open === "customers" && (
            <ul className="submenu">
              <li><NavLink to="/customers">Customers</NavLink></li>
              <li><NavLink to="/customers/view">View</NavLink></li>
              <li><NavLink to="/customers/create">Create</NavLink></li>
            </ul>
          )}

          {/* Leads */}
          <li onClick={() => toggle("leads")}>
            <FiAlertCircle /> <span>Leads</span>
            <FiChevronDown className={open === "leads" ? "rotate" : ""} />
          </li>
          {open === "leads" && (
            <ul className="submenu">
              <li><NavLink to="/leads">Leads</NavLink></li>
              <li><NavLink to="/leads/view">View</NavLink></li>
              <li><NavLink to="/leads/create">Create</NavLink></li>
            </ul>
          )}

          {/* Projects */}
          <li onClick={() => toggle("projects")}>
            <FiBriefcase /> <span>Projects</span>
            <FiChevronDown className={open === "projects" ? "rotate" : ""} />
          </li>
          {open === "projects" && (
            <ul className="submenu">
              <li><NavLink to="/projects">Projects</NavLink></li>
              <li><NavLink to="/projects/view">View</NavLink></li>
              <li><NavLink to="/projects/create">Create</NavLink></li>
            </ul>
          )}

          {/* Widgets */}
          <li onClick={() => toggle("widgets")}>
            <FiBox /> <span>Widgets</span>
            <FiChevronDown className={open === "widgets" ? "rotate" : ""} />
          </li>
          {open === "widgets" && (
            <ul className="submenu">
              <li><NavLink to="/widgets/lists">Lists</NavLink></li>
              <li><NavLink to="/widgets/tables">Tables</NavLink></li>
              <li><NavLink to="/widgets/charts">Charts</NavLink></li>
              <li><NavLink to="/widgets/statistics">Statistics</NavLink></li>
              <li><NavLink to="/widgets/miscellaneous">Misc</NavLink></li>
            </ul>
          )}

          {/* Settings */}
          <li onClick={() => toggle("settings")}>
            <FiSettings /> <span>Settings</span>
            <FiChevronDown className={open === "settings" ? "rotate" : ""} />
          </li>
          {open === "settings" && (
            <ul className="submenu">
              <li><NavLink to="/settings/general">General</NavLink></li>
              <li><NavLink to="/settings/seo">SEO</NavLink></li>
              <li><NavLink to="/settings/email">Email</NavLink></li>
              <li><NavLink to="/settings/support">Support</NavLink></li>
            </ul>
          )}

          {/* Authentication */}
          <li onClick={() => toggle("auth")}>
            <FiLogIn /> <span>Authentication</span>
            <FiChevronDown className={open === "auth" ? "rotate" : ""} />
          </li>
          {open === "auth" && (
            <ul className="submenu">
              <li><NavLink to="/auth/login/cover">Login</NavLink></li>
              <li><NavLink to="/auth/register/cover">Register</NavLink></li>
              <li><NavLink to="/auth/error/cover">Error</NavLink></li>
            </ul>
          )}

          {/* Help */}
          <li onClick={() => toggle("help")}>
            <FiHelpCircle /> <span>Help Center</span>
            <FiChevronDown className={open === "help" ? "rotate" : ""} />
          </li>
          {open === "help" && (
            <ul className="submenu">
              <li><NavLink to="/help/support">Support</NavLink></li>
              <li><NavLink to="/help/knowledgebase">Knowledgebase</NavLink></li>
              <li><NavLink to="/help/documentations">Docs</NavLink></li>
            </ul>
          )}

        </ul>
      </div>
    </aside>
  );
};

export default Sidebar2;
