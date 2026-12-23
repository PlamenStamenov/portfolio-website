import { FiDownload, FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import ContactForm from './components/ContactForm';
import { clientSites, contact, education, experience, projects, skills } from './content';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const Shot = ({ name }) => <img src={`./assets/work/${name}.jpg`} alt="" width="1000" height="625" loading="lazy" />;

export default function App() {
    return (
        <>
            <a className="skip" href="#projects">
                Skip to projects
            </a>

            <header className="hero">
                <nav aria-label="Page sections">
                    <a href="#projects">Projects</a>
                    <a href="#experience">Experience</a>
                    <a href="#contact">Contact</a>
                </nav>
                <div className="intro">
                    <h1>Plamen Stamenov</h1>
                    <p className="lead">
                        Front-end developer in Sofia. I build clear, dependable websites with React, and have almost five
                        years of experience in the online betting industry, at DraftKings.
                    </p>
                    <div className="links">
                        <a className="button" href={contact.cv} download>
                            <FiDownload aria-hidden="true" /> Download CV
                        </a>
                        <a href={contact.github} {...external}>
                            <FiGithub aria-hidden="true" /> GitHub
                        </a>
                        <a href={contact.linkedin} {...external}>
                            <FiLinkedin aria-hidden="true" /> LinkedIn
                        </a>
                    </div>
                </div>
                <img className="portrait" src="./assets/portrait.jpg" alt="Plamen Stamenov smiling outdoors" />
            </header>

            <main>
                <section id="projects">
                    <h2>Projects</h2>
                    <ul className="projects">
                        {projects.map(({ name, image, link, tech, text }) => (
                            <li key={name}>
                                <Shot name={image} />
                                <h3>
                                    <a href={link} {...external}>
                                        {name}
                                    </a>
                                </h3>
                                <p>{text}</p>
                                <p className="muted">{tech}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="tinted">
                    <h2>Websites for businesses</h2>
                    <ul className="clients">
                        {clientSites.map(({ name, image, link, text }) => (
                            <li key={name}>
                                <Shot name={image} />
                                <h3>
                                    <a href={link} {...external}>
                                        {name}
                                    </a>
                                </h3>
                                <p className="muted">{text}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section id="experience" className="columns">
                    <div>
                        <h2>Experience</h2>
                        <ol className="jobs">
                            {experience.map(({ dates, role, company, points }) => (
                                <li key={company}>
                                    <p className="muted">{dates}</p>
                                    <div>
                                        <h3>
                                            {role}, {company}
                                        </h3>
                                        <ul>
                                            {points.map((point) => (
                                                <li key={point}>{point}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div>
                        <h2>Skills</h2>
                        {skills.map(({ title, items }) => (
                            <div key={title} className="skill">
                                <h3>{title}</h3>
                                <p>{items.join(', ')}</p>
                            </div>
                        ))}
                        <h2 className="second">Education</h2>
                        {education.map(({ dates, name, place }) => (
                            <div key={name} className="skill">
                                <h3>{name}</h3>
                                <p>{place}</p>
                                <p className="muted">{dates}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="contact" className="contact columns">
                    <div>
                        <h2>Contact</h2>
                        <p>I am fluent in English. Send a message here, or email me directly.</p>
                        <a href={`mailto:${contact.email}`}>
                            <FiMail aria-hidden="true" /> {contact.email}
                        </a>
                        <br />
                        <a href={`tel:${contact.phone.replaceAll(' ', '')}`}>
                            <FiPhone aria-hidden="true" /> {contact.phone}
                        </a>
                        <p className="about">
                            {contact.location}
                            <br />
                            Born {contact.birthday}
                        </p>
                    </div>
                    <ContactForm />
                </section>
            </main>
        </>
    );
}
