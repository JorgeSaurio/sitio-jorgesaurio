// All site content lives here. Edit this file to update the site.

export const profile = {
  name: 'Jorge Soto Retamal',
  role: 'Computer engineering student · Python developer, data and BI',
  location: 'Santiago, Chile',
  summary: [
    'Fourth-semester Computer Engineering student at Duoc UC with over three years of experience as an IT consultant: web development with Python and Flask, SQL Server, Power BI, RPA automation with UiPath, and process management on projects for the energy, mining and local business sectors.',
    'Third place at the Huawei ICT Competition 2025-2026 (Computing Track, Shenzhen, China). I am looking for a junior role in software development, data or BI.',
  ],
}

export const experience = [
  {
    role: 'IT Consultant',
    org: 'Nexper Ltda.',
    period: '09/2023 to present',
    projects: [
      {
        name: 'Data management web system (independent client)',
        period: '11/2023 to present',
        points: [
          'Designed and built a modular web system in Python (Flask) and SQL Server that replaced manual, spreadsheet-based processes.',
          'Built dashboards and reports in Excel and Power BI to support the client’s decision making.',
          'Managed the application’s SQL Server database, looking after its integrity, performance and availability.',
          'Containerized the development environment and system modules with Docker to simplify deployment.',
        ],
      },
      {
        name: 'Data and automation, AES Andes (through CEDRÓN)',
        period: '09/2023 to 09/2024',
        points: [
          'Operated and monitored the production data pipeline that processed large volumes of energy records, balances and marginal costs from Chile’s National Electric Coordinator (CEN).',
          'Monitored UiPath RPA workflows integrated with Azure Blob Storage, SQL Server, and Excel and Power BI reports.',
        ],
      },
    ],
  },
  {
    role: 'IT Consultant and Process Analyst',
    org: 'ICV, mining sector (independent consulting)',
    period: '02/2025 to 05/2026',
    points: [
      'Modeled industrial processes in BPMN 2.0, analyzing current workflows to propose efficiency improvements and prepare them for digitalization.',
      'Built RACI matrices in Excel to define responsibilities within the modeled workflows.',
    ],
  },
  {
    role: 'Customer service and management, hospitality',
    org: 'Various employers',
    period: '2009 to 2022',
    points: [
      'Progressive roles (waiter, cashier, customer service, store management), focused on staff training and campaigns to increase sales.',
    ],
  },
]

export const skills = [
  { group: 'Languages', items: 'Python, Java, SQL, PL/SQL, JavaScript, Kotlin' },
  {
    group: 'Backend and APIs',
    items: 'Flask, Spring Boot, JPA/Hibernate, microservices, REST APIs (Swagger/OpenAPI)',
  },
  { group: 'Web', items: 'HTML5, CSS3, Bootstrap, React' },
  { group: 'Databases and BI', items: 'SQL Server, Oracle, MySQL, Power BI, Excel' },
  {
    group: 'Automation and cloud',
    items: 'UiPath (RPA), Azure Blob Storage, AWS EC2, Docker, Linux',
  },
  { group: 'Processes', items: 'BPMN 2.0, RACI matrices' },
  { group: 'Tools', items: 'Git, GitHub' },
]

export const education = [
  {
    title: 'Computer Engineering',
    org: 'Duoc UC',
    period: '2025 to present',
    detail: 'Currently in the fourth semester. Applying for the intermediate degree of Programmer Analyst.',
  },
  {
    title: 'Electrical Engineering (Execution Engineering program)',
    org: 'Universidad de Santiago de Chile',
    period: '2024',
    detail: 'Coursework in basic sciences and engineering fundamentals.',
  },
  {
    title: 'Web development and databases',
    org: 'SENCE course',
    detail: 'Verification code 3E557FDC-3A9E-42CF-AF8C-3F121AF4127C',
  },
  {
    title: 'Advanced Excel',
    org: 'SENCE course',
    detail: 'Verification code A51C0529-F332-4F16-BA50-4165BE1AC242',
  },
]

export const recognition = [
  {
    title: 'Third place, Huawei ICT Competition 2025-2026, Computing Track',
    detail:
      'Shenzhen, China, June 2026. International ICT competition where I solved challenges on Linux-based operating systems, databases, and migrating systems from x86 to ARM.',
  },
]

export const languages = 'Spanish: native · English: intermediate'

export const contact = {
  email: 'jorge.sretamal@gmail.com',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jorge-soto-retamal' },
    { label: 'GitHub', url: 'https://github.com/JorgeSaurio' },
  ],
}

// Photography. Put image files in public/photos/ and set `src` to '/photos/file-name.jpg'.
// Entries with `src: null` show an empty frame.
// `width` and `height` are the image's real pixel size; they keep the layout from jumping while it loads.
export const photos = [
  { src: null, alt: '', caption: '', width: 1200, height: 1500 },
  { src: null, alt: '', caption: '', width: 1200, height: 1500 },
  { src: null, alt: '', caption: '', width: 1200, height: 1500 },
  { src: null, alt: '', caption: '', width: 1200, height: 1500 },
  { src: null, alt: '', caption: '', width: 1200, height: 1500 },
  { src: null, alt: '', caption: '', width: 1200, height: 1500 },
]
