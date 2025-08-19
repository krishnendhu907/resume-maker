import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="container-fluid"
        style={{
          width: '100%', height: '450px', backgroundImage: 'url(https://media.istockphoto.com/id/1162354887/photo/businesspeople-handshaking-after-deal-or-interview.jpg?s=612x612&w=0&k=20&c=G4dic7x9xgmnDLB5HwZ-R9ZQOfbQ_hqyIyaHtl23K7M=)',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'top',
          backgroundSize: 'cover',
        }}
      >
        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 shadow border py-5 rounded mt-5 text-center"
            style={{ backgroundColor: 'rgba(255,255,255,0.3)' }}
          >
            <h3>Designed to get hired.</h3>
            <h4>Your skills, your story, your next job – all in one.</h4>
            <Link to="/resume">
              <button className="btn text-light" style={{ backgroundColor: 'purple' }} >Make Your Resume</button>
            </Link>
          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="tools p-5">
        <h1 className="text-center mb-5">Tools</h1>
        <div className="row align-items-center">
          <div className="tool-content col-12 col-md-6 p-5">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>
              Effortlessly manage and track your job applications in an organized
              manner.
            </p>
          </div>
          <div className="tool-image col-12 col-md-6">
            <img
              className="w-75 ms-5"
              src="https://media.istockphoto.com/id/956468774/vector/candidates-resume-stack-flat-style-vector-illustration.jpg?s=612x612&w=0&k=20&c=9rS7Zujbwkt6ocPfaNmI0jInWvK5NEJG8hUPtILczNs="
              alt="tools"
            />
          </div>
        </div>
      </section>
      <section
        className="container-fluid"
        style={{
          width: '100%',
          height: '450px',
          backgroundImage: 'url("https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'top',
          backgroundSize: 'cover',
        }}
      >
      </section>
      {/*tstimoney*/}
      <section className="tools p-5">
        <h1 className="text-center mb-5">Testimony</h1>
        <div className="row align-items-center">
          <div className="tool-content col-12 col-md-6 p-5">
            <h2 className='mb-5 fs-8'>Trusted by proffessional worldwide</h2>
            <p className='fs-5'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo nobis libero pariatur, nesciunt nisi aperiam, minima harum laboriosam veniam, quos nostrum omnis eligendi. Non pariatur reiciendis nam eum accusantium velit! Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis delectus nihil velit quod saepe culpa molestiae ut aperiam dolorum ab! Culpa praesentium dicta aut quisquam, accusantium quos omnis perferendis similique!</p>
            <p className='fs-5'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dignissimos consequatur ipsum cupiditate assumenda iure reiciendis eos in ducimus voluptates quisquam iste fugit tempor</p>
            <p className='fs-5'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Blanditiis omnis asperiores modi, pariatur sint facere aliquid reiciendis, eum quo explicabo consequuntur soluta voluptatum cumque praesentium excepturi officia iure sit et.</p>
          </div>
          <div className="tool-image col-12 col-md-6">
            <div className="row">
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH9EdkcyVaLrMWW5bbfmPaKyk-nuGX_DfZcQ&s" alt="" />
              </div>

              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMEYxuE0EggxLSd6ibCe9m00u8n_f9wpiMSR-R4u6clP2fFA1qIQOCuzFJtujst_cbiuo&usqp=CAU" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX8c68iI-lXO8N1bbLjJDZGbn4UK1ZLnYlkZk1_c7uI9d3laoDHZDEXE4GhYCgkkDQ0gc&usqp=CAU" alt="" />


              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYN0siRDXYpsMB3u8JObgfgnv_gtfxXB2trwnWuxJ79mRUwsDKQ9vi08XfgLm89G4yKRg&usqp=CAU" alt="" />


              </div>



            </div>
            <div className="row">
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH9EdkcyVaLrMWW5bbfmPaKyk-nuGX_DfZcQ&s" alt="" />
              </div>

              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMEYxuE0EggxLSd6ibCe9m00u8n_f9wpiMSR-R4u6clP2fFA1qIQOCuzFJtujst_cbiuo&usqp=CAU" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX8c68iI-lXO8N1bbLjJDZGbn4UK1ZLnYlkZk1_c7uI9d3laoDHZDEXE4GhYCgkkDQ0gc&usqp=CAU" alt="" />


              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYN0siRDXYpsMB3u8JObgfgnv_gtfxXB2trwnWuxJ79mRUwsDKQ9vi08XfgLm89G4yKRg&usqp=CAU" alt="" />


              </div>



            </div>
            <div className="row">
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH9EdkcyVaLrMWW5bbfmPaKyk-nuGX_DfZcQ&s" alt="" />
              </div>

              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMEYxuE0EggxLSd6ibCe9m00u8n_f9wpiMSR-R4u6clP2fFA1qIQOCuzFJtujst_cbiuo&usqp=CAU" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX8c68iI-lXO8N1bbLjJDZGbn4UK1ZLnYlkZk1_c7uI9d3laoDHZDEXE4GhYCgkkDQ0gc&usqp=CAU" alt="" />


              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYN0siRDXYpsMB3u8JObgfgnv_gtfxXB2trwnWuxJ79mRUwsDKQ9vi08XfgLm89G4yKRg&usqp=CAU" alt="" />


              </div>



            </div>


          </div>
        </div>
      </section>

    </>
  );
};

export default LandingPage;
