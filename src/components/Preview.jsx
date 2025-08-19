import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link } from "react-router-dom";
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaFileDownload, FaEdit, FaHistory } from "react-icons/fa";
import Edit from './Edit';

function Preview() {
    return (
        <div>
            {/* top right action buttons */}
            <Stack direction="row" sx={{ justifyContent: 'flex-end' }} spacing={2}>
                {/* download */}
                <button className='btn fs-1 text-primary'><FaFileDownload /></button>
                {/* edit */}
                <div>
                    <Edit />
                </div>
                {/* history (internal route) */}
                <Link to="/history" className="btn fs-1 text-primary">
                    <FaHistory />
                </Link>
                <Link to="/resume" className="btn text-primary d-flex align-items-center ">
                    BACK
                </Link>
            </Stack>

            <Box component="section">
                <Paper elevation={3} sx={{ p: 2, my: 5, textAlign: 'center' }}>
                    <h2>Name</h2>
                    <h6>Job Title</h6>
                    <p>
                        <span>Location</span> | <span>Email</span> | <span>Phone</span>
                    </p>

                    {/* external links */}
                    <p>

                        <Link href={""}>GITHUB</Link> |
                        <Link href={""}>LINKEDIN</Link> |
                        <Link href={""}>PORTFOLIO</Link>
                    </p>

                    <Divider sx={{ fontSize: '25px' }}>Summary</Divider>
                    <p className='fs-5 text-start'>User summary</p>

                    <Divider sx={{ fontSize: '25px', mb: 2 }}>Education</Divider>
                    <h5>User Education</h5>
                    <p><span>College</span> | <span>University</span> | <span>Year</span></p>

                    <Divider sx={{ fontSize: '25px', mb: 2 }}>Professional Experience</Divider>
                    <h5>User Job</h5>
                    <p><span>Company</span> | <span>Location</span> | <span>Duration</span></p>

                    <Divider sx={{ fontSize: '25px', mb: 2 }}>Skills</Divider>
                    <Stack spacing={2} direction="row" flexWrap="wrap" sx={{ gap: '10px' }}>
                        <Button variant="contained">User Skill</Button>
                    </Stack>
                </Paper>
            </Box>
        </div>
    )
}

export default Preview;
