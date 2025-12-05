import React from 'react'
import './About.css'

function About() {
    return (
        <div className='about-box'>
            <h2 className="about-title">About the Library</h2>
            <div className="about-data">
                <div className="about-img">
                    <img src="https://images.unsplash.com/photo-1583468982228-19f19164aee2?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=913&q=80" alt="" />
                </div>
                <div>
                    <p className="about-text">
                        A library in a Library Management System (LMS) is a digital platform that helps manage books, users, and daily library operations efficiently. It stores information about books, such as title, author, category, and availability. The system allows users to search, borrow, return, and reserve books easily.<br /><br />
                        Librarians can track issued books, due dates, and calculate fines automatically. It reduces manual paperwork and errors by maintaining all records electronically. Overall, the library module ensures smooth, fast, and organized management of library resources.
                        <br /><br />
                        Your suggestions for improvement are always welcome!
                    </p>
                </div>
            </div>
        </div>
    )
}

export default About
