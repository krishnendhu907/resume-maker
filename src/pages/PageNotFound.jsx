import React from 'react'
import { Link } from "react-router-dom";
import Button from '@mui/material/Button';

function PageNotFound() {
  return (
    <div style={{ height: '60vh' }} className='d-flex flex-column justify-content-center align-items-center'>
      <img width={'300px'} src="https://www.metrecube.fr/storage/2024/10/funny-404-error-page-design.gif" alt="404 Page Not Found" />
      <h1>Page Not Found</h1>
      <h5 className='my-4'>Sorry we couldn't find the page</h5>
      <Link to={'/'} className="btn btn-primary">Go to Home</Link>
    </div>
  )
}

export default PageNotFound
