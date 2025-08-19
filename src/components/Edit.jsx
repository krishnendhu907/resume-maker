import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaFileDownload, FaEdit, FaHistory } from "react-icons/fa";
import { TextField } from '@mui/material';
import { CgOverflow } from 'react-icons/cg';



const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxHeight: '80vh',
    overflowY: "auto",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};



function Edit() {

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);


    return (
        <>
            <button onClick={handleOpen} className='btn fs-1 text-primary'><FaEdit /></button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h4" component="h2">
                        Edit Detailes
                    </Typography>
                    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                        {/*personal details */}

                        <h3>Personal Details</h3>
                        <div className="d-flex row p-3">
                            <TextField id="standard-basic-name" label="Full Name" variant="standard" />
                            <TextField id="standard-basic-job" label="Job Title" variant="standard" />

                            <TextField id="standard-basic-location" label="Location" variant="standard" />


                        </div>
                        <h3>Contact Details</h3>
                        <div className="d-flex row p-3">
                            <TextField id="standard-basic-email" label="Email" variant="standard" />
                            <TextField id="standard-basic-number" label="Phone Number" variant="standard" />

                            <TextField id="standard-basic-git" label="Github Profile Link" variant="standard" />
                            <TextField id="standard-basic-link" label="Linkedin Profile Link" variant="standard" />

                            <TextField id="standard-basic-folio" label="Portfolio" variant="standard" />
                        </div>

                        <h3>Education details Details</h3>
                        <div className="d-flex row p-3">
                            <TextField id="standard-basic-course" label="Course Name" variant="standard" />
                            <TextField id="standard-basic-college" label="College" variant="standard" />

                            <TextField id="standard-basic-uni" label="University " variant="standard" />
                            <TextField id="standard-basic-year" label="Year of Passout " variant="standard" />


                        </div>
                        <h3>Professional Details</h3>
                        <div className="d-flex row p-3">
                            <TextField id="standard-basic-role" label="Job or Internship" variant="standard" />
                            <TextField id="standard-basic-company" label="Company Name" variant="standard" />

                            <TextField id="standard-basic-loc" label="Company location" variant="standard" />
                            <TextField id="standard-basic-duration" label="Duration" variant="standard" />



                        </div>
                        {/*skills*/}
                        <h3>Skills</h3>
                        <div className="d-flex align-items-center justify-content-between p-3">
                            <TextField sx={{ width: '400px' }} id="standard-basic-skill" label="Add Skills" variant="standard" />
                            <Button variant="text">ADD</Button>
                        </div>
                        <h5>Added Skills :</h5>
                        <div className="d-flex flex-wrap justify-content-start gap-2 my-3">
                            {/*span must duplicate according to the user added skill*/}
                            <span className="btn btn-outline-primary d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill">
                                REACT
                                <button className="btn-close btn-close-white btn-sm" aria-label="Remove"></button>
                            </span>

                        </div>
                        <div>
                            <h3>Professional Summery</h3>
                            <div className="d-flex row p-3">
                                <TextField id="standard-basic-summery" label="Write a short summery of your self" multiline rows={4} variant="standard" />
                            </div>
                        </div>
                    </Typography>

                    <button className='btn btn-primary'>Update</button>
                </Box>
            </Modal>

        </>
    )
}

export default Edit
