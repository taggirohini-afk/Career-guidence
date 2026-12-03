
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/courses")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load courses");
        }
        return response.json();
      })
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <nav className="navbar">
        <h2>CareerPath</h2>
        <span>Build Your Future 🚀</span>
      </nav>

      <section className="hero">
        <h1>Discover Your Perfect Career</h1>
        <p>
          Find your skills, explore courses and
          choose the right career path.
        </p>
        <button>Get Started</button>
      </section>

      <section className="courses">
        <h2>Explore Our Courses</h2>

        {loading && <p>Loading courses...</p>}
        {error && <p>{error}</p>}

        <div className="course-list">
          {courses.map((course) => (
            <div className="course-card" key={course.id}>
              <h3>{course.name}</h3>
              <p>Duration: {course.duration}</p>
              <button>Explore Course</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
