import React from "react";

function Contact() {
  return (
    <div className="container mt-5">

      <h1>Contact Us</h1>
      <p className="mb-4">We’d love to hear from you. Fill out the form below:</p>

      <div className="contact-form col-md-6 mx-auto">
        <form>
          <div className="mb-3">
            <label className="form-label">Your Name</label>
            <input type="text" className="form-control"/>
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control"/>
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="text" className="form-control"/>
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4"></textarea>
          </div>

          <button className="btn btn-primary w-100">Send Message</button>
        </form>
      </div>

    </div>
  );
}

export default Contact;
