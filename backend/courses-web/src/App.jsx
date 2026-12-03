
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/courses")
      .then((response) => response.json())
      .then((data) => setCourses(data))
      .catch((error) => console.log("Courses Error:", error));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.target;

    const student = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      phone: form.elements.phone.value,
      course: form.elements.course.value
    };

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      alert("Registration successful!");
      form.reset();

    } catch (error) {
      alert("Registration failed: " + error.message);
    }
  }

  return (
    <div className="App">

      <nav className="navbar">
        <h2>CareerGuide</h2>

        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#courses">Courses</a>
          <a href="#register">Register</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <h1>Welcome to Career Guidance</h1>
        <p>Choose the right career for your bright future!</p>
        <a className="start-btn" href="#courses">
          Explore Courses
        </a>
      </section>

      <section id="about">
        <h2>About Us</h2>
        <p>
          We help students discover the right career path
          and choose the best courses for their future.
        </p>
      </section>

      <section id="courses">
        <h2>Available Courses</h2>

        <div className="courses">
          {courses.map((course) => (
            <div className="course-card" key={course.id}>
              <h3>{course.name}</h3>
              <p>Duration: {course.duration}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="register">
        <h2>Student Registration</h2>

        <form
          className="register-form"
          onSubmit={handleSubmit}
        >
          <input
            name="name"
            type="text"
            placeholder="Enter your name"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            required
          />

          <select
            name="course"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Select a course
            </option>

            {courses.map((course) => (
              <option key={course.id} value={course.name}>
                {course.name}
              </option>
            ))}
          </select>

          <button type="submit">
            Register Now
          </button>
        </form>
      </section>

      <section id="contact">
        <h2>Contact Us</h2>
        <p>Email: careerguidance@example.com</p>
      </section>

      <footer>
        © 2026 CareerGuide. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
