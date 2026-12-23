// All text on the site lives here, so it can be updated without touching the components.
const github = 'https://github.com/PlamenStamenov';

export const contact = {
    email: 'plamen.stamenov.89@gmail.com',
    phone: '+359 883 361 570',
    birthday: '18 June 1989',
    location: 'Sofia, Bulgaria',
    linkedin: 'https://www.linkedin.com/in/plamen-stamenov-256b71150/',
    github,
    cv: './assets/Plamen_Stamenov_CV.docx',
};

export const projects = [
    { name: 'Huebox', image: 'huebox', link: `${github}/product-page`, tech: 'React, Sass', text: 'A demo shop with colour filters, search, sizes and a cart that is kept between visits.' },
    { name: 'Football leagues', image: 'football', link: `${github}/sports-leagues-spa`, tech: 'React, TypeScript', text: 'Live tables, fixtures and badge history for ten leagues. Each section loads and retries by itself.' },
    { name: 'IP lookup', image: 'ip-lookup', link: `${github}/ip-address-tracker`, tech: 'React, Leaflet', text: 'Finds the location and network of an address or domain and shows it on a map.' },
    { name: 'Password generator', image: 'password', link: `${github}/password-generator`, tech: 'React, Web Crypto', text: 'Strong passwords made in the browser with a secure random source.' },
    { name: 'Short links', image: 'short-links', link: `${github}/url-shortening-app`, tech: 'React', text: 'Shortens web addresses and keeps a list of your links.' },
    { name: 'Calculator', image: 'calculator', link: `${github}/calculator-app`, tech: 'React', text: 'Three themes and full keyboard control.' },
];

export const clientSites = [
    { name: '411.bg', image: '411', link: 'https://www.411.bg/', text: 'Home repair services, built with WordPress' },
    { name: 'klyuchar.org', image: 'klyuchar', link: 'https://www.klyuchar.org/', text: 'Locksmith, built with WordPress' },
    { name: 'klucharsofia.com', image: 'geo-milev', link: 'https://klucharsofia.com/', text: 'Locksmith, built with OpenCart' },
    { name: 'автоключар.com', image: 'mladost', link: 'https://xn--80aaf6afqrl2c1d.com/', text: 'Car locksmith, built with OpenCart' },
];

export const skills = [
    { title: 'Every day', items: ['HTML', 'CSS and Sass', 'JavaScript', 'React'] },
    { title: 'Also work with', items: ['TypeScript', 'Git', 'Node.js', 'WordPress', 'OpenCart'] },
];

export const experience = [
    {
        dates: 'Nov 2018 to Mar 2023',
        role: 'Lead web content manager',
        company: 'DraftKings Inc',
        points: [
            'Resolved front-end issues and incidents',
            'Built front-end customisations with HTML, CSS and JavaScript',
            'Trained company clients to use the content system, and helped new team members get started',
            'Led improvements to how the team manages web content',
        ],
    },
    {
        dates: 'Nov 2017 to Oct 2018',
        role: 'Web developer',
        company: 'SOS Locksmith Ltd',
        points: ['Built websites from a technical brief', 'Maintained and updated them, including search optimisation'],
    },
    {
        dates: 'Aug 2016 to Oct 2018',
        role: 'Web administrator',
        company: 'Modo Ltd',
        points: ['Designed and built websites', 'Designed logos and icons'],
    },
    {
        dates: 'Jan 2014 to Jul 2016',
        role: 'Web developer',
        company: 'Freelance',
        points: ['Built and maintained websites for different clients'],
    },
];

export const education = [
    { dates: '2023', name: 'React JS', place: 'SoftUni' },
    { dates: '2023', name: 'HTML and CSS', place: 'SoftUni' },
    { dates: '2015', name: 'JavaScript', place: 'IT Talents Academy' },
    { dates: '2011 to 2012', name: 'Fundamentals of C#', place: 'Telerik Academy' },
    { dates: '2010 to 2014', name: 'Computer technologies in engineering', place: 'University of Mining and Geology, Sofia' },
];
