import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";

function AdminDashboard({ admin, token, onLogout }) {
  const [events, setEvents] = useState([]);
  const [students, setStudents] = useState([]);
  const [studentSearch, setStudentSearch] = useState("");
  const filteredStudents = students.filter((student) => {
  const search = studentSearch.toLowerCase();

  return (
    student.name?.toLowerCase().includes(search) ||
    student.email?.toLowerCase().includes(search) ||
    student.studentId?.toLowerCase().includes(search)
  );
});
  const [totalRegistrations, setTotalRegistrations] = useState(0);
  const [registrations, setRegistrations] = useState([]);
  const [showRegistrations, setShowRegistrations] = useState(false);
  const [registrationFilter, setRegistrationFilter] = useState("All");
  const filteredRegistrations =
  registrationFilter === "All"
    ? registrations
    : registrations.filter(
        (registration) => registration.status === registrationFilter
      );
  const today = new Date();
today.setHours(0, 0, 0, 0);

const upcomingEvents = events.filter(
  (event) => new Date(event.date) >= today
);

const completedEvents = events.filter(
  (event) => new Date(event.date) < today
);
  const [showStudents, setShowStudents] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [message, setMessage] = useState("");
  const [editingEventId, setEditingEventId] = useState(null);
  const [eventData, setEventData] = useState({
  title: "",
  description: "",
  category: "",
  date: "",
  time: "",
  venue: "",
  image: "",
  registrationDeadline: "",
  maxParticipants: 100
});
const handleChange = (e) => {
  const { name, value } = e.target;

  setEventData((prevData) => ({
    ...prevData,
    [name]: value
  }));
};
const handleEditClick = (event) => {
  setEditingEventId(event._id);

  setEventData({
    title: event.title,
    description: event.description,
    category: event.category,
    date: event.date.split("T")[0],
    time: event.time,
    venue: event.venue,
    image: event.image || "",
    registrationDeadline: event.registrationDeadline
  ? event.registrationDeadline.split("T")[0]
  : "",
    maxParticipants: event.maxParticipants
  });

  setShowEventForm(true);
};
const handleDeleteEvent = async (eventId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this event?"
  );

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:5000/api/events/${eventId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.message || "Failed to delete event.");
      return;
    }

    await refreshDashboard();
    setMessage("Event deleted successfully!");


  } catch (error) {
    setMessage("Cannot connect to server. Please try again.");
  }
};
const fetchStudents = async (showList = false) => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/students",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log("Error fetching students:", data.message);
      return;
    }

    setStudents(data);

    if (showList) {
      setShowStudents(true);
    }

  } catch (error) {
    console.log("Student fetch error:", error);
  }
};

const handleViewStudents = () => {
  fetchStudents(true);
};
const handleViewRegistrations = () => {
  console.log("View Registrations button clicked");
  fetchRegistrationsList(true);
};
// Delete Student Event Registration
const handleDeleteRegistration = async (registrationId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to permanently delete this registration?"
  );

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:5000/api/admin/registrations/${registrationId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    alert(data.message);

    if (response.ok) {
      fetchRegistrationsList(true);
      fetchRegistrations();
    }

  } catch (error) {
    console.log("Delete registration error:", error);
    alert("Unable to delete registration. Please try again.");
  }
};
const fetchRegistrations = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/registrations/count",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok) {
      setTotalRegistrations(data.totalRegistrations);
    }

  } catch (error) {
    console.log("Error fetching registrations:", error);
  }
};
const fetchRegistrationsList = async (showList = false) => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/registrations",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log("Error fetching registration list:", data.message);
      return;
    }

    setRegistrations(data);

    if (showList) {
      setShowRegistrations(true);
    }

  } catch (error) {
    console.log("Registration list fetch error:", error);
  }
};
const refreshDashboard = async () => {
  try {
    const [eventsResponse, studentsResponse, registrationsResponse] =
      await Promise.all([
        fetch("http://localhost:5000/api/events"),
        fetch("http://localhost:5000/api/admin/students", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }),
        fetch("http://localhost:5000/api/admin/registrations/count", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
      ]);

    const eventsData = await eventsResponse.json();
    const studentsData = await studentsResponse.json();
    const registrationsData = await registrationsResponse.json();

    if (eventsResponse.ok) setEvents(eventsData);
    if (studentsResponse.ok) setStudents(studentsData);

    if (registrationsResponse.ok) {
      setTotalRegistrations(registrationsData.totalRegistrations);
    }

  } catch (error) {
    console.log("Dashboard refresh error:", error);
  }
};
const handleCreateEvent = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
  editingEventId
    ? `http://localhost:5000/api/events/${editingEventId}`
    : "http://localhost:5000/api/events",
  {
    method: editingEventId ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(eventData)
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.message || "Failed to create event.");
      return;
    }

    setMessage(
  editingEventId
    ? "Event updated successfully!"
    : "Event created successfully!"
);

     await refreshDashboard();

    setEventData({
      title: "",
      description: "",
      category: "",
      date: "",
      time: "",
      venue: "",
      image: "",
      registrationDeadline: "",
      maxParticipants: 100
    });
    setEditingEventId(null);
    setShowEventForm(false);

  } catch (error) {
    setMessage("Cannot connect to server. Please try again.");
  }
};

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
    }
  };

  fetchEvents();
  fetchStudents();
  fetchRegistrations();

}, [token]);

  return (
  <div className="admin-layout">

    {/* SIDEBAR */}
    <aside className="admin-sidebar">

      <div className="sidebar-brand">
        <div className="brand-icon">C</div>

        <div>
          <h2>CampusConnect</h2>
          <p>ADMIN PORTAL</p>
        </div>
      </div>

      <p className="sidebar-label">MAIN MENU</p>

      <nav className="sidebar-nav">
        <a href="#overview" className="active">Overview</a>
        <a href="#events">Event Management</a>
        <a href="#students">Student Management</a>
        <a href="#registrations">Registrations</a>
      </nav>

      <div className="sidebar-footer">
        <p>Logged in as</p>
        <strong>{admin?.name || "Admin"}</strong>
        <span>Administrator</span>
      </div>

    </aside>

    {/* MAIN CONTENT */}
    <main className="admin-main">

      <header className="admin-topbar">
        <div>
          <p className="topbar-label">COLLEGE EVENT MANAGEMENT</p>
          <h1>Admin Dashboard</h1>
        </div>

   <div className="admin-profile">
  <span>{admin?.name?.charAt(0)?.toUpperCase() || "A"}</span>

  <div>
    <strong>{admin?.name || "Admin"}</strong>
    <p>Administrator</p>
  </div>

  <button
    onClick={onLogout}
    style={{
      background: "#10284b",
      color: "#fffaf0",
      border: "1px solid #d9bd83",
      padding: "11px 20px",
      borderRadius: "25px",
      cursor: "pointer",
      fontWeight: "bold",
      marginLeft: "20px"
    }}
  >
    Logout
  </button>
</div>
      </header>

      <section className="admin-hero">
        <div>
          <p>WELCOME BACK</p>
          <h2>Hello, {admin?.name || "Admin"}!</h2>
          <span>
            Manage your college events and student activities
            from one place.
          </span>
        </div>
        <div className="hero-decoration">✦</div>
      </section>

      <section id="overview">

      <div className="dashboard-overview">

  <div className="dashboard-card">
    <h3>Total Events</h3>
    <p>{events.length}</p>
  </div>

  <div className="dashboard-card">
    <h3>Upcoming Events</h3>
    <p>{upcomingEvents.length}</p>
  </div>

  <div className="dashboard-card">
    <h3>Completed Events</h3>
    <p>{completedEvents.length}</p>
  </div>

  <div className="dashboard-card">
    <h3>Total Students</h3>
    <p>{students.length}</p>
  </div>

  <div className="dashboard-card">
    <h3>Total Registrations</h3>
    <p>{totalRegistrations}</p>
  </div>

</div>
</section>

      <section id="events" className="admin-section">

      <h2>Event Management</h2>
      {message && (
      <p className="event-message">{message}</p>
      )}

      {showEventForm && (
  <div className="dashboard-card">
    <h3>{editingEventId ? "Edit Event" : "Add New Event"}</h3>

    <form onSubmit={handleCreateEvent}>
      <input
        type="text"
        name="title"
        placeholder="Event Title"
        value={eventData.title}
        onChange={handleChange}
        required
        />
        <input
        type="text"
        name="image"
        placeholder="Event Image URL"
        value={eventData.image}
        onChange={handleChange}
        />

      <textarea
        name="description"
        placeholder="Event Description"
        value={eventData.description}
        onChange={handleChange}
        required
        />

      <input
        type="text"
        name="category"
        placeholder="Category (Cultural, Technical, Sports...)"
        value={eventData.category}
        onChange={handleChange}
        required
        />

      <input
        type="date"
        name="date"
        value={eventData.date}
        onChange={handleChange}
        required
        />

      <input
        type="text"
        name="time"
        placeholder="Event Time (e.g. 10:00 AM)"
        value={eventData.time}
        onChange={handleChange}
        required
        />

      <input
        type="text"
        name="venue"
        placeholder="Event Venue"
        value={eventData.venue}
        onChange={handleChange}
        required
        />

      <input
        type="date"
        name="registrationDeadline"
        value={eventData.registrationDeadline}
        onChange={handleChange}
        required
        />

      <input
        type="number"
        name="maxParticipants"
        placeholder="Maximum Participants"
        value={eventData.maxParticipants}
        onChange={handleChange}
        min="1"
        required
        />
        <button type="submit">
        {editingEventId ? "Update Event" : "Create Event"}
        </button>
        <button type="button" onClick={() => {
        setShowEventForm(false);
        setEditingEventId(null);
      }}>
        Cancel
      </button>
      
    </form>
  </div>
)}

      <h3>Existing Events</h3>

      {events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        events.map((event) => (
          <div className="dashboard-card event-item" key={event._id}>
            {event.image && (
            <img
                src={event.image}
                alt={event.title}
                style={{
                width: "100%",
                maxWidth: "300px",
                height: "180px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "15px"
                }}
            />
            )}
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <p>Category: {event.category}</p>
            <p>Venue: {event.venue}</p>
            <p>Date: {new Date(event.date).toLocaleDateString()}</p>
            <button onClick={() => handleEditClick(event)}>
            Edit Event
            </button>

            <button onClick={() => handleDeleteEvent(event._id)}>
            Delete Event
            </button>
          </div>
        ))
      )}

      <button onClick={() => setShowEventForm(!showEventForm)}>
       {showEventForm ? "Cancel" : "Add New Event"}
      </button>

      </section>

      <section id="students" className="admin-section">

      <h2>Student Management</h2>

      <button
  onClick={() => {
    if (showStudents) {
      setShowStudents(false);
    } else {
      handleViewStudents();
    }
  }}
>
  {showStudents ? "Hide Students" : "View Students"}
</button>
{showStudents && (
  <div className="dashboard-card">
    <h3>Registered Students</h3>
    <p>
  Total Students Found: {filteredStudents.length}
</p>
    <input
  type="text"
  placeholder="Search by name, email or student ID..."
  value={studentSearch}
  onChange={(e) => setStudentSearch(e.target.value)}
/>
<button onClick={() => setStudentSearch("")}>
  Clear Search
</button>
    {filteredStudents.length === 0 ? (
      <p>No students registered yet.</p>
    ) : (
      filteredStudents.map((student) => (
  <div className="student-item" key={student._id}>
    <p>
      <strong>Name:</strong> {student.name}
    </p>

    <p>
      <strong>Email:</strong> {student.email}
    </p>

    <p>
      <strong>Student ID:</strong> {student.studentId}
    </p>

    <hr />
  </div>
))
    )}
  </div>
)}
    </section>

      <section id="registrations" className="admin-section">
        <h2>Registration Management</h2>

<button
  onClick={() => {
    if (showRegistrations) {
      setShowRegistrations(false);
    } else {
      handleViewRegistrations();
    }
  }}
>
  {showRegistrations ? "Hide Registrations" : "View Registrations"}
</button>
{showRegistrations && (
  <div className="dashboard-card">
    <h3>All Event Registrations</h3>
    <select
  value={registrationFilter}
  onChange={(e) => setRegistrationFilter(e.target.value)}
>
  <option value="All">All Registrations</option>
  <option value="Registered">Registered</option>
  <option value="Cancelled">Cancelled</option>
</select>

    {filteredRegistrations.length === 0 ? (
      <p>No registrations available yet.</p>
    ) : (
      filteredRegistrations.map((registration) => (
        <div className="registration-item" key={registration._id}>
          <p>
            <strong>Student Name:</strong>{" "}
            {registration.student?.name || "Student unavailable"}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {registration.student?.email || "Not available"}
          </p>

          <p>
            <strong>Student ID:</strong>{" "}
            {registration.student?.studentId || "Not available"}
          </p>
          <p>
            <strong>Contact Number:</strong>{" "}
            {registration.contactNumber || "Not available"}
          </p>

          <p>
            <strong>Event:</strong>{" "}
            {registration.event?.title || "Event unavailable"}
          </p>

          <p className={`registration-status ${
  registration.status === "Registered" ? "status-registered" : "status-cancelled"
}`}>
  <strong>Status:</strong> {registration.status}
</p>

<button
  className="remove-registration-btn"
  onClick={() => handleDeleteRegistration(registration._id)}
>
  Remove Registration
</button>

<hr />
        </div>
      ))
    )}
  </div>
)}
</section>
</main>
    </div>
  );
}

export default AdminDashboard;