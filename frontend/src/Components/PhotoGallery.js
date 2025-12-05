import React from 'react'
import './PhotoGallery.css'
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos';

function PhotoGallery() {
    return (
        <div className='photogallery-container'>
            <h1 className='photogallery-title'>Photo Gallery</h1>
            <div className="photogallery-images">
                <img src="https://images.unsplash.com/photo-1725951594360-beb8e490f485?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGlicmFyeSUyMG1hbmFnZW1lbnR8ZW58MHx8MHx8fDA%3D" alt='' />
                <img src="https://images.unsplash.com/photo-1756037020668-951fd8c6146b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGxpYnJhcnklMjBtYW5hZ2VtZW50fGVufDB8fDB8fHww" alt='' />
                <img src="https://media.istockphoto.com/id/507845190/photo/student-meeting-in-library-teamwork.webp?a=1&b=1&s=612x612&w=0&k=20&c=v4onavTodc_m_HKcsT5BQOICIBO886cmEoX4m2yOfgQ=" alt='' />
                <img src="https://plus.unsplash.com/premium_photo-1661962617265-b88538dc15e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGxpYnJhcnklMjBtYW5hZ2VtZW50fGVufDB8fDB8fHww" alt='' />
                <img src="https://plus.unsplash.com/premium_photo-1683535508596-9216de2ad64b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGlicmFyeSUyMG1hbmFnZW1lbnR8ZW58MHx8MHx8fDA%3D" alt='' />
                <img src="https://plus.unsplash.com/premium_photo-1676321046262-4978a752fb15?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW5kb29yfGVufDB8fDB8fHww" alt='' />
                <img src="https://images.unsplash.com/photo-1533423996375-f914ab160932?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kb29yfGVufDB8fDB8fHww" alt='' />
                <img src="https://images.unsplash.com/photo-1593018962290-b86d9317cc02?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFsZ2VyfGVufDB8fDB8fHww" alt='' />
                <img src="https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D" alt='' />
                <img src="https://images.unsplash.com/photo-1508062878650-88b52897f298?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJ1aWxkaW5nfGVufDB8fDB8fHww" alt='' />
            </div>
            <button>VIEW MORE<ArrowForwardIosIcon style={{ fontSize: 20 }} /></button>
        </div>
    )
}

export default PhotoGallery