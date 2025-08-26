import './Experience.css'

const exp = [
    {
        CompanyName: "Finance Buddy's",
        Role: "TeleCaller",
        Duration: "Dec 2021 – Feb 2022",
        Description: "Handled customer calls, explained financial products, and assisted clients with queries to improve customer satisfaction and sales conversions."
    },
    {
        CompanyName: "Techbeliever Technology Pvt. Ltd.",
        Role: "Operation Executive",
        Duration: "Feb 2022 – Aug 2023",
        Description: [
            "Worked on building responsive web applications using React, integrated REST APIs, and optimized UI performance.",
            "Resolved user queries related to payment issues and maintained the payment gateway, ensuring secure and seamless transaction processing.",
            "Provided support for new features, enhancing user experience and adoption, and identified and mitigated fraudulent transactions to safeguard financial transactions.",
            "Created and managed databases efficiently to support seamless data storage and retrieval.",
            "Monitored application performance and conducted batch job analysis to optimize operational efficiency."
        ]
    },
    {
        CompanyName: "Freelancing",
        Role: "Full Stack Developer",
        Duration: "Ongoing",
        Description: "Delivered custom websites and web apps for small businesses using MERN stack, focusing on scalability and performance."
    }
]

export function Experience() {
    return (
        
            <div id="experience" className='exp-container'>
                <h2>Experience</h2>
                {exp.map((item, index) => (
                    <div key={index} className="exp-card">
                        <h3>{item.CompanyName}</h3>
                        <p className="role-duration">
                            <strong>{item.Role}</strong> | {item.Duration}
                        </p>
                        <ul>
                            {Array.isArray(item.Description) ? (
                                item.Description.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))
                            ) : (
                                <li>{item.Description}</li>
                            )}
                        </ul>
                    </div>
                ))}
            </div>
        
    )
}