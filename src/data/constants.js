export const Bio = {
  name: "Jef",
  roles: [
    "UI/UX Designer",
    "Front-End Developer",
    "Graphic & Brand Designer",
    "Creative Problem Solver"
  ],
  description: `
  <p>
    I’m a 
    <strong style="color: #00c6ff;">UI/UX Designer</strong>, 
    <strong style="color: #66ff33;">Front-End Developer</strong>, and 
    <strong style="color: #ff6b00;">Graphic & Brand Designer</strong> passionate about creating 
    <strong>intuitive, engaging, and technically solid</strong> digital experiences.
  </p>
  <p>
    I handle the full journey — <strong>IDEA → DESIGN → DEVELOP</strong> — blending creative design with clean, efficient code.
  </p>
  `,
};



// export const skills = [
//   {
//     title: "Design & Branding Tools",
//     skills: [
//       { name: "Adobe Photoshop", image: require("../images/Adobe-Photoshop.png") },
//       { name: "Adobe Illustrator", image: require("../images/Illustrator.png") },
//       { name: "Figma", image: require("../images/figma.png") },
//     ],
//   },
//   {
//     title: "Front-End Development",
//     skills: [
//       { name: "React Js", image: require("../images/react.png") },
//       { name: "Next Js", image: require("../images/nextjs.jpg") },
//       { name: "HTML5", image: require("../images/html5.png") },

//     ],
//   },
// ];


// Replace the existing `skills` export in src/data/constants.js with this.
// All images use CDN-hosted icons (Simple Icons via jsdelivr) so it works immediately.
// Swap any `image` value for a local require("../images/...") later if you prefer.

export const skills = [
  {
    title: "Design & Branding",
    skills: [
      { name: "Figma", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/figma.svg" },
      { name: "Adobe Photoshop", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/adobephotoshop.svg" },
      { name: "Adobe Illustrator", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/adobeillustrator.svg" },
      { name: "Adobe After Effects", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/adobeaftereffects.svg" },
      { name: "Adobe Premiere Pro", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/adobepremierepro.svg" },

    ],
  },
  {
    title: "Front-End Development",
    skills: [
      { name: "React Js", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/react.svg" },
      { name: "Next Js", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/nextdotjs.svg" },
      { name: "JavaScript", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/javascript.svg" },
      { name: "HTML5", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/html5.svg" },
      { name: "CSS3", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/css3.svg" },
      { name: "Tailwind CSS", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/tailwindcss.svg" },
    ],
  },
  {
    title: "Tools & Workflow",
    skills: [
      { name: "Git", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/git.svg" },
      { name: "GitHub", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg" },
      { name: "VS Code", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/visualstudiocode.svg" },
      { name: "Styled Components", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/styledcomponents.svg" },
      { name: "Framer Motion", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/framer.svg" },
      { name: "Vercel", image: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/vercel.svg" },
    ],
  },
];




export const experiences = [
  {
    id: 0,
    img: "https://docs.vigilantliving.org/wp-content/uploads/2024/07/finalLogo.png",
    role: "Chief Technical Officer",
    company: "Vigilantliving -> Giga Health LTD ",
    date: "Jan 2021 - Present",
    desc: "Appointed as the Chief Technical Officer at Vigilantliving, a division of Giga Health LTD, since January 2021.Proficiency in HTML, CSS, JavaScript, and Node.js for efficient application development.  Leading hands-on research and development for groundbreaking e-health and wellness tech solutions. Skilled in Development Operations, Docker, and Amazon Web Services (AWS) EC2 for streamlined deployment and management, contributing to our technology-driven startup culture.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "DevOps",
      "Docker",
      "AWS",
      "EC2",
      "JavaScript",
      "Node Js",
    ],
  },
  {
    id: 1,
    img: "https://docs.vigilantliving.org/wp-content/uploads/2024/02/logoWhite-1536x606.png",
    role: "Junior Mobile App Developer",
    company: "Teamwork Homecare services",
    date: "Dec 2023 - Present",
    desc: "Junior Frontend Developer transforming Figma designs into seamless mobile interfaces for optimal user experiences.",
    skills: [
      "Figma",
      "React Native",
      "React js",
      "JavaScript",
      "Tailwind Css",
    ],
  },
  {
    id: 2,
    img: "https://lh3.googleusercontent.com/p/AF1QipP7VmBJs3Ga2Ge5hYOJ7tMv73sI6IC1n-RNZyrD=s680-w680-h510",
    role: "Junior Backend Developer",
    company: "Async Tech",
    date: "December 2020 - Present",
    desc: "Designing and developing APIs, creating and maintaining databases, writing and debugging code working with front-end developers to integrate user-facing elements with server-side logic",
    skills: [
      "ReactJS",
      "Redux",
      "NodeJs",
      "Docker",
      "AWS",
      "EC2",
      "Postgresql",
    ],
  },
  {
    id: 3,
    img: "https://docs.vigilantliving.org/wp-content/uploads/2023/11/log.png",
    role: "Freelancer",
    company: "Self Employed",
    date: "June 2018 - November 2020",
    desc: "Web developer responsible for the full development lifecycle of a website or web application, from designing and developing to testing and debugging.",
    skills: [
      "ReactJS",
      "Redux",
      "NodeJs",
      "Material UI",
      "HTML",
      "CSS",
      "JavaScript",
      "Docker",
      "AWS",
      "MongoDB",
    ],
  },


];

export const education = [
  {
    id: 0,
    img: "https://methodistschool-dankuni.webs.com/NEW%20BADGE.jpg",
    school: "Coursera",
    date: "Apr 2021 - March 2023",
    desc: "I completed a Full-Stack Development with Cloud Technologies course, where I learned how to integrate full-stack applications with cloud computing technologies such as Amazon Web Services (AWS) and Google Cloud Platform (GCP). I built a web application that used AWS to store user data and GCP to serve static content.",
    degree: "CERTIFICATE",
  },
  {
    id: 1,
    img: "https://methodistschool-dankuni.webs.com/NEW%20BADGE.jpg",
    school: "Coursera",
    date: "Mar 2019 - Apr 2021",
    desc: "Pursued a course on Frontend with Django + Postgresql at Coursera, where I learned the fundamentals of front-end development with HTML, CSS, and JavaScript, as well as the basics of Django, a popular Python web framework. I also learned how to use PostgreSQL, a popular relational database management system.",
    degree: "CERTIFICATE",
  },
  {
    id: 2,
    img: "https://media.licdn.com/dms/image/C560BAQE4UC9Z_k3c7A/company-logo_200_200/0/1579422507409?e=1692230400&v=beta&t=HJssPsrwwkAJAsvFiVIYPdM8GzUuuSK5YlATKgLx3Bc",
    school: "Udemy",
    date: "Feb 2016 - Jan 2019",
    desc: "I completed a Beginner to Advanced Web Development course on Udemy, where I learned the fundamentals of web development from HTML and CSS to JavaScript and React. I also had the opportunity to collaborate with a team of experienced developers on exciting projects, which helped me to learn new technologies and build amazing projects.",
    degree: "CERTIFICATE",
  },

];

export const projects = [
  {
    id: 0,
    title: "Creative Flyers, Banners, Posters Showcase",
    description:
      "Explore a selection of flyers, posters, and banners designed to communicate ideas clearly and make a strong visual impact. Each piece combines creativity, layout, typography, and brand style to create designs that are both attractive and effective.",
    image: require("../assest/flyers/Astronaut-poster.webp"),

    images: [
      require("../assest/carousel/c1.png"),
      require("../assest/carousel/c2.png"),
      require("../assest/carousel/c3.png"),
      require("../assest/carousel/c4.jpg"),
      
      require("../assest/flyers/Astronaut-poster.webp"),
      require("../assest/flyers/Relaxed-me.webp"),
      require("../assest/flyers/marketing.webp"),
      require("../assest/flyers/Buyinza-Media-flyer.webp"),
      require("../assest/flyers/Poster.webp"),
      require("../assest/flyers/independence-day.webp"),
      require("../assest/flyers/New-Month.webp"),
      require("../assest/flyers/new-week.webp"),
      require("../assest/flyers/Akagera-Trip-Flyer-A5-v1.webp"),
      require("../assest/flyers/hire-me.webp"),
      require("../assest/flyers/Airtel-flyer.webp"),
      require("../assest/flyers/creative.png"),
      require("../assest/flyers/poster-sofa-repair.jpeg"),
      require("../assest/flyers/Rosehip.webp"),
      require("../assest/flyers/ecoPrint-POSTER.webp"),
      require("../assest/flyers/BlueTech Poster.jpg"),
      require("../assest/flyers/helo August.png"),
      require("../assest/flyers/palm-sunday.webp"),
      require("../assest/flyers/main-wallpaper.png"),
      require("../assest/flyers/linkedin-Banner.webp"),
      require("../assest/flyers/banner-BAR.webp"),
      require("../assest/flyers/Bridal-To-Be-final.webp"),
      require("../assest/flyers/A3_Card.webp"),
      require("../assest/flyers/v-01.webp"),
      require("../assest/flyers/RONALDO.png"),
      require("../assest/flyers/j-POSTER.webp"),
      require("../assest/flyers/Iphone-Poster.webp"),
      require("../assest/flyers/Food-Poster.png"),

    ],


    tags: [
      "FIGMA",
      "PHOTOSHOP",
      "ILLUSTRATOR",
    ],
    category: "graphic design",
    // webapp: "https://hotelsantamaria-arua.com/",
  },


  {
    "id": 1,
    "title": "web Agency UI",
    "description": "This UI showcases a sleek and modern website design for an innovative IT agency. With a focus on clean aesthetics and user-friendly navigation, the design seamlessly adapts to both desktop and mobile screens, ensuring a smooth experience across all devices. The layout highlights the agency's expertise in technology solutions, featuring intuitive sections for services, portfolio, and client engagement. This design is crafted to enhance user interaction and reflect the agency’s cutting-edge approach to digital transformation",
    image: require("../images/projects/web-app.jpg"),
    tags: [
      "FIGMA",
      "PHOTOSHOP",
      "ILLUSTRATOR",
    ],
    "category": "web app"
  },

  {
    id: 2,
    title: "TEAMWORK HOMECARE MOBILE APP",
    description:
      "This UI showcases a sleek and modern mobile app design for Teamwork Homecare, a seamless platform for booking nurses and healthcare professionals. Designed with a user-friendly interface and intuitive navigation, the app ensures effortless access to essential healthcare services.",

    image: require("../images/projects/mobile-app.png"),
    // tags: ["React Native", "Expo", "Sanity", "Nextjs"],
    tags: [
      "FIGMA",
      "PHOTOSHOP",
      "ILLUSTRATOR",
    ],
    category: "android app",
  },

  {
    id: 3,
    title: "SH-Painters Brand Identity",
    description:
      "A complete brand identity project for SH-Painters, covering the full logo design process from concept sketches to final execution. This project includes the brand identity guidelines, the logo development process, and the final logo variations — showing how a painting company's visual identity was built from the ground up to feel professional, trustworthy, and memorable.",
    image: require("../assest/projects/Brand-Identity-SH-Painters.webp"),
    images: [
      require("../assest/projects/Brand-Identity-SH-Painters.webp"),
      require("../assest/projects/LOGO-PROCESS-SH-Painters.webp"),
      require("../assest/projects/LOGOS-SH-Painters.webp"),
    ],
    tags: [
      "FIGMA",
      "PHOTOSHOP",
      "ILLUSTRATOR",
    ],
    category: "graphic design",
  },

  {
    id: 4,
    title: "Jetrix Logo and Brand Identity",
    description:
      "A complete brand identity for Jetrix, an energy drink brand. Includes logo, icon, color system, brand guidelines, packaging design, merch, and outdoor billboard ad mockups — built around a bold lightning icon and Electric Lime color to capture speed and energy.",
    image: require("../assest/jetrix/FUll-Brand-Mockup.webp"),
    images: [
      require("../assest/jetrix/FUll-Brand-Mockup.webp"),
      require("../assest/jetrix/Jetrix-Logo-Braqnd guide-01.png"),
      require("../assest/jetrix/Jetrix-Logo-Braqnd guide-02.png"),
      require("../assest/jetrix/Jetrix-Logo-Braqnd guide-03.png"),
      require("../assest/jetrix/Jetrix-Logo-Braqnd guide-04.png"),
      require("../assest/jetrix/Jetrix-Logo-Braqnd guide-05.png"),
      require("../assest/jetrix/Jetrix-Logo-Braqnd guide-06.png"),
      require("../assest/jetrix/CAN.webp"),
      require("../assest/jetrix/Outdoor-billboard-01.webp"),
      require("../assest/jetrix/Outdoor-billboard-02.webp"),
      require("../assest/jetrix/Outdoor-billboard-03.webp"),
    ],
    tags: [
      "PHOTOSHOP",
      "ILLUSTRATOR",
    ],
    category: "graphic design",
  },

  {
    id: 5,
    title: "Smartcool Ui/UX Design",
    description:
      "A modern and user-friendly UI/UX design created for SmartCool, focused on clean visuals, easy navigation, and a smooth user experience.",
    image: require("../assest/Smartcool-UI-UX.png"),
    images: [
      require("../assest/Smartcool-UI-UX.png"),
      
    ],
    tags: [
      "Figma",
      "ILLUSTRATOR",
    ],
    category: "web app",
  },

 {
  id: 6,
  title: "Jetrix Motion Graphics",
  description: "Motion graphic clips created for the Jetrix energy drink brand — animated logo reveals, product...",
  image: require("../assest/motion/jetrix-thumbnail.png"), // static poster frame — you need this file
  video: require("../assest/motion/jetrix-brand-guide.mp4"), // hover preview
  videos: [
  //   require("../assest/motion/jef-logo-combo.mp4"),
    require("../assest/motion/jetrix-brand-guide.mp4"),
  ],
  tags: ["ILLUSTRATOR, AFTER EFFECTS", "PREMIERE PRO"],
  category: "motion graphic",
},

{
  id: 7,
  title: "Logo & Food Promo Animation",
  description: "A self-initiated motion piece created in After Effects — a logo reveal animation followed by menu item promos (burgers, drinks, fries) with price and title call-outs",
  image: require("../assest/motion/jef-thumbnail.png"), // static poster frame — you need this file
  video: require("../assest/motion/jef-logo-combo.mp4"), // hover preview
  videos: [
  //   require("../assest/motion/jef-logo-combo.mp4"),
    require("../assest/motion/jef-logo-combo.mp4"),
  ],
  tags: ["ILLUSTRATOR, AFTER EFFECTS", "PREMIERE PRO"],
  category: "motion graphic",
},

{
  id: 8,
  title: "Jibu — Motion Graphics Concept",
  description: "Motion graphics concept for Jibu — animated slide-in sequences for products, pricing, and text, created to demonstrate dynamic product presentation",
  image: require("../assest/motion/jibu-thumbnail.png"), // static poster frame — you need this file
  video: require("../assest/motion/jibu-final-clip.mp4"), // hover preview
  videos: [
  //   require("../assest/motion/jef-logo-combo.mp4"),
    require("../assest/motion/jibu-final-clip.mp4"),
  ],
  tags: ["ILLUSTRATOR, AFTER EFFECTS", "PREMIERE PRO"],
  category: "motion graphic",
},

{
  id: 9,
  title: "Logo intro Animation ",
  description: "Motion graphics logo animation for JEF Creative, featuring smooth transitions and dynamic brand movement.",
  image: require("../assest/motion/thumbnail-jef-logo-into.png"), // static poster frame — you need this file
  video: require("../assest/motion/Jef-Logo(Animation).mp4"), // hover preview
  videos: [
  //   require("../assest/motion/jef-logo-combo.mp4"),
    require("../assest/motion/Jef-Logo(Animation).mp4"),
  ],
  tags: ["ILLUSTRATOR, AFTER EFFECTS"],
  category: "motion graphic",
},

{
  id: 10,
  title: "Brand Identity & Motion Design for Velora ",
  description: "A complete brand identity and motion design project, from logo creation and animation to apparel, billboard, tote bag, and cosmetic packaging applications.",
  image: require("../assest/motion/thumbnail-velora.png"), // static poster frame — you need this file
  video: require("../assest/motion/velora_brand.mp4"), // hover preview
  videos: [
  //   require("../assest/motion/jef-logo-combo.mp4"),
    require("../assest/motion/velora_brand.mp4"),
  ],
  tags: ["ILLUSTRATOR, AFTER EFFECTS", "PREMIERE PRO"],
  category: "motion graphic",
},

{
  id: 11,
  title: "Fresh Kyenyanja: Food Motion Showcase.",
  description: "A motion video that showcases the dishes of Fresh Kyenyanja, built to make her food look as fresh and appetising on screen as it is on the plate.",
  image: require("../assest/motion/fk-Thumbnail.png"), // static poster frame — you need this file
  video: require("../assest/motion/final-fk-ig.mp4"), // hover preview
  videos: [
  //   require("../assest/motion/jef-logo-combo.mp4"),
    require("../assest/motion/final-fk-ig.mp4"),
  ],
  tags: ["ILLUSTRATOR, AFTER EFFECTS", "PREMIERE PRO"],
  category: "motion graphic",
},

];

export const mypackages = [
  {
    id: 0,
    title: "Basic",
    image: "https://example.com/basic-package-image.png",
    features: [
      "Custom website design",
      "Responsive design for various devices",
      "Basic content creation assistance",
      "Basic setup of contact form and social media links",
      "Basic SEO optimization",
      "Domain and hosting assistance",
      "Limited post-launch support",
    ],
    category: "Website Development",
    price: "$150",
  },
  {
    id: 1,
    title: "Premium",
    image: "https://example.com/premium-package-image.png",
    features: [
      "All features from the Basic package",
      "Standard SEO optimization",
      "Premium support (24/7 or priority support)",
      "Extended post-launch support",
      "Enhanced security features (firewall, malware scanner, etc.)",
      "Analytics and reporting",
      "Monthly maintaince",
      "Integration with additional marketing tools and platforms",
      "Performance optimization for faster loading times",
      "Additional customization options for design and functionality",
    ],
    category: "Website Development",
    price: "$300",
  },
  {
    id: 2,
    title: "Business",
    image: "https://example.com/business-package-image.png",
    features: [
      "All features from the Premium package",
      "E-commerce integration and support",
      "Advanced e-commerce features (product variations, discounts, coupons, etc.)",
      "Payment gateway integration",
      "Inventory management system",
      "Order management system",
      "Customer relationship management (CRM) integration",
      "Multi-language support",
      "Advanced scalability and flexibility for growing businesses",
      "Dedicated account manager or consultant",
      "Custom development options for unique business needs",
    ],
    category: "Website Development",
    price: "$450",
  },
];

export const socialmedia = [
  {
    title: "Basic Package",
    skills: [
      { name: "Content Creation", image: "path-to-content-creation-icon.png" },
      { name: "Community Management", image: "path-to-community-management-icon.png" },
      // Add more skills as needed
    ],
  },
  {
    title: "Pro Package",
    skills: [
      { name: "Advanced Analytics", image: "path-to-advanced-analytics-icon.png" },
      { name: "Campaign Strategy", image: "path-to-campaign-strategy-icon.png" },
      // Add more skills as needed
    ],
  },
  // Add more packages as needed
];


export const mobilepackages = [
  {
    id: 0,
    title: "Basic",
    image: "https://example.com/basic-package-image.png",
    features: [
      "Up to 5 screens/pages",
      "Basic UI/UX design",
      "Basic features implementation",
      "Single platform (iOS or Android)",
      "Email support",
    ],
    category: "Mobile App Development",
    price: "$410 - $600",
    period: "Estimated 4-6 weeks",

  },
  {
    id: 1,
    title: "Premium",
    image: "https://example.com/premium-package-image.png",
    features: [
      "Up to 10 screens/pages",
      "Custom UI/UX design",
      "Standard features implementation",
      "Cross-platform (iOS and Android)",
      "Email and phone support",
      "Basic analytics integration",
    ],
    category: "Mobile App Development",
    price: "$799 - $1,599 ",
    period: "Estimated 8-12 weeks",

  },
];

export const certificates = [
  {
    id: 0,
    img: "https://methodistschool-dankuni.webs.com/NEW%20BADGE.jpg",
    school: "Coursera",
    date: "Apr 2021 - March 2023",
    desc: "I completed a Full-Stack Development with Cloud Technologies course, where I learned how to integrate full-stack applications with cloud computing technologies such as Amazon Web Services (AWS) and Google Cloud Platform (GCP). I built a web application that used AWS to store user data and GCP to serve static content.",
    degree: "CERTIFICATE",
  },
  {
    id: 1,
    img: "https://methodistschool-dankuni.webs.com/NEW%20BADGE.jpg",
    school: "Coursera",
    date: "Mar 2019 - Apr 2021",
    desc: "Pursued a course on Frontend with Django + Postgresql at Coursera, where I learned the fundamentals of front-end development with HTML, CSS, and JavaScript, as well as the basics of Django, a popular Python web framework. I also learned how to use PostgreSQL, a popular relational database management system.",
    degree: "CERTIFICATE",
  },
  {
    id: 2,
    img: "https://media.licdn.com/dms/image/C560BAQE4UC9Z_k3c7A/company-logo_200_200/0/1579422507409?e=1692230400&v=beta&t=HJssPsrwwkAJAsvFiVIYPdM8GzUuuSK5YlATKgLx3Bc",
    school: "Udemy",
    date: "Feb 2016 - Jan 2019",
    desc: "I completed a Beginner to Advanced Web Development course on Udemy, where I learned the fundamentals of web development from HTML and CSS to JavaScript and React. I also had the opportunity to collaborate with a team of experienced developers on exciting projects, which helped me to learn new technologies and build amazing projects.",
    degree: "CERTIFICATE",
  },

];

export const TimeLineData = [
  { year: 2017, text: "Started my journey" },
  { year: 2018, text: "Worked as a freelance developer" },
  { year: 2019, text: "Founded JavaScript Mastery" },
  { year: 2020, text: "Shared my projects with the world" },
  { year: 2021, text: "Started my own platform" },
];
