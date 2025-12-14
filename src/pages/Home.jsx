import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div>

            {/* HERO */}
            <section className="hero text-center">
                <div className="hero-overlay">
                    <h1 className="display-4 fw-bold text-white">
                        Upgrade Your Skills with TechLeap
                    </h1>
                    <p className="lead mt-3 text-white">
                        Learn modern technologies with easy, practical, and affordable courses.
                    </p>

                    <Link to="/course" className="btn btn-light btn-lg mt-4 fw-bold">
                        Browse Courses
                    </Link>
                </div>
            </section>


            {/* WHY SECTION */}
            <section className="why-section py-5">
                <div className="container text-center">

                    <span className="badge bg-light text-primary px-4 py-2 mb-3">
                        Excellence in Education
                    </span>

                    <h2 className="fw-bold mt-3">
                        Why TechLeap Is The <span className="text-primary">Best Online Learning Platform</span>
                    </h2>

                    <div className="row mt-5">
                        <div className="col-md-3 mb-4">
                            <div className="p-3 text-center">
                                <i className="bi bi-hand-thumbs-up fs-1 text-primary"></i>
                                <h4 className="mt-3 fw-bold">100% Placement Support</h4>
                                <p>
                                    Our dedicated placement cell helps you connect with top companies
                                    and secure your dream job.
                                </p>
                            </div>
                        </div>

                    
                        <div className="col-md-3 mb-4">
                            <div className="p-3 text-center">
                                <i className="bi bi-person-badge fs-1 text-primary"></i>
                                <h4 className="mt-3 fw-bold">Industry-Expert Trainers</h4>
                                <p>
                                    Learn from certified instructors with strong real-world experience.
                                </p>
                            </div>
                        </div>

                        
                        <div className="col-md-3 mb-4">
                            <div className="p-3 text-center">
                                <i className="bi bi-laptop fs-1 text-primary"></i>
                                <h4 className="mt-3 fw-bold">Real-World Projects</h4>
                                <p>
                                    Work on industry-relevant projects and build your professional portfolio.
                                </p>
                            </div>
                        </div>

                   
                        <div className="col-md-3 mb-4">
                            <div className="p-3 text-center">
                                <i className="bi bi-award fs-1 text-primary"></i>
                                <h4 className="mt-3 fw-bold">ISO-Certified Institute</h4>
                                <p>
                                    Quality training backed by standardized teaching methods and certifications.
                                </p>
                            </div>
                        </div>

                    </div>

                    <Link
                        to="/course"
                        className="btn btn-primary btn-lg mt-3 px-4"
                    >
                        Explore Our Courses →
                    </Link>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <div className="container mt-5">
                <h2 className="text-center mb-4">Why Choose TechLeap?</h2>
                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="feature-box p-4 text-center">
                            <h4>Industry-Leading Courses</h4>
                            <p>Updated courses according to the latest industry standards.</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="feature-box p-4 text-center">
                            <h4> Learn at Your Own Pace</h4>
                            <p>Flexible video lessons designed for self-learning for your convenience.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="feature-box p-4 text-center">
                            <h4>Job-Oriented Content</h4>
                            <p>Courses focused on real-world projects and skill-building.</p>
                        </div>
                    </div>

                </div>
            </div>

            {/* INFO SECTION */}
            <div className="container mt-5">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <img
                            src="https://th.bing.com/th/id/OIP.ckUJmAK_btg4sREvg55OUgHaEc?w=274&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                            className="img-fluid rounded shadow w-75"
                            alt=""
                        />
                    </div>
                    <div className="col-md-6">
                        <h2>Learn Anytime, Anywhere</h2>
                        <p className="mt-3">
                            Our learning platform allows you to study on any device — laptop, tablet, or phone.
                            Begin your learning journey with easy-to-understand videos and real-life projects.
                        </p>
                        <Link to="/course" className="btn btn-primary mt-3">
                            Start Learning
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Home;
