import "./About.css";

function About() {
  return (
    <section className="about-section p-4">
      <h2 className="text-center mb-4">About Me</h2>

      <p className="about-intro text-center">
        Hello! I’m Shivshankar, a passionate and self-motivated fresher ready to
        kickstart my career in the tech world. I love turning ideas into reality
        through clean, efficient, and creative code.I am frontend developer focused 
        on clean, scalable, and user-friendly interfaces using React and other tools. 
        Recently I'm persuing Master in Fullstack Webdevlopment with Java and also 
        I'm persuing my Bachelor degree. I'm a final year student at S.B.Patil collage 
        of Engineering.
      </p>

      <div className="row mt-5">
        {/* Card 1 */}
        <div className="col-md-4 mb-4">
          <div className="about-card">
            <div className="about-card-inner">
              <div className="about-card-front">
                <h5>Web Development</h5>
              </div>
              <div className="about-card-back">
                <p>
                  Skilled in HTML, CSS, JavaScript,React.js and Bootstrap for building
                  responsive and dynamic websites. Currently exploring SQL
                  for store, manage, and retrieve data from databases.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4 mb-4">
          <div className="about-card">
            <div className="about-card-inner">
              <div className="about-card-front">
                <h5>Programming</h5>
              </div>
              <div className="about-card-back">
                <p>
                  Strong foundation in Java.a powerful 
                  and object-oriented programming language used 
                  for building secure and scalable applications.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4 mb-4">
          <div className="about-card">
            <div className="about-card-inner">
              <div className="about-card-front">
                <h5>Learning & Growth</h5>
              </div>
              <div className="about-card-back">
                <p>
                  Always curious and eager to learn new technologies. Currently
                  exploring Jupyter basics, GitHub collaboration, and
                  full-stack development.
                </p>
              </div>
            </div>
          </div>
        </div>

         {/* Card 4 */}
        <div className="col-md-4 mb-4">
          <div className="about-card">
            <div className="about-card-inner">
              <div className="about-card-front">
                <h5>MATLAB</h5>
              </div>
              <div className="about-card-back">
                <p>
                  Skilled in MATLAB and Simulink for modeling,
                   simulation, and analysis of electrical systems.
                    Able to perform signal processing, data analysis,
                     and algorithm implementation for engineering problem-solving.
                </p>
              </div>
            </div>
          </div>
        </div>
      
        {/* Card 5 */}
        <div className="col-md-4 mb-4">
          <div className="about-card">
            <div className="about-card-inner">
              <div className="about-card-front">
                <h5>Teamwork & Communication</h5>
              </div>
              <div className="about-card-back">
                <p>
                  Comfortable working in a team environment and sharing ideas
                  effectively. Believe in collaboration for better results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;