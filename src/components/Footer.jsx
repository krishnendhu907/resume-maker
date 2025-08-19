import React from 'react';
import { MdEmail } from "react-icons/md";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <div
      style={{ height: '400px', backgroundColor: 'purple' }}
      className="d-flex justify-content-center align-items-center"
    >
      <div className='text-center'>
        <h1>Contact Us</h1>
        <h4><MdEmail />resumebuilder@gmail.com</h4>
        <h4><FaPhoneVolume /> 9037748741</h4>
        <h4>Contact With Us</h4>
        <div className='d-flex justify-content-center fs-4'>
          <FaWhatsapp className='me-3' />
          <CiFacebook className='me-3' />
          <FaInstagram />
        </div>
        <p className='mt-3'>Designed & built with using react </p>
      </div>
    </div>
  );
}

export default Footer;
