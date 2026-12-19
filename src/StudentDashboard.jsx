import React, { useState, useEffect } from "react";
import "./StudentDashboard.css";
function StudentDashboard({ student, token, onLogout }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("upcoming");

  const [registrations, setRegistrations] = useState([]);
  const [loadingRegistrations, setLoadingRegistrations] = useState(true);
  const [registrationHistory, setRegistrationHistory] = useState([]);

  // Registration Form
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [registrationEvent, setRegistrationEvent] = useState(null);
  const [contactNumber, setContactNumber] = useState("");
  const [activeSection, setActiveSection] = useState("overview");
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  // Fetch notifications from backend
useEffect(() => {
  const fetchNotifications = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/notifications",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch notifications");
      }

      const data = await response.json();
      setNotifications(data);
    } catch (error) {
      console.error("Notification Error:", error);
    }
  };

  if (token) {
    fetchNotifications();
  }
}, [token]);
const unreadCount = notifications.filter(
  (notification) => !notification.isRead
).length;

const handleNotificationClick = () => {
  setShowNotifications(!showNotifications);
};

const markAllAsRead = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/notifications/mark-all-read",
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!response.ok) {
      throw new Error("Failed to mark notifications as read");
    }

    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) => ({
        ...notification,
        isRead: true
      }))
    );

  } catch (error) {
    console.error("Mark Read Error:", error);
  }
};
  // Filter Events
  const filteredEvents = events
    .filter((event) => {
      const matchesSearch = event.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        event.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === "upcoming") {
        return new Date(a.date) - new Date(b.date);
      } else {
        return new Date(b.date) - new Date(a.date);
      }
    });

  // Fetch Events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/events"
        );

        const data = await response.json();

        if (response.ok) {
          setEvents(data);
        }
      } catch (error) {
        console.log("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Fetch My Registrations and History
  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/events/my-registrations",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (response.ok) {
          setRegistrations(data);
        }

        const historyResponse = await fetch(
          "http://localhost:5000/api/events/registration-history",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const historyData = await historyResponse.json();

        if (historyResponse.ok) {
          setRegistrationHistory(historyData);
        }
      } catch (error) {
        console.log("Error fetching registrations:", error);
      } finally {
        setLoadingRegistrations(false);
      }
    };

    fetchRegistrations();
  }, [token]);

  // Register for an Event
  const handleRegister = async (eventId) => {
    if (!contactNumber.trim()) {
      alert("Please enter your contact number.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/events/${eventId}/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            contactNumber: contactNumber.trim()
          })
        }
      );

      const data = await response.json();

      alert(data.message);

      if (response.ok) {
        // Refresh Events and Seat Availability
        const eventsResponse = await fetch(
          "http://localhost:5000/api/events"
        );

        const eventsData = await eventsResponse.json();

        if (eventsResponse.ok) {
          setEvents(eventsData);

          const updatedSelectedEvent = eventsData.find(
            (event) => event._id === eventId
          );

          if (updatedSelectedEvent) {
            setSelectedEvent(updatedSelectedEvent);
          }
        }

        // Refresh My Registrations
        const registrationResponse = await fetch(
          "http://localhost:5000/api/events/my-registrations",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const registrationData = await registrationResponse.json();

        if (registrationResponse.ok) {
          setRegistrations(registrationData);
        }

        // Refresh Registration History
        const historyResponse = await fetch(
          "http://localhost:5000/api/events/registration-history",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const historyData = await historyResponse.json();

        if (historyResponse.ok) {
          setRegistrationHistory(historyData);
        }

        // Close Registration Form
        setShowRegistrationForm(false);
        setRegistrationEvent(null);
        setContactNumber("");
      }
    } catch (error) {
      console.log("Registration error:", error);
      alert("Unable to register. Please try again.");
    }
  };

  // Cancel Event Registration
  const handleCancel = async (eventId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/events/${eventId}/cancel`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      alert(data.message);

      if (response.ok) {
        // Refresh Events and Seat Availability
        const eventsResponse = await fetch(
          "http://localhost:5000/api/events"
        );

        const eventsData = await eventsResponse.json();

        if (eventsResponse.ok) {
          setEvents(eventsData);

          if (selectedEvent) {
            const updatedEvent = eventsData.find(
              (event) => event._id === selectedEvent._id
            );

            setSelectedEvent(updatedEvent || null);
          }
        }

        // Refresh My Registrations
        const registrationResponse = await fetch(
          "http://localhost:5000/api/events/my-registrations",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const registrationData = await registrationResponse.json();

        if (registrationResponse.ok) {
          setRegistrations(registrationData);
        }

        // Refresh Registration History
        const historyResponse = await fetch(
          "http://localhost:5000/api/events/registration-history",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const historyData = await historyResponse.json();

        if (historyResponse.ok) {
          setRegistrationHistory(historyData);
        }
      }
    } catch (error) {
      console.log("Cancellation error:", error);
      alert("Unable to cancel registration. Please try again.");
    }
  };
return (
    <div className="student-dashboard">

      {/* LEFT SIDEBAR */}
      <aside className="student-sidebar">

        <div className="student-brand">
          <div className="student-brand-icon">C</div>
          <div>
            <h2>CampusConnect</h2>
            <span>STUDENT PORTAL</span>
          </div>
        </div>

        <p className="student-menu-label">MAIN MENU</p>

        <nav className="student-sidebar-nav">

  <a
    href="#overview"
    className={`sidebar-link ${activeSection === "overview" ? "active" : ""}`}
    onClick={() => setActiveSection("overview")}
  >
    <span>⌂</span> Overview
  </a>

  <a
    href="#account"
    className={`sidebar-link ${activeSection === "account" ? "active" : ""}`}
    onClick={() => setActiveSection("account")}
  >
    <span>♙</span> My Profile
  </a>

  <a
    href="#upcoming-events"
    className={`sidebar-link ${activeSection === "upcoming-events" ? "active" : ""}`}
    onClick={() => setActiveSection("upcoming-events")}
  >
    <span>▦</span> Discover Events
  </a>

  <a
    href="#my-registrations"
    className={`sidebar-link ${activeSection === "my-registrations" ? "active" : ""}`}
    onClick={() => setActiveSection("my-registrations")}
  >
    <span>▤</span> My Registrations
  </a>

  <a
    href="#registration-history"
    className={`sidebar-link ${activeSection === "registration-history" ? "active" : ""}`}
    onClick={() => setActiveSection("registration-history")}
  >
    <span>◷</span> Registration History
  </a>

</nav>

        <div className="student-sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-avatar">
              {student?.name?.charAt(0)?.toUpperCase() || "S"}
            </div>
            <div>
              <strong>{student?.name || "Student"}</strong>
              <span>Student Account</span>
            </div>
          </div>

          <button className="student-logout" onClick={onLogout}>
            ↪ &nbsp; Logout
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="student-main">

        {/* TOP HEADER */}
        <header className="student-topbar">
  <div>
    <p className="student-topbar-label">COLLEGE EVENT PORTAL</p>
    <h1>Student Dashboard</h1>
  </div>

  <div className="student-header-actions">
    {/* Notification Bell */}
    <div className="notification-wrapper">
      <button
        className="notification-bell"
        onClick={handleNotificationClick}
        aria-label="Notifications"
      >
        🔔

        {unreadCount > 0 && (
          <span className="notification-count">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
    {/* Notification Dropdown */}
{showNotifications && (
  <div className="notification-dropdown">
    <div className="notification-dropdown-header">
      <h3>Notifications</h3>

      {unreadCount > 0 && (
        <button onClick={markAllAsRead}>
          Mark all as read
        </button>
      )}
    </div>

    {notifications.length === 0 ? (
      <p className="no-notifications">
        No notifications yet.
      </p>
    ) : (
      notifications.map((notification) => (
        <div
          className={`notification-item ${
            notification.isRead ? "read" : "unread"
          }`}
          key={notification._id}
        >
          <div className="notification-item-top">
            <strong>{notification.title}</strong>

            {!notification.isRead && (
              <span className="notification-dot"></span>
            )}
          </div>

          <p>{notification.message}</p>

          <small>
            {new Date(notification.createdAt).toLocaleString()}
          </small>
        </div>
      ))
    )}
  </div>
)}
</div>
    {/* Student Profile */}
    <div className="student-top-profile">
      <div className="top-profile-avatar">
        {student?.name?.charAt(0)?.toUpperCase() || "S"}
      </div>

      <div>
        <strong>{student?.name || "Student"}</strong>
        <span>Student</span>
      </div>
    </div>
  </div>
</header>
        {/* OVERVIEW */}
        <section id="overview" className="student-welcome">
          <div>
            <span className="welcome-label">WELCOME BACK</span>
            <h2>Hello, {student?.name || "Student"}!</h2>
            <p>
              Discover exciting college events, explore opportunities
              and stay connected with your campus.
            </p>
          </div>
          <div className="welcome-decoration">✦</div>
        </section>

        {/* STATISTICS */}
        <section className="student-statistics">

          <div className="student-stat-card">
            <span className="stat-icon">▦</span>
            <p>Available Events</p>
            <h2>{events.length}</h2>
          </div>

          <div className="student-stat-card">
            <span className="stat-icon">✓</span>
            <p>My Active Registrations</p>
            <h2>{registrations.length}</h2>
          </div>

          <div className="student-stat-card">
            <span className="stat-icon">◷</span>
            <p>Registration History</p>
            <h2>{registrationHistory.length}</h2>
          </div>

        </section>

        {/* MY PROFILE */}
        <section id="account" className="student-section">
          <div className="student-section-heading">
            <div>
              <span className="section-eyebrow">PERSONAL INFORMATION</span>
              <h2>My Profile</h2>
            </div>
          </div>

          <div className="student-profile-card">
            <div className="profile-large-avatar">
              {student?.name?.charAt(0)?.toUpperCase() || "S"}
            </div>

            <div className="profile-details">
              <div>
                <span>Full Name</span>
                <strong>{student?.name}</strong>
              </div>

              <div>
                <span>Email Address</span>
                <strong>{student?.email}</strong>
              </div>

              <div>
                <span>Roll Number</span>
                <strong>{student?.studentId}</strong>
              </div>
            </div>
          </div>
        </section>

        {/* UPCOMING EVENTS */}
        <section id="upcoming-events" className="student-section">

          <div className="student-section-heading">
            <div>
              <span className="section-eyebrow">EXPLORE YOUR CAMPUS</span>
              <h2>Discover Events</h2>
              <p>Find events and activities happening at your college.</p>
            </div>
          </div>

          <div className="student-event-filters">

            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="event-search"
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="event-category-filter"
            >
              <option value="All">All Categories</option>
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Sports">Sports</option>
              <option value="Workshop">Workshop</option>
              <option value="Other">Other</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="event-sort-filter"
            >
              <option value="upcoming">Upcoming First</option>
              <option value="latest">Latest First</option>
            </select>

          </div>

          {loading ? (
            <p className="student-empty-message">Loading events...</p>
          ) : events.length === 0 ? (
            <p className="student-empty-message">
              No events available at the moment.
            </p>
          ) : filteredEvents.length === 0 ? (
            <p className="student-empty-message">
              No matching events found.
            </p>
          ) : (

            <div className="event-container">

              {filteredEvents.map((event) => (

                <div className="event-card" key={event._id}>

                  {event.image ? (
                    <img
                      src={event.image}
                      alt={event.title}
                      className="event-image"
                    />
                  ) : (
                    <div className="event-image-placeholder">
                      CAMPUS EVENT
                    </div>
                  )}

                  <div className="event-card-content">

                    <span className="event-category-tag">
                      {event.category}
                    </span>

                    <h3>{event.title}</h3>

                    <p className="event-description">
                      {event.description}
                    </p>

                    <div className="event-information">
                      <p>◷ {new Date(event.date).toLocaleDateString()}</p>
                      <p>⌖ {event.venue}</p>
                      <p>◉ {event.time}</p>
                    </div>

                    <div className="event-seat-info">
                      <span>
                        Available Seats: {event.availableSeats ?? 0}
                      </span>
                      <span>
                        Registered: {event.totalRegistered ?? 0}
                      </span>
                    </div>

                    <div className="event-card-actions">

                      <button
                        className="view-event-btn"
                        onClick={() => setSelectedEvent(event)}
                      >
                        View Details
                      </button>

                      {registrations.some(
                        (registration) =>
                          registration.event?._id === event._id
                      ) ? (
                        <button className="already-registered-btn" disabled>
                          Already Registered
                        </button>
                      ) : (
                        <button
                          className="register-event-btn"
                          onClick={() => {
                            setRegistrationEvent(event);
                            setContactNumber("");
                            setShowRegistrationForm(true);
                          }}
                        >
                          Register
                        </button>
                      )}

                    </div>
                  </div>
                </div>

              ))}

            </div>
          )}

        </section>

        {/* REGISTRATION FORM */}
        {showRegistrationForm && registrationEvent && (
          <section className="registration-form-container">

            <h2>CampusConnect</h2>
            <h3>Student Event Registration Form</h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleRegister(registrationEvent._id);
              }}
            >

              <h4>Student Details</h4>

              <label>Name</label>
              <input type="text" value={student.name} readOnly />

              <label>Email Address</label>
              <input type="email" value={student.email} readOnly />

              <label>Roll No</label>
              <input type="text" value={student.studentId} readOnly />

              <label>Contact Number</label>
              <input
                type="tel"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="Enter your contact number"
                required
              />

              <h4>Event Details</h4>

              <label>Selected Event</label>
              <input type="text" value={registrationEvent.title} readOnly />

              <label>Event Date</label>
              <input
                type="text"
                value={new Date(registrationEvent.date).toLocaleDateString()}
                readOnly
              />

              <label>Registration Date & Time</label>
              <input type="text" value={new Date().toLocaleString()} readOnly />

              <button type="submit">Confirm Registration</button>

              <button
                type="button"
                onClick={() => {
                  setShowRegistrationForm(false);
                  setRegistrationEvent(null);
                  setContactNumber("");
                }}
              >
                Cancel
              </button>

            </form>
          </section>
        )}

        {/* EVENT DETAILS */}
        {selectedEvent && (
          <section className="event-details">

            <h2>Event Details</h2>

            {selectedEvent.image && (
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="event-image"
              />
            )}

            <h3>{selectedEvent.title}</h3>
            <p>{selectedEvent.description}</p>
            <p>Category: {selectedEvent.category}</p>
            <p>Date: {new Date(selectedEvent.date).toLocaleDateString()}</p>
            <p>Time: {selectedEvent.time}</p>
            <p>Venue: {selectedEvent.venue}</p>

            <p>
              Registration Deadline:{" "}
              {selectedEvent.registrationDeadline
                ? new Date(selectedEvent.registrationDeadline).toLocaleDateString()
                : "Not available"}
            </p>

            <p>Maximum Participants: {selectedEvent.maxParticipants}</p>
            <p>Registered Students: {selectedEvent.totalRegistered ?? 0}</p>
            <p>Available Seats: {selectedEvent.availableSeats ?? 0}</p>

            <button onClick={() => setSelectedEvent(null)}>
              Close Details
            </button>

          </section>
        )}

        {/* MY REGISTRATIONS */}
        <section id="my-registrations" className="student-section">

          <div className="student-section-heading">
            <div>
              <span className="section-eyebrow">YOUR ACTIVITIES</span>
              <h2>My Registrations</h2>
            </div>
          </div>

          {loadingRegistrations ? (
            <p>Loading registrations...</p>
          ) : registrations.length === 0 ? (
            <p className="student-empty-message">
              You have not registered for any events yet.
            </p>
          ) : (

            <div className="event-container">

              {registrations.map((registration) => (

                <div className="event-card registration-card" key={registration._id}>

                  <span className="event-category-tag">MY EVENT</span>

                  <h3>{registration.event?.title}</h3>

                  <p>
                    Date: {registration.event?.date
                      ? new Date(registration.event.date).toLocaleDateString()
                      : "Not available"}
                  </p>

                  <p>Time: {registration.event?.time}</p>
                  <p>Venue: {registration.event?.venue}</p>

                  <p>
                    Registered On:{" "}
                    {registration.registeredAt
                      ? new Date(registration.registeredAt).toLocaleString()
                      : "Not available"}
                  </p>

                  <p>
                    Status: <span className="status-registered">
                      {registration.status}
                    </span>
                  </p>

                  <button
                    className="cancel-registration-btn"
                    onClick={() => handleCancel(registration.event?._id)}
                  >
                    Cancel Registration
                  </button>

                </div>

              ))}

            </div>
          )}

        </section>

        {/* REGISTRATION HISTORY */}
        <section id="registration-history" className="student-section">

          <div className="student-section-heading">
            <div>
              <span className="section-eyebrow">YOUR RECORDS</span>
              <h2>Registration History</h2>
            </div>
          </div>

          {registrationHistory.length === 0 ? (
            <p className="student-empty-message">
              No registration history available.
            </p>
          ) : (

            <div className="event-container">

              {registrationHistory.map((registration) => (

                <div className="event-card history-card" key={registration._id}>

                  <span className="event-category-tag">HISTORY</span>

                  <h3>
                    {registration.event?.title || "Event Unavailable"}
                  </h3>

                  <p>
                    Date: {registration.event?.date
                      ? new Date(registration.event.date).toLocaleDateString()
                      : "Not available"}
                  </p>

                  <p>Time: {registration.event?.time || "Not available"}</p>
                  <p>Venue: {registration.event?.venue || "Not available"}</p>

                  <p>
                    Registered On:{" "}
                    {registration.registeredAt
                      ? new Date(registration.registeredAt).toLocaleString()
                      : "Not available"}
                  </p>

                  <p>
                    Status:{" "}
                    <span className={
                      registration.status === "Registered"
                        ? "status-registered"
                        : "status-cancelled"
                    }>
                      {registration.status}
                    </span>
                  </p>

                </div>

              ))}

            </div>
          )}

        </section>

        <footer className="student-footer">
          <p>© 2026 CampusConnect. College Event Management Portal.</p>
        </footer>

      </main>
    </div>
  );
}

export default StudentDashboard;