import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-box">
        <h2>Contact Information</h2>

        <div className="contact-item">
          <strong>Website Name:</strong>
          <p>MyWebsite</p>
        </div>

        <div className="contact-item">
          <strong>Developer:</strong>
          <p>Rakib Hasan Purno</p>
        </div>

        <div className="contact-item">
          <strong>Email:</strong>
          <p>rhpurno96@email.com</p>
        </div>

        <div className="contact-item">
          <strong>Location:</strong>
          <p>Bangladesh</p>
        </div>

        <div className="contact-item">
          <strong>Description:</strong>
          <p>
            This website is built using React.js with authentication
            and email verification system.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
