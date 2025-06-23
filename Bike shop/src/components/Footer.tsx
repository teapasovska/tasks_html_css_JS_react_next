import React from 'react';

const Footer: React.FC = () => {
  return (
          <footer className='wrapper'>
        <div className="socialShare">
          <h2>Social Share</h2>
          <div className="iconFlex">
            <div className="iconBg">
              <a href="#" className="iconsFooter color-white">
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
            <div className="iconBg">
              <a href="#" className="iconsFooter color-white">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
            <div className="iconBg">
              <a href="#" className="iconsFooter color-white">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
            <div className="iconBg">
              <a href="#" className="iconsFooter color-white">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="event">
          <h2>Event Info</h2>
          <p className="underline color-gray">Enter now</p>
          <p className="underline color-gray">Enter Info</p>
          <p className="underline color-gray">Course Maps</p>
          <p className="underline color-gray">Race Pack</p>
          <p className="underline color-gray">Results</p>
          <p className="underline color-gray">FAQs</p>
          <p className="underline color-gray">Am I Registered</p>
        </div>
        <div className="registration">
          <h2>Registration</h2>
          <p className="underline color-gray">Volunteers</p>
          <p className="underline color-gray">Gallery</p>
          <p className="underline color-gray">Press</p>
          <p className="underline color-gray">Results</p>
          <p className="underline color-gray">Privacy Policy</p>
          <p className="underline color-gray">Service Plus</p>
          <p className="underline color-gray">Contacts</p>
        </div>
        <div className="schedule">
          <h2>Schedule</h2>
          <p className="underline color-gray">Gallery</p>
          <p className="underline color-gray">About</p>
          <p className="underline color-gray">Videos</p>
          <p className="underline color-gray">Results</p>
          <p className="underline color-gray">FAQs</p>
          <p className="underline color-gray">Volunteers</p>
        </div>
      </footer>
  );
};

export default Footer;
