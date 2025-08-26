import { useState } from "react";
import './Project.css';

const projects = [
    {
        id: 1,
        title: "Medical Image Analysis - Brain Tumor Detection",
        description: "A deep learning and machine learning project for brain tumor detection using Keras, OpenCV, and Flask. Includes multiple models like CNN, KNN, Naive Bayes, and Decision Tree to evaluate performance with medical datasets.",
        image: "brain tumor.webp",
        link: "https://github.com/vikashkumar-20/Medical-Image-Analysis"
    },
    {
        id: 2,
        title: "Pokémon Explorer App",
        description: "A React-based web application that fetches live data from the PokéAPI. Users can browse through a collection of Pokémon, view their details, and search for specific ones in real-time.",
        image: "pokemon.png",
        link: "https://pokemon-api-murex-mu.vercel.app/"
    },
    {
        id: 3,
        title: "TO DO Manager App",
        description: "A React Router-based application to create, view, and manage tasks with unique URLs.",
        image: "todo.jpg",
        link: "https://paste-app-six-gamma.vercel.app/"
    },
    {
        id: 4,
        title: "Dad Jokes App",
        description: "A fun web app that fetches random dad jokes from the icanhazdadjoke API.",
        image: "joke.jpg",
        link: "https://dad-jokes-vert-nu.vercel.app/"
    },
    {
        id: 5,
        title: "Weather Application",
        description: "A weather app built with HTML, CSS, and JavaScript that uses the OpenWeather API to fetch real-time weather data.",
        image: "weather.jpeg",
        link: "https://weather-app2-0-sepia.vercel.app/"
    },
    {
        id: 6,
        title: "LeetMetric - LeetCode Stats Tracker",
        description: "A web app that fetches real-time LeetCode user statistics using the GraphQL API.",
        image: "leetcode.jpeg",
        link: "https://leet-matric-red.vercel.app/"
    },
    {
        id: 7,
        title: "Counter App",
        description: "A simple counter app built with HTML, CSS, and JavaScript.",
        image: "counte.webp",
        link: "https://counter-app-beta-liard.vercel.app"
    },
    {
        id: 8,
        title: "Event Delegation App",
        description: "An interactive app that demonstrates event delegation in JavaScript.",
        image: "event.png",
        link: "https://event-delegation-delta.vercel.app/"
    },
    {
        id: 9,
        title: "Stopwatch Application",
        description: "A stopwatch app built with HTML, CSS, and JavaScript.",
        image: "counte.webp",
        link: "https://stop-watch-brown-rho.vercel.app/"
    },
    {
        id: 10,
        title: "Digital Clock",
        description: "A real-time digital clock app using JavaScript's Date object.",
        image: "clock.jpg",
        link: "https://clock-pink-eight.vercel.app/"
    },
    {
        id: 11,
        title: "Color Gradient Generator",
        description: "A gradient background generator with random colors and CSS code copy.",
        image: "gradient.jpeg",
        link: "https://color-gradient-mu.vercel.app/"
    },
];

export function Project() {
    const [showAll, setShowAll] = useState(false);

    // Show only 5 projects if showAll is false
    const visibleProjects = showAll ? projects : projects.slice(0, 5);

    return (
        <div id="project" className="project-container">
            <h2 className="project-container-header">Projects</h2>

            <div className="project-grid">
                {visibleProjects.map((project) => (
                    <div className="project-card" key={project.id}>
                        <div className="project-image">
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                                <img src={project.image} alt={project.title} className="project-img" />
                            </a>
                        </div>
                        <div className="project-text">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className='viewMore-Project'>
                <button onClick={() => setShowAll(!showAll)}>
                    {showAll ? "View Less" : "View More"}
                </button>
            </div>
        </div>
    );
}
