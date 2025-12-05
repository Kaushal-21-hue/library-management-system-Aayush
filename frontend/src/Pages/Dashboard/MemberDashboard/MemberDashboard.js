import React, { useContext, useEffect, useState, useCallback } from "react";
import "../AdminDashboard/AdminDashboard.css";
import "./MemberDashboard.css";

import LibraryBooksIcon from "@material-ui/icons/LibraryBooks";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import BookIcon from "@material-ui/icons/Book";
import HistoryIcon from "@material-ui/icons/History";
import LocalLibraryIcon from "@material-ui/icons/LocalLibrary";
import PowerSettingsNewIcon from "@material-ui/icons/PowerSettingsNew";
import CloseIcon from "@material-ui/icons/Close";
import DoubleArrowIcon from "@material-ui/icons/DoubleArrow";
import { IconButton } from "@material-ui/core";
import { AuthContext } from "../../../Context/AuthContext";
import axios from "axios";
import moment from "moment";
import { useHistory } from "react-router-dom";

function MemberDashboard() {
  const [active, setActive] = useState("profile");
  const [sidebar, setSidebar] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL;
  const { user } = useContext(AuthContext);
  const [memberDetails, setMemberDetails] = useState(null);
  const history = useHistory();

  // Fetch member details
  const getMemberDetails = useCallback(async () => {
    if (user && user._id) {
      try {
        const response = await axios.get(API_URL + "api/users/getuser/" + user._id);
        setMemberDetails(response.data);
      } catch (err) {
        console.log("Error fetching member details", err);
      }
    }
  }, [API_URL, user]);

  useEffect(() => {
    if (!user) {
      history.push("/signin");
      return;
    }
    getMemberDetails();
  }, [getMemberDetails, user, history]);

  useEffect(() => {
    const handleFocus = () => getMemberDetails();
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [getMemberDetails]);

  const activeCount = memberDetails?.activeTransactions?.filter(
    (t) => t.transactionType === "Issued"
  ).length || 0;

  const reservedCount = memberDetails?.activeTransactions?.filter(
    (t) => t.transactionType === "Reserved"
  ).length || 0;

  // Logout
  const logout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  // Update profile
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`${API_URL}api/users/update/${user._id}`, {
        age: memberDetails.age,
        gender: memberDetails.gender,
        dob: memberDetails.dob,
        address: memberDetails.address,
      });
      alert("Profile updated successfully!");
      setMemberDetails(res.data);
    } catch (err) {
      alert("Failed to update profile");
      console.error(err);
    }
  };

  if (!user) return null;

  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <div className="sidebar-toggler" onClick={() => setSidebar(!sidebar)}>
          <IconButton>
            {sidebar ? (
              <CloseIcon style={{ fontSize: 25, color: "rgb(234, 68, 74)" }} />
            ) : (
              <DoubleArrowIcon style={{ fontSize: 25, color: "rgb(234, 68, 74)" }} />
            )}
          </IconButton>
        </div>

        <div className={sidebar ? "dashboard-options active" : "dashboard-options"}>
          <div className="dashboard-logo">
            <LibraryBooksIcon style={{ fontSize: 50 }} />
            <p className="logo-name">LCMS</p>
          </div>

          <a
            href="#profile@member"
            className={`dashboard-option ${active === "profile" ? "clicked" : ""}`}
            onClick={() => { setActive("profile"); setSidebar(false); }}
          >
            <AccountCircleIcon className="dashboard-option-icon" /> Profile
          </a>

          <a
            href="#profile@member"
            className={`dashboard-option ${active === "logout" ? "clicked" : ""}`}
            onClick={() => { logout(); setSidebar(false); }}
          >
            <PowerSettingsNewIcon className="dashboard-option-icon" /> Log out
          </a>
        </div>

        <div className="dashboard-option-content">

          {/* PROFILE SECTION */}
          <div className="member-profile-content" id="profile@member">
            <div className="user-details-topbar">
              <img className="user-profileimage" src="/assets/images/Profile.png" alt="" />
              <div className="user-info">
                <p className="user-name">{memberDetails?.userFullName}</p>
                <p className="user-id">
                  {memberDetails?.userType === "Student"
                    ? memberDetails?.admissionId
                    : memberDetails?.employeeId}
                </p>
                <p className="user-email">{memberDetails?.email}</p>
                <p className="user-phone">{memberDetails?.mobileNumber}</p>
              </div>
            </div>

            <div className="user-details-specific">
              <div className="specific-left">
                <form onSubmit={handleProfileUpdate}>
                  <div className="specific-left-top">
                    <label>
                      <b>Age:</b>
                      <input
                        type="number"
                        value={memberDetails?.age || ""}
                        onChange={(e) =>
                          setMemberDetails({ ...memberDetails, age: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      <b>Gender:</b>
                      <select
                        value={memberDetails?.gender || ""}
                        onChange={(e) =>
                          setMemberDetails({ ...memberDetails, gender: e.target.value })
                        }
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </label>
                  </div>
                  <div className="specific-left-bottom">
                    <label>
                      <b>DOB:</b>
                      <input
                        type="date"
                        value={memberDetails?.dob || ""}
                        onChange={(e) =>
                          setMemberDetails({ ...memberDetails, dob: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      <b>Address:</b>
                      <input
                        type="text"
                        value={memberDetails?.address || ""}
                        onChange={(e) =>
                          setMemberDetails({ ...memberDetails, address: e.target.value })
                        }
                      />
                    </label>
                  </div>
                  <button type="submit" className="update-profile-btn">
                    Update Profile
                  </button>
                </form>
              </div>

              <div className="specific-right">
                <div className="specific-right-top">
                  <p className="specific-right-topic"><b>Active Books</b></p>
                  <p style={{
                    fontSize: "25px",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "15px"
                  }}>{activeCount}</p>
                </div>
                <div className="dashboard-title-line"></div>
                <div className="specific-right-bottom">
                  <p className="specific-right-topic"><b>Reserved Books</b></p>
                  <p style={{
                    fontSize: "25px",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "15px"
                  }}>{reservedCount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberDashboard;
