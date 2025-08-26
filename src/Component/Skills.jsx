import './Skills.css';

const techSkills = ["C", "C++","HTML/CSS","ReactJS", "NodeJS", "Mongo", "Express","Python"];
const tools = ["Visual Studio Code", "Jupyter Notebook", "MySQL", "PostgreSQL", "PowerBI"];
const softSkills = ["Commu.", "Presentation", "Time Management", "Team Work"];

export function Skills(){
    return(
        <div id="skills" className='skills-wrapper'>
            <div className='skills-container'>
                <h2>Skills</h2>

                <div className="skills-columns">
                    
                    <div className='skills-column'>
                        <h3>Technical</h3>
                        <ul>
                            {techSkills.map((skill, index) => (
                                <li key={index} className="skill-circle">{skill}</li>
                            ))}
                        </ul>
                    </div>

                    <div className='skills-column'>
                        <h3>Tools</h3>
                        <ul>
                            {tools.map((tool, index) => (
                                <li key={index} className="skill-circle">{tool}</li>
                            ))}
                        </ul>
                    </div>

                    <div className='skills-column'>
                        <h3>Soft Skills</h3>
                        <ul>
                            {softSkills.map((soft, index) => (
                                <li key={index} className="skill-circle">{soft}</li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </div>
    )
}
