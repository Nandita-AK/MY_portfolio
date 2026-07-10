"use client";
import { useState } from 'react';

export default function Contact() {
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            
            if (res.ok) {
                setStatus('Message sent successfully!');
                e.target.reset();
            } else {
                setStatus('Failed to send message. Please try again later.');
            }
        } catch (error) {
            setStatus('An error occurred. Please try again.');
        }
    };

    return (
        <section id="contact-page" className="section">
            <h2 className="section-title">Get in <span className="highlight">Touch</span></h2>
            <div className="contact-grid">
                <div className="contact-info">
                    <div className="contact-item glass-card">
                        <div className="contact-icon"><i className="fa-solid fa-envelope"></i></div>
                        <div className="contact-details">
                            <h3>Email Me</h3>
                            <p>nanditaak19@gmail.com</p>
                            <p>nanditaak.ad24@bitsathy.ac.in</p>
                        </div>
                    </div>
                    <div className="contact-item glass-card">
                        <div className="contact-icon"><i className="fa-solid fa-location-dot"></i></div>
                        <div className="contact-details">
                            <h3>Location</h3>
                            <p>Erode, Tamilnadu, India</p>
                        </div>
                    </div>
                </div>
                
                <form className="contact-form glass-card" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Your Name</label>
                        <input type="text" id="name" name="name" required placeholder="John Doe" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Your Email</label>
                        <input type="email" id="email" name="email" required placeholder="john@example.com" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="5" required placeholder="Hello Nandita, I would like to..."></textarea>
                    </div>
                    <button type="submit" className="btn primary" disabled={status === 'Sending...'}>
                        {status === 'Sending...' ? 'Sending...' : 'Send Message'} <i className="fa-solid fa-paper-plane"></i>
                    </button>
                    {status && <p style={{ marginTop: '10px', color: status.includes('success') ? '#10b981' : '#ef4444' }}>{status}</p>}
                </form>
            </div>
        </section>
    );
}
