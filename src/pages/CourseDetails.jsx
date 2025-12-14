import React from "react";
import { useParams } from "react-router-dom";

function CourseDetails() {
  const { id } = useParams();

  const courseInfo = {
    1: {
      title: "React for Beginners",
      description: "Learn how to build modern web applications using React.",
      price: "₹999",
      image: "https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2147711098/images/b7c3ce-cad-e11-01a4-4ebfd2557d2_e183f07b-b808-43a2-8170-6d46b098fc67.jpg",
      features: [
        "30+ Video Lessons",
        "Real React Projects",
        "Hooks, Routing, State Management",
        "Certificate Included",
      ],
    },
    2: {
      title: "JavaScript Mastery",
      description: "Master the fundamentals and advanced concepts of JavaScript.",
      price: "₹799",
      image: "https://d502jbuhuh9wk.cloudfront.net/courses/636a0431e4b00641d2596354/636a0431e4b00641d2596354_scaled_cover.jpg?v=2",
      features: [
        "40+ Lessons",
        "Hands-on Code Practice",
        "Async JS, Fetch API, ES6",
        "Certificate Included",
      ],
    },
    3: {
      title: "HTML & CSS Bootcamp",
      description: "Build beautiful websites using HTML, CSS & responsive design.",
      price: "₹499",
      image: "https://i.pinimg.com/736x/fc/86/28/fc8628bc3b602a7b040135920cb16c32.jpg",
      features: [
        "25+ Lessons",
        "Portfolio Projects",
        "Responsive Layouts",
        "Certificate Included",
      ],
    },
    4: {
      title: "Full Stack Development",
      description: "Learn to build complete web applications from scratch.",
      price: "₹1499",
      image: "https://tse2.mm.bing.net/th/id/OIP.RexqCLs2NqcvItWgz5YoyQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      features: [
        "Frontend & Backend",
        "Database Integration",
        "Deployment & Hosting",
        "Certificate Included",
      ],
    },
    5: {
      title: "Python for Beginners",
      description: "Start coding in Python and understand programming fundamentals.",
      price: "₹599",
      image: "https://www.kanakinfosystems.com/website/image/blog.post/728/banner",
      features: [
        "30+ Lessons",
        "Hands-on Projects",
        "Data Structures & OOP",
        "Certificate Included",
      ],
    },
    6: {
      title: "Data Science Essentials",
      description: "Dive into data analysis, visualization & machine learning.",
      price: "₹1999",
      image: "https://static.vecteezy.com/system/resources/thumbnails/020/687/299/small_2x/big-data-center-analyzes-data-science-background-for-presentation-photo.jpg",
      features: [
        "Python for Data Science",
        "Pandas & NumPy",
        "Machine Learning Basics",
        "Certificate Included",
      ],
    },
  };

  const course = courseInfo[id];

  if (!course) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Course Not Found</h2>;
  }

  const containerStyle = {
    maxWidth: "800px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
    backgroundColor: "#fff",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };
  

  const imgStyle = {
    width: "50%",
    objectFit: "cover", 
    borderRadius: "10px",
    marginBottom: "10px",
  };

  const buttonStyle = {
    backgroundColor: "#28a745",
    color: "#fff",
    padding: "12px 30px",
    fontSize: "18px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const buttonHover = (e) => {
    e.target.style.backgroundColor = "#218838";
  };

  const buttonLeave = (e) => {
    e.target.style.backgroundColor = "#28a745";
  };

  return (
    <div style={containerStyle}>
      <img src={course.image} alt={course.title} style={imgStyle} />
      <h1 style={{ marginBottom: "15px" }}>{course.title}</h1>
      <p style={{ fontSize: "18px", marginBottom: "20px" }}>{course.description}</p>

      <h4 style={{ marginBottom: "10px" }}>What You Will Learn:</h4>
      <ul style={{ textAlign: "left", marginBottom: "20px" }}>
        {course.features.map((f, index) => (
          <li key={index} style={{ marginBottom: "8px", fontSize: "16px" }}>
            {f}
          </li>
        ))}
      </ul>

      <h3 style={{ marginBottom: "20px", color: "#ff4d4f" }}>Price: {course.price}</h3>

      <button
        style={buttonStyle}
        onMouseEnter={buttonHover}
        onMouseLeave={buttonLeave}
      >
        Buy Now
      </button>
    </div>
  );
}

export default CourseDetails;
