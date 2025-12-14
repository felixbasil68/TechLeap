import React from "react";
import { Link } from "react-router-dom";


function About() {
    return (
        <div className="container mt-5 about-section">

            {/* TOP HERO SECTION */}
            <div className="text-center mb-5">
                <h1 className="fw-bold">About TechLeap</h1>
                <p className="mt-3 fs-5 text-secondary">
                    TechLeap is a next-generation learning platform helping students,
                    beginners, and professionals upgrade their skills with high-quality,
                    affordable courses.
                </p>

                <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                    className="img-fluid rounded shadow"
                    style={{ maxHeight: "350px", objectFit: "cover" }}
                    alt="Learning"
                />
            </div>

            {/* OUR MISSION */}
            <div className="mt-5">
                <h2 className="fw-semibold">Our Mission</h2>
                <p className="mt-3">
                    Our mission is to provide easy, accessible, and structured learning for everyone.
                    We focus on practical knowledge, real-world examples, and hands-on projects so
                    learners can apply skills instantly.
                </p>
            </div>

            {/* WHAT WE OFFER */}
            <div className="mt-4">
                <h2 className="fw-semibold">What We Offer</h2>
                <ul className="mt-3 fs-5">
                    <li>Beginner-friendly structured courses</li>
                    <li>Real-world projects and assignments</li>
                    <li>Affordable pricing & lifetime access</li>
                    <li>Expert instructors from top companies</li>
                    <li>Certificates to boost your resume</li>
                </ul>
            </div>

            {/* FEATURE CARDS */}
            <div className="row mt-5">
                <h2 className="fw-semibold mb-4">Why Choose TechLeap?</h2>

                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm h-100">
                        <img
                            src="https://images.unsplash.com/photo-1551434678-e076c223a692"
                            className="card-img-top"
                            alt="Expert Mentors"
                            style={{ height: "200px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                            <h5 className="card-title fw-bold">Expert Mentors</h5>
                            <p className="card-text">
                                Learn from industry professionals with years of experience
                                in real-world projects.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm h-100">
                        <img
                            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                            className="card-img-top"
                            alt="Hands-on Learning"
                            style={{ height: "200px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                            <h5 className="card-title fw-bold">Hands-On Learning</h5>
                            <p className="card-text">
                                Every course includes real-time coding, assignments,
                                and practical knowledge-building steps.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm h-100">
                        <img
                            src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70"
                            className="card-img-top"
                            alt="Career Growth"
                            style={{ height: "200px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                            <h5 className="card-title fw-bold">Career Growth</h5>
                            <p className="card-text">
                                Gain skills that employers are searching for and
                                build a strong tech career roadmap.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTTOM SECTION */}
            <div className="text-center mt-5 mb-5">
                <h2 className="fw-semibold">Start Your Learning Journey Today</h2>
                <p className="fs-5 text-secondary">
                    Join thousands of learners who trust TechLeap to upgrade their skills
                    and build a successful career.
                </p>

                <Link to="/course">
                    <button className="btn btn-primary px-4 py-2 fw-bold fs-5 shadow">
                        Explore Courses
                    </button>
                </Link>

            </div>

        </div>
    );
}

export default About;
