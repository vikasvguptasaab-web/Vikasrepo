
import React from 'react';

class Contact extends React.Component {
    render() {
        return (
            <div className="productcontainer-contact">

                <h2>Contact Us</h2>
                <h3>GET IN TOUCH</h3>
                <h3>We'd Love To Hear From You!</h3>

                <p>
                    Have a question or need help? Contact us.
                    <br />
                    We're here to make your shopping experience better.
                </p>

                {/* Contact Information */}

                <div className="box">
                    <span>📞</span>
                    <h3>Phone Number</h3>
                    <p className="op">+91 XXXXXXXXXX</p>
                </div>

                <div className="box">
                    <span>✉️</span>
                    <h3>E-Mail Address</h3>
                    <p className="op">support@vgfashion.com</p>
                </div>

                <div className="box">
                    <img src="/location.png" alt="Location" />
                    <h3>Our Location</h3>
                    <p className="op">Your Business Address</p>
                </div>

                <div className="box">
                    <img src="/w.png" alt="Working Hours" />
                    <h3>Working Hours</h3>
                    <p className="op">Mon - Sat, 9 AM - 6 PM</p>
                </div>

                {/* Contact Form */}

                <div className="contact-form">

                    <form>

                        <h2>Send Us a Message</h2>

                        <h3>Full Name</h3>
                        <input
                            className="in"
                            type="text"
                            placeholder="Enter Your Name..."
                        />

                        <h3>E-mail Address</h3>
                        <input
                            className="in"
                            type="email"
                            placeholder="Enter Your Email..."
                        />

                        <h3>Subject</h3>
                        <select className="in" defaultValue="">
                            <option value="" disabled>Choose Option</option>
                            <option value="Order Related">Order Related</option>
                            <option value="Product Information">Product Information</option>
                            <option value="Return and Refund">Return and Refund</option>
                            <option value="Other">Other</option>
                        </select>

                        <h3>Your Message</h3>
                        <textarea
                            className="inn"
                            placeholder="Write Your Message..."
                            rows="5"
                        />

                        <br />
                        <br />

                        <button className="button" type="submit">
                            SUBMIT
                        </button>

                    </form>

                </div>

            </div>
        );
    }
}

export default Contact;
