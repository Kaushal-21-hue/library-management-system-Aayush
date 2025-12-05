import React from 'react'
import './News.css'

function News() {
    return (
        <div className='news-container'>
            <h1 className='news-title'>Updates for You</h1>
            <div className='news-data'>
                <div className='news-empty'></div>
                <div>
                    <h1 className='news-subtitle'>Competitions</h1>
                    <div>
                        <div className='news-competition-event'>
                            <p>Library Quiz Competition</p>
                            <p>A quiz based on books, authors, library rules, digital library, and Library Management Systems.</p>
                        </div>
                        <div className='news-competition-event'>
                            <p>Book Review Writing Competition</p>
                            <p>Participants choose any book and write a short review including summary, message, and personal opinion.</p>
                        </div>
                        <div className='news-competition-event'>
                            <p>Library Management System Model Competition</p>
                            <p>Students create a model or mini-project showing features like book search, issue/return, catalog, etc.</p>
                        </div>
                        <div className='news-competition-event'>
                            <p>Poster Making Competition</p>
                            <p>Participants design posters on themes like, Importance of Library, Digital Library, Save Books, Save Knowledge</p>
                        </div>
                        <div className='news-competition-event'>
                            <p>Book Arrangement Challenge</p>
                            <p>A fun and fast competition where participants arrange books Alphabetically, By genre/category, By author name</p>
                        </div>
                    </div>
                </div>
                <div className='news-empty'></div>
                <div>
                    <h1 className='news-subtitle'>Online Quiz</h1>
                    <div>
                        <div className='news-quiz-event'>
                            <p>Quiz-1</p>
                            <p>What is the main purpose of using HTML in web development?.</p>
                        </div>
                        <div className='news-quiz-event'>
                            <p>Quiz-2</p>
                            <p>Which CSS property is used to change the background color of a webpage?</p>
                        </div>
                        <div className='news-quiz-event'>
                            <p>Quiz-3</p>
                            <p>What is the role of JavaScript in a website?</p>
                        </div>
                        <div className='news-quiz-event'>
                            <p>Quiz-4</p>
                            <p>What does the term “responsive design” mean in web development?</p>
                        </div>
                        <div className='news-quiz-event'>
                            <p>Quiz-5</p>
                            <p>What is the difference between a class selector and an ID selector in CSS?</p>
                        </div>
                    </div>
                </div>
                <div className='news-empty'></div>
            </div>
        </div>
    )
}

export default News
