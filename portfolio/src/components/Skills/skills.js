import React from 'react';
import './skills.css';
import WebDesign from '../../assets/website-design.png';
import MLLearning from '../../assets/ml-learning.png';
import Programming from '../../assets/programming.png';

const Skills = () => {
    return (
        <section id='skills'>
            <span className="skillTitle">What I Do</span>
            <span className="skillDesc">
                I am Amey Mali, a passionate technology enthusiast with a keen interest in Web Designing, Machine Learning, and Programming. I focus on creating impactful solutions by combining my technical knowledge and creativity. Below are some of my core areas of expertise:
            </span>
            <div className="skillBars">
                <div className="skillBar">
                    <img src={WebDesign} alt="WebDesign" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Web Design</h2>
                        <p>I create responsive and visually appealing websites using HTML, CSS, JavaScript, and frameworks like React. I ensure user-centric designs with seamless functionality.</p>
                    </div>
                </div>
                <div className="skillBar">
                    <img src={MLLearning} alt="Machine Learning" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Machine Learning</h2>
                        <p>I build and train machine learning models for tasks like image classification and prediction using libraries such as TensorFlow and PyTorch. My work focuses on solving real-world problems effectively.</p>
                    </div>
                </div>
                <div className="skillBar">
                    <img src={Programming} alt="Programming" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Programming</h2>
                        <p>I am proficient in languages like Python, Java, and C++, which I use to develop efficient algorithms and robust applications. Problem-solving is a key focus of my programming practice.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;
