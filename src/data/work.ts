export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  start_date: string;
  end_date: string;
  description: string;
  order: number;
}

export const workExperienceData: WorkExperience[] = [
  {
    id: "1",
    company: "Accenture",
    position: "Senior Frontend Developer and Engineer Lead",
    start_date: "Jun 2016",
    end_date: "Present",
    description: 

  ` 
### Frontend Development

- Developing large Angular applications for different industries ( Insurance, Government ) with multiple teams involved.
- Designed and configured scalable application state management systems to optimize data flow and performance
- Developed complex business logic implementations with focus on code optimization and maintainability
- Utilized NX Monorepo for managing large-scale Angular applications with shared libraries and efficient build processes

### DevOps & Deployment
  - Established CI/CD deployment pipelines and automated build processes using AWS Pipeline and Jenkins
  - Managed application deployments on AWS infrastructure, ensuring high availability and scalability
  - Configured containerization and orchestration using Docker and Kubernetes for streamlined application deployment and management
  - Developed, packaged, and deployed custom Angular libraries for cross-project reusability and standardization

### Leadership & Team Management
  - Led end-to-end frontend application development lifecycle from conception to deployment
  - Managed and mentored small frontend development teams, fostering technical growth and best practices
  - Provided technical guidance and knowledge transfer to junior developers on modern frontend technologies
  - Participated in code reviews to maintain code quality standards and ensure architectural consistency
    `,
    order: 4
  },
  {
    id: "2",
    company: "TNS Slovakia",
    position: "Senior Full Stack Web Developer",
    start_date: "Mar 2011",
    end_date: "May 2016",
    description: `
    
### Application Development
- Designed and developed responsive web-based applications and cross-platform hybrid mobile solutions
- Built innovative tools and platforms to enhance business operations and user experience
- Leveraged cutting-edge frontend technologies including AngularJS, Cordova, and Ionic Framework for scalable application development

### System Administration
- Installed, configured, and maintained Linux-based server environments to support application infrastructure
- Managed system deployments and server configurations for optimal application performance

    `,
    order: 3
  },
  {
    id: "3",
    company: "NetSuccess",
    position: "Full-Stack Web Developer & Quality Assurance",
    start_date: "Oct 2009",
    end_date: "Mar 2011",
    description: `

### Development Responsibilities
- Delivered end-to-end web development solutions encompassing both frontend and backend technologies
- Translated technical proposals and project specifications into fully functional web applications
- Developed responsive, cross-browser compatible interfaces using HTML5, CSS3, and modern JavaScript frameworks
- Implemented and customized Content Management Systems including TYPO3 and Joomla! for diverse client requirements

### Quality Assurance & Testing
- Conducted functional, cross-browser, and responsive design testing to ensure optimal user experience
- Developed and executed test plans, test cases, and automated testing scripts to identify and resolve software defects
- Collaborated with clients to validate technical implementations against project requirements and specifications
    `,
    order: 2
  },
  {
    id: "4",
    company: "IMB",
    position: "Full-Stack Developer & Project Lead",
    start_date: "Aug 2005",
    end_date: "Aug 2009",
    description: `
### Global Project Management
- Led and delivered enterprise-level web development projects across multiple international markets and time zones
- Managed project portfolios with global scope, ensuring consistent quality standards and timely delivery across diverse client requirements

### Client Relationship Management
- Served as primary technical point of contact for enterprise clients, maintaining strong stakeholder relationships
- Provided regular project status updates, technical consultations, and strategic recommendations to C-level executives and project sponsors

### Technical Leadership & Team Coordination
- Managed and mentored a team of 2 developers, providing technical guidance and ensuring adherence to IBM development standards
- Facilitated cross-functional communication between development teams and clients to ensure accurate requirement interpretation and implementation
    `,
    order: 1
  }
];
 