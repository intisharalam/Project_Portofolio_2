import styles from "../styles/home.module.scss"
import Image from "next/image";
import PFP from "/public/PFP.jpg";
import HelloWorld from "/public/helloWorld.jpg"
import EERover from "/public/EERover.jpg"
import ConFPS from "/public/ConFPS/ConFPS.png"
import PowerGrid from "/public/PowerGrid/hardware_test.jpg"
import TradingBot from "/public/TradingBot/Backtesting.png"
import RadioController from "/public/RadioCtrl.jpg"
import { useRef } from 'react';


export default function Home() {
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.querySelector(`.${styles.card}`).offsetWidth;
      carouselRef.current.scrollBy({
        left: direction * (cardWidth + 16), // +16 = gap between cards (adjust if needed)
        behavior: 'smooth',
      });
    }
  };
  return (
    <>
      <div className={styles.welcomeSect}>
        <div className={`${styles.container} ${styles.sectionB}`}>

          <div className={styles.welcomeIntro}>
            <h2>
              4<sup className={styles.sup}>th</sup> Year EEE Student
            </h2>

            <p>
              I'm <strong>Intishar Alam Misbahul</strong> — an electronics enthusiast who enjoys
              building and experimenting with hardware.
            </p>

            <p>Final-year EEE student at Imperial College London.</p>

            <div className={styles.social_links}>
              <a href="https://wa.me/447928189195" aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>

              <a href="https://www.instagram.com/misbahulintishar.inti/" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>

              <a href="https://linkedin.com/in/intisharalam" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>

              <a href="/CV_General.pdf" aria-label="Download CV" target="_blank" rel="noopener noreferrer">
                <strong>CV</strong>
              </a>
            </div>
          </div>

          <div className={styles.imgContainer}>
            <Image
              className={styles.logoImg}
              src={PFP}
              alt="Portrait of Intishar Alam Misbahul"
              priority
            />
          </div>

        </div>
      </div>

      <div className={styles.aboutMeSect} id="about">
        <div className={`${styles.container} ${styles.sectionW}`}>

          <div className={styles.imgContainer}>
            <Image
              className={styles.logoImg}
              src={HelloWorld}
              alt="Illustration of Intishar Alam Misbahul"
              priority
            />
          </div>

          <div className={styles.aboutMe}>
            <h1>About Me</h1>
            <h2>Engineering Student & Hardware Enthusiast 🎓</h2>
            <p>
              I am a 4th-year Electrical and Electronic Engineering student at Imperial College London,
              specialising in hands-on hardware design and embedded systems. My expertise includes PCB design
              (KiCAD, Altium, EasyEDA), digital design with Verilog, and programming for embedded applications
              in Python and C++. I also develop 3D models in Fusion 360 for custom hardware projects.
            </p>
            <p>
              Over the years, I’ve built electronics projects, integrated software and hardware, and explored
              digital systems, all while honing practical skills in circuit design, prototyping, and testing.
              I aim to combine these abilities to create innovative, real-world solutions.
            </p>
          </div>

        </div>
      </div>



      <div className={styles.projectSect} id="projectCarousel">
        <div className={`${styles.container} ${styles.sectionB}`}>
          <div className={styles.sectHeading}>
            <h1>Top Projects</h1>
            <h2>Each project is a unique learning experience</h2>
          </div>

          <div className={styles.carouselContainer}>
            <button className={styles.arrowLeft} onClick={() => scrollCarousel(-1)}>◀</button>

            <div className={styles.cardsWrapper} ref={carouselRef}>
              {/* Smart Grid System */}
              <div className={styles.card}>
                <div className={styles.imgCard}>
                  <Image src={PowerGrid} alt="Smart Grid System" />
                </div>
                <div className={styles.projText}>
                  <h1>Smart Grid System - 2<sup>nd</sup> Yr</h1>
                  <p>
                    As part of the Smart Power Grid Project at Imperial College London, I collaborated with my team to develop an innovative solar energy system.
                    I utilized my CAD skills to design the hardware and played a key role in characterizing the photovoltaic array and Battery Management System, achieving a 25% increase in efficiency.
                    Our project demonstrated our ability to apply theoretical knowledge to practical applications in energy management.
                  </p>
                  <div className={styles.skills}>
                    <h4>Embedded Systems</h4>
                    <h4>Python</h4>
                    <h4>Web Design</h4>
                  </div>
                </div>
              </div>

              {/* EERover */}
              <div className={styles.card}>
                <div className={styles.imgCard}>
                  <Image src={EERover} alt="EERover Rover" />
                </div>
                <div className={styles.projText}>
                  <h1>EERover - 1<sup>st</sup> Yr</h1>
                  <p>
                    A rover controlled via a self-hosted webpage. I designed the chassis, sensor arm, and created the web server and interface.
                  </p>
                  <div className={styles.skills}>
                    <h4>Fusion 360</h4>
                    <h4>Arduino</h4>
                    <h4>Front-End</h4>
                  </div>
                </div>
              </div>

              {/* Stock Market Prediction Model */}
              <div className={styles.card}>
                <div className={styles.imgCard}>
                  <Image src={TradingBot} alt="Stock Market Prediction Model" />
                </div>
                <div className={styles.projText}>
                  <h1>Stock Market Prediction Model</h1>
                  <p>
                    This personal project involved developing a machine learning model to predict stock market movements.
                    I used Python along with technical indicators like SMA, RSI, and ADX, and implemented Bagging SVM and Voting Classifier algorithms to achieve an 83% prediction accuracy.
                    Over a simulated three-year period, the model yielded a 159% return, demonstrating the effectiveness of the chosen approach.
                  </p>
                  <div className={styles.skills}>
                    <h4>Python</h4>
                    <h4>Machine Learning</h4>
                    <h4>Data Analysis</h4>
                  </div>
                </div>
              </div>

              {/* Console FPS Game */}
              <div className={styles.card}>
                <div className={styles.imgCard}>
                  <Image src={ConFPS} alt="Console FPS Game Screenshot" />
                </div>
                <div className={styles.projText}>
                  <h1>Console FPS Game Development</h1>
                  <p>
                    For my personal project, I developed a console-based FPS game using C++ that features real-time player movement and collision detection.
                    I implemented raycasting techniques to create a 3D simulation, enhancing the gaming experience with optimized performance.
                    This project allowed me to deepen my understanding of game mechanics and improve my skills in C++ programming.
                  </p>
                  <div className={styles.skills}>
                    <h4>Real-time Processing</h4>
                    <h4>C++</h4>
                  </div>
                </div>
              </div>

              {/* Arduino & nRF24 Radio Controller */}
              <div className={styles.card}>
                <div className={styles.imgCard}>
                  <Image src={RadioController} alt="Arduino & nRF24 Radio Controller" />
                </div>
                <div className={styles.projText}>
                  <h1>Arduino & nRF24 Radio Controller</h1>
                  <p>
                    In this project I used Arduino Nano and nRF24L01 module to make a radio transmitter.
                    The Arduino Nano takes in digital and analog inputs components on board and packages them in a
                    data structure that is sent to a receiver that decodes it and uses it as needed. What made this
                    different from my other projects is the use of PCB which I designed using CircuitMaker 2 (Altium).
                  </p>
                  <div className={styles.skills}>
                    <h4>Arduino</h4>
                    <h4>Soldering</h4>
                    <h4>Altium CircuitMaker 2</h4>
                  </div>
                </div>
              </div>
            </div>

            <button className={styles.arrowRight} onClick={() => scrollCarousel(1)}>▶</button>
          </div>

          {/* <div className={styles.projGallLink}>
            <button>
              <a href="/projGallery"> 👉 Click here to see my Portfolio 👈 </a>
            </button>
          </div> */}
        </div>
      </div>


      {/* <div className={`${styles.projectSect}`}>
        <div className={`${styles.container} ${styles.sectionB}`}>

          <div className={`${styles.sectHeading}`}>
            <h1>
              Top Projects
            </h1>
            <h2>
              Each project is a unique learning experience
            </h2>
          </div>

          <div className={`${styles.card} ${styles.projCard}`}>
            <div className={styles.projText}>
              <h1>
                Smart Grid System - 2<sup>nd</sup> Yr
              </h1>
              <p> As part of the Smart Power Grid Project at Imperial College London, I collaborated with my team to develop an innovative solar energy system.
                I utilized my CAD skills to design the hardware and played a key role in characterizing the photovoltaic array and Battery Management System, achieving a 25% increase in efficiency.
                Our project demonstrated our ability to apply theoretical knowledge to practical applications in energy management. </p>
              <div className={styles.skills}>
                <h4>Embedded Systems</h4>
                <h4>Python</h4>
                <h4>Web Design</h4>
              </div>
            </div>

            <div className={`${styles.imgCard}`}>
              <Image
                src={PowerGrid}
                alt=""
              >
              </Image>
            </div>
          </div>


          <div className={`${styles.card} ${styles.projCard}`}>
            <div className={`${styles.imgCard}`}>
              <Image
                src={EERover}
                alt=""
              >
              </Image>
            </div>

            <div className={styles.projText}>
              <h1>
                EERover - 1<sup>st</sup> Yr
              </h1>
              <p>
                EERover is a project I did in a team at the end of my 1st-Year.
                The rover was designed to be controlled using a self-hosted web page.
                I was incharge of designing the chassis body, the arm (hosted sensors)
                and creating and designing the web server and the web page.
              </p>
              <div className={styles.skills}>
                <h4>Front-End</h4>
                <h4>Fusion 360</h4>
                <h4>Arduino</h4>
              </div>
            </div>
          </div>


          <div className={`${styles.card} ${styles.projCard}`}>
            <div className={styles.projText}>
              <h1>
                Stock Market Prediction Model
              </h1>
              <p>
                This personal project involved developing a machine learning model to predict stock market movements.
                I used Python along with technical indicators like SMA, RSI, and ADX, and implemented Bagging SVM and Voting Classifier algorithms to achieve an 83% prediction accuracy.
                <br></br>
                Over a simulated three-year period, the model yielded a 159% return, demonstrating the effectiveness of the chosen approach.
              </p>
              <div className={styles.skills}>
                <h4>Python</h4>
                <h4>Machine Learning</h4>
                <h4>Data Analysis</h4>
              </div>
            </div>

            <div className={`${styles.imgCard}`}>
              <Image
                src={TradingBot}
                alt="Stock Market Prediction Model"
              >
              </Image>
            </div>
          </div>


          <div className={`${styles.card} ${styles.projCard}`}>


            <div className={`${styles.imgCard}`}>
              <Image
                src={ConFPS} // Replace with the image related to your FPS game
                alt="Console FPS Game Screenshot"
              >
              </Image>
            </div>

            <div className={styles.projText}>
              <h1>
                Console FPS Game Development
              </h1>
              <p>
                For my personal project, I developed a console-based FPS game using C++ that features real-time player movement and collision detection.
                I implemented raycasting techniques to create a 3D simulation, enhancing the gaming experience with optimized performance.
                <br></br>
                This project allowed me to deepen my understanding of game mechanics and improve my skills in C++ programming.
              </p>
              <div className={styles.skills}>
                <h4>Real-time Processing</h4>
                <h4>C++</h4>
              </div>
            </div>
          </div>


          <div className={`${styles.card} ${styles.projCard}`}>
            <div className={styles.projText}>
              <h1>
                Arduino & nRF24 Radio Controller
              </h1>
              <p>
                In this project I used Arduino Nano and nRF24L01 module to make a radio transmitter.
                The Arduino Nano takes in digital and analog inputs components on board and packages them in a
                data structure that is sent to receiver that decodes it and uses it as needed. What made this
                different from my other projects is the use of PCB which I designed using CircuitMaker 2 (Altium).
              </p>
              <div className={styles.skills}>
                <h4>Arduino</h4>
                <h4>Soldering</h4>
                <h4>Altium CircuitMaker 2</h4>
              </div>
            </div>

            <div className={`${styles.imgCard}`}>
              <Image
                src={RadioController}
                alt="Coming Soon"
              >
              </Image>
            </div>

          </div>

          <div className={styles.projGallLink}>
            <button><a href="/projGallery"> 👉 Click here to see my Portfolio 👈 </a></button>
          </div>

        </div>
      </div> */}

      <div className={`${styles.contactSect}`} id="contact">
        <div className={`${styles.container} ${styles.sectionW}`}>
          <div className={styles.contactTitle}>
            <h3>Contact</h3>
            <h1>Get in touch!👇</h1>
          </div>

          <div className={styles.contactInfo}>
            <div className={styles.item}>
              <i className="material-icons">map</i>
              <div>
                <h2>Location</h2>
                <h3>London, UK</h3>
              </div>
            </div>

            <div className={styles.item}>
              <i className="material-icons">local_post_office</i>
              <div>
                <h2>Email</h2>
                <h3>
                  <a href="mailto:intisharalam@outlook.com">
                    intisharalam@outlook.com
                  </a>
                </h3>
              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  )
}
