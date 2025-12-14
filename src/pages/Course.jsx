import React from "react";
import { Link } from "react-router-dom";

function Course() {
  const courses = [
    {
      id: 1,
      title: "React for Beginners",
      desc: "Learn React from zero to hero.",
      price: "₹999",
      img: "https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2147711098/images/b7c3ce-cad-e11-01a4-4ebfd2557d2_e183f07b-b808-43a2-8170-6d46b098fc67.jpg"
    },
    {
      id: 2,
      title: "JavaScript Mastery",
      desc: "Master modern JavaScript ES6+.",
      price: "₹799",
      img: "https://d502jbuhuh9wk.cloudfront.net/courses/636a0431e4b00641d2596354/636a0431e4b00641d2596354_scaled_cover.jpg?v=2"
    },
    {
      id: 3,
      title: "HTML & CSS Bootcamp",
      desc: "Become a frontend developer.",
      price: "₹499",
      img: "https://i.pinimg.com/736x/fc/86/28/fc8628bc3b602a7b040135920cb16c32.jpg"
    },
    {
      id: 4,
      title: "Full Stack Development",
      desc: "Become a frontend developer.",
      price: "₹499",
      img: "https://tse2.mm.bing.net/th/id/OIP.RexqCLs2NqcvItWgz5YoyQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      id: 5,
      title: "Python for Beginners",
      desc: "Become a frontend developer.",
      price: "₹499",
      img: "https://www.kanakinfosystems.com/website/image/blog.post/728/banner"
    },
    {
      id: 6,
      title: "Data Science Essentials",
      desc: "Become a frontend developer.",
      price: "₹499",
      img: "https://static.vecteezy.com/system/resources/thumbnails/020/687/299/small_2x/big-data-center-analyzes-data-science-background-for-presentation-photo.jpg"
    }
  ];

  return (
    <div className="container mt-5">
      <h1>Our Courses</h1>

      <div className="row mt-4">

        {courses.map((course) => (
          <div key={course.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <img src={course.img} className="card-img-top" height="200" />
              <div className="card-body">
                <h4>{course.title}</h4>
                <p>{course.desc}</p>
                <p className="fw-bold">{course.price}</p>

                <Link to={`/course-details/${course.id}`} className="btn btn-primary w-100">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Course;
