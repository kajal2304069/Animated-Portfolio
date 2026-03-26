import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mern Stack Developer Intern</h4>
                <h5>Outrix</h5>
              </div>
              <h3>Aug 2025</h3>
            </div>
            <p>
              Contributed to the development of full-stack web applications, including a chat app and task manager, using the MERN (MongoDB, Express.js, React.js, Node.js) stack.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Application Developer</h4>
                <h5>ServiceNow</h5>
              </div>
              <h3>May 2025</h3>
            </div>
            <p>
              Qualified CAD exam, demonstrating technical skills in design and drafting. Configured instances, improving system performance and team success.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analytics Intern</h4>
                <h5>Flipkart S.C.O.A</h5>
              </div>
              <h3>Apr 2025</h3>
            </div>
            <p>
              Gained hands-on experience through 5-day virtual training and 45-day offline internship, analyzing data and developing solutions with the S.C.O.A team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
