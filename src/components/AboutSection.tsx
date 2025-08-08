// src/components/AboutSection.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState('skills'); // Default active tab

  const handleTabClick = (tabName: string) => {
    setActiveTab(tabName);
  };

  return (
    <section className="about-section section" id="about">
      <div className="container">
        <div className="row">
          <div className="section-title">
            <h2 data-heading="main info">About Me</h2>
          </div>
        </div>
        <div className="row">
          <div className="about-info">
            <p><span>Hi! My name is Lanre, I am a Fullstack Software Developer</span> with over 2 years
              professional experience writing building Mobile and Web Applications with clean and easy to
              maintain while also managing launched project. <br /> I’m single and young (in my 20’s), I have an
              educational background in Physics. <br /> I’m based in Lagos, the commercial center of Nigeria,
              but I'm open to working remotely/on-site, freelance/full-time for both local and international
              clients.</p>
            <a href="/cv.docx" className="btn-1 outer-shadow hover-in-shadow">Download CV</a>
            <a href="#contact" className="link-item btn-1 outer-shadow hover-in-shadow" onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}>Hire Me</a>
            {/* <div className="codr"><img src="../pictures/MWL.svg" alt="testimonial"></div> */}
          </div>
        </div>
        {/* About Tabs */}
        <div className="row">
          <div className="about-tab">
            <span
              className={`tab-item outer-shadow ${activeTab === 'skills' ? 'active' : ''}`}
              onClick={() => handleTabClick('skills')}
            >
              Skills
            </span>
            <span
              className={`tab-item ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => handleTabClick('experience')}
            >
              Experience
            </span>
            <span
              className={`tab-item ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => handleTabClick('education')}
            >
              Education
            </span>
            <span
              className={`tab-item ${activeTab === 'achievement' ? 'active' : ''}`}
              onClick={() => handleTabClick('achievement')}
            >
              Achievement
            </span>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'skills' && (
          <div className="skills tab-content active">
            {/* <div className="illustrate"><img src="../pictures/devWork.svg" alt="testimonial"></div> */}
            <div className="row">
              <div className="skill-item">
                <p>HTML</p>
                <div className="progress inner-shadow">
                  <div className="progress-bar" style={{ width: 'calc(50% - 14px)' }}>
                    <span>50%</span>
                  </div>
                </div>
              </div>
              <div className="skill-item">
                <p>JavaScript</p>
                <div className="progress inner-shadow">
                  <div className="progress-bar" style={{ width: 'calc(60% - 14px)' }}>
                    <span>60%</span>
                  </div>
                </div>
              </div>
              <div className="skill-item">
                <p>React</p>
                <div className="progress inner-shadow">
                  <div className="progress-bar" style={{ width: 'calc(70% - 14px)' }}>
                    <span>70%</span>
                  </div>
                </div>
              </div>
              <div className="skill-item">
                <p>React Native</p>
                <div className="progress inner-shadow">
                  <div className="progress-bar" style={{ width: 'calc(60% - 14px)' }}>
                    <span>60%</span>
                  </div>
                </div>
              </div>
              <div className="skill-item">
                <p>Laravel</p>
                <div className="progress inner-shadow">
                  <div className="progress-bar" style={{ width: 'calc(80% - 14px)' }}>
                    <span>80%</span>
                  </div>
                </div>
              </div>
              <div className="skill-item">
                <p>SASS/SCSS</p>
                <div className="progress inner-shadow">
                  <div className="progress-bar" style={{ width: 'calc(60% - 14px)' }}>
                    <span>60%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="experience tab-content active">
            {/* <div className="illustrate"><img src="../pictures/expert.svg" alt="testimonial"></div> */}
            <div className="row">
              <div className="timeline">
                <div className="row">
                  {/* Timeline items will be added here */}
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-briefcase icon"></i>
                      <span>March, 2022 - Present</span>
                      <h3>Full Stack Web Developer</h3>
                      <h4>Tramango, Nigeria</h4>
                      <p>I worked at every stage of the development of Tramango OTA, from brainstorming and project planning to launch, and mainly working on the Backend of the OTA, creating the OTA API and implementing thirdparty APIs like Amadeus, Paystack, etc</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-briefcase icon"></i>
                      <span>Dec., 2021 - Present</span>
                      <h3>Fullstack Web/Mobile Dev.</h3>
                      <h4>Balaga</h4>
                      <p>I led a team to develop Balaga dating app and got involed in every aspect of the development from brainstorming to launching, and mainly contributed in the Mobile App of the project</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-briefcase icon"></i>
                      <span>April, 2021 - July, 2021</span>
                      <h3>Bootcamp Course Educator</h3>
                      <h4>Scholar Nurture</h4>
                      <p>I worked as Frontend Course Coordinator, developed React Roadmap, weekly accessments and projects</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-briefcase icon"></i>
                      <span>July, 2020 - Present</span>
                      <h3>L'Phi Hub Freelancing Fullstack Web/Mobile Dev.</h3>
                      <h4>Al-Faruq, Nigeria. Noir labs, US. GoAhead Homes, UK</h4>
                      <p>I build a complete E-Learning App with payment portal for Al Faruq college in 2020 during the lockdown, worked on the Noir lab's noirportal project, and built GoAhead Homes Web. App.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="education tab-content active">
            {/* <div className="illustrate"><img src="../pictures/Learn.svg" alt="testimonial"></div> */}
            <div className="row">
              <div className="timeline">
                <div className="row">
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-graduation-cap icon"></i>
                      <span>2015 - Present</span>
                      <h3>Self-taught Programming</h3>
                      <h4>Youtube and Internet generally</h4>
                      <p>I first got into coding in 2015 learning Java on Bucky Robert's NewBoston Youtube channel, later acing a Java course in my sophomore year in OAU, then started learning web development with Traversy media and many other youtube channels and got serious in my Tech career in 2020</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-graduation-cap icon"></i>
                      <span>2020 - 2021</span>
                      <h3>Android path, 2020. & Mobile Web, 2021.</h3>
                      <h4>Google Africa Developer Scholarship</h4>
                      <p>I was lucky to be part of the program twice and getting to second stage both times</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-graduation-cap icon"></i>
                      <span>2016 - 2021</span>
                      <h3>BSc. Engineering Physics</h3>
                      <h4>Obafemi Awolowo University, Nigeria</h4>
                      <p>I studied Engineering Physics, a 4 years course, but specialized in theoretical physics, getting trained in Nuclear physics, Astrophysics, Mathematical physics, Material Science, Solidstates, Optics, Relativity, Quantum mechanics, Electromagnetism and Thermodynamics</p>
                      <a href="/cv.docx" className="btn-1 outer-shadow hover-in-shadow">View My Thesis</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievement' && (
          <div className="achievement tab-content active">
            {/* <div className="illustrate"><img src="../pictures/achievement.svg" alt="testimonial"></div> */}
            <div className="row">
              <div className="timeline">
                <div className="row">
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-trophy icon"></i>
                      <span>2020</span>
                      <h3>Certificate of Participation</h3>
                      <h4>#BuildforSDG Challenge 2020 Class of Cohort 2</h4>
                      <p>I got Certificate of Participation for my part in a team of 8 Developer building our Mobile clinic entry</p>
                      <a href="https://storage.cloud.google.com/open-cert.appspot.com/alc/sdg/certs/fb/cohort1/sanniQudusOlanrewaju_cbb5727d-61d1-48c3-a1ad-aea957d699aa.pdf" target="_blank" className="btn-1 outer-shadow hover-in-shadow">View My Cert.</a>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-trophy icon"></i>
                      <span>2020</span>
                      <h3>Certificate of Participation</h3>
                      <h4>Google Africa Developer Scholarship, 2020</h4>
                      <p>I got Certificate of Participation for getting to the second stage of the program</p>
                      <a href="https://adscerts.com/scholar/B4D8202DE3C248E6" target="_blank" className="btn-1 outer-shadow hover-in-shadow">View My Cert.</a>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-trophy icon"></i>
                      <span>2018</span>
                      <h3>Presidential Aspirant</h3>
                      <h4>Department of Physics & Engineering Physics, OAU</h4>
                      <p>I contested to be president of PEPSA (Physics and Engineering Physics Student Association) but came in first runner-up</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-item-inner outer-shadow">
                      <i className="fas fa-trophy icon"></i>
                      <span>2017 - 2018</span>
                      <h3>Computer Coordinator</h3>
                      <h4>Department of Physics & Engineering Physics, OAU</h4>
                      <p>I was elected to be computer coordinator of PEPSA (Physics and Engineering Physics Student Association) in charge of all the computer assests of the Student Association, and I upgraded all our web pressence alongside other projects</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutSection;
