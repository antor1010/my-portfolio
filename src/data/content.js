
const profile = {
  name: 'Antor Biswas',
  title: 'Cyber Security Engineer | Software Engineer',
  handle: 'antor',
  host: 'kali',
  // Browser window er chobi. Local file ba Cloudinary URL dutoi cholbe (Admin Panel -> Profile theke-o bodlano jay)
  photo: '/image/profile.jpg',
  // CV: public/cv/ e file rakho ba Admin Panel -> CV tab theke upload koro
  cv: '/cv/Antor_Biswas_CV.pdf',
  email: 'antorbiswas971@gmail.com',
  location: 'Khulna, Bangladesh',
}

const about = [
  'I am Antor Biswas, a Cyber Security Engineer and Software Engineer dedicated to securing digital environments and developing high-quality software solutions. With a strong foundation in cybersecurity and software engineering, I specialize in identifying security vulnerabilities, implementing defensive strategies, and building secure, scalable applications.',
  'My technical interests include web application security, penetration testing, network security, malware analysis, secure software development, and full-stack engineering. I actively engage in security research, practical projects, and continuous skill development to stay ahead of the rapidly evolving technology landscape.',
  'Driven by curiosity and a problem-solving mindset, I strive to bridge the gap between security and development by creating systems that are not only functional and efficient but also resilient against modern cyber threats.',
]

const education = [
  {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering (Cyber Security)',
    lines: ['Institute Of Engineering And Management, Kolkata.', '4th Year Student (2023-2027)', '8.2 CGPA (Till 6th Semester)'],
  },
  {
    degree: 'Higher Secondary Education (H.S.C) in Science',
    lines: ['Govt. Brajalal College, Khulna.', '2021-2022', '5.00 GPA (Out of 5.00)'],
  },
  {
    degree: 'Secondary Education (S.S.C)',
    lines: ['Govt. Laboratory High School, Khulna.', '2019-2020', '5.00 GPA (Out of 5.00)'],
  },
]

const interests = [
  { group: 'Cyber Security', items: ['Web Application Security', 'Penetration Testing', 'Network Security', 'Digital Forensics'] },
  { group: 'Software Engineering', items: ['Full-Stack Engineering', 'Secure Software Development', 'Backend Development', 'Database Management'] },
  { group: 'Internet of Things (IoT)', items: ['IoT Development'] },
]

const skills = [
  { group: 'Programming', items: ['Python', 'C', 'Java', 'HTML', 'CSS', 'JavaScript', 'Bash Scripting', 'MySQL'] },
  { group: 'Tools', items: ['Wireshark', 'Nmap', 'Metasploit', 'Burp Suite', 'OWASP ZAP', 'Git', 'John The Ripper', 'Sqlmap', 'Hashcat'] },
  { group: 'Operating Systems', items: ['Linux (Kali Linux, Arch Linux, Ubuntu)', 'Windows'] },
  { group: 'Platforms', items: ['TryHackMe', 'HackTheBox', 'HackerRank', 'GeeksforGeeks'] },
]

const experience = [{
  role: 'Cyber Security Intern (Cyber Range - SOC Analyst) | IEM Kolkata',
  details: [
    'Worked in the Cyber Range as a SOC (Security Operations Center) Analyst and penetration tester.\nSet up servers and the SOC environment, and handled the related hands-on configuration work.\nCertificate:\nhttps://drive.google.com/file/d/1lXNqPVm13GDY7U1PJRI7proqD6n2m_5E/view?usp=sharing',
  ],
}]

const certificates = [
  {
    issuer: 'TryHackMe',
    items: [
      { name: 'loveatfirstbreach', url: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-67ETSX0ILH.pdf' },
      { name: 'Pre Security', url: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-SSNAASRZQV.pdf' },
      { name: 'Advent of Cyber 2025', url: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-BDJUH33OMJ.pdf' },
    ],
  },
  {
    issuer: 'HackerRank',
    items: [
      { name: 'Python Basic', url: 'https://www.hackerrank.com/certificates/e2f98ff3f2db' },
      { name: 'Software Engineer Intern', url: 'https://www.hackerrank.com/certificates/197c04d2f9bf' },
    ],
  },
  {
    issuer: 'OPSWAT Academy',
    items: [
      { name: 'Introduction to CIP', url: 'https://learn.opswatacademy.com/certificate/HgH2E3A_ug' },
      { name: 'OPSWAT Cybersecurity Fundamentals Associate', url: 'https://learn.opswatacademy.com/certificate/t7YNEtiqBw' },
    ],
  },
  {
    issuer: 'Coursera',
    items: [
      { name: 'Foundations of Cybersecurity', url: 'https://coursera.org/share/6098141ca2c32b31d3f214485a886e04' },
      { name: 'Introduction to Applied Cryptography', url: 'https://coursera.org/share/4203be7695d8ed6947a4148dec30f8ff' },
      { name: 'Cyber Security Fundamentals', url: 'https://coursera.org/share/39a51df309b338e2375c8bba45d4dcf3' },
      { name: 'Symmetric Cryptography', url: 'https://coursera.org/share/71d434661ecb6316f5656374c616c68f' },
    ],
  },
  {
    issuer: 'LinkedIn Learning',
    items: [
      {
        name: 'Cisco Network Security: Safeguarding Network Integrity and Data',
        url: 'https://www.linkedin.com/learning/certificates/e3d70bcd6606e75f89dd6864be0c8e61543c33078e36521284a22b21ac3596b2?trk=share_certificate',
      },
    ],
  },
  {
    issuer: 'Ostad',
    items: [
      { name: 'Fundamentals of Cybersecurity', url: 'https://ostad.app/share/certificate/c29440-antor-biswas' },
      { name: 'Cyber Security Career Launchpad', url: 'https://ostad.app/share/certificate/c29944-antor-biswas' },
    ],
  },
]

const projects = [
  {
    category: 'Software Projects',
    items: [
      {
        slug: 'ecommerce-bag',
        title: 'E-commerce bag Website',
        website: 'https://jhnesa.netlify.app/',
        github: 'https://github.com/antor1010/E-commerce_bag-Website.git',
        description:
          'Built a full-stack e-commerce platform for premium bag sales featuring advanced product search, persistent shopping cart, secure checkout, and real-time order tracking. Implemented a seamless guest checkout system that allows customers to place orders without creating an account. Developed a comprehensive admin dashboard for product, inventory, order, and customer feedback management. Leveraged RESTful APIs, MongoDB Atlas, React, Node.js, and Express.js to deliver a scalable and responsive shopping experience.',
      },
      {
        slug: 'campusxchange',
        title: 'Anonymous Marketplace for University Students',
        website: 'https://campusxchange-dusky.vercel.app/',
        github: 'https://github.com/RAC0P/Anonymous-Marketplace-for-University-Students-.git',
        description:
          'Developed CampusXchange, an anonymous peer-to-peer marketplace exclusively for university students, enabling secure buying, selling, and negotiation without exposing personal identities. Implemented randomized user aliases, real-time in-app messaging, moderated listings, and privacy-focused transactions using Next.js, Firebase Authentication, Firestore, and Firebase Realtime Database. Conducted security assessments covering authentication, XSS, endpoint enumeration, and traffic interception to strengthen platform security. This project was developed as an organizational initiative with valuable collaboration and support from',
        collab: { name: 'Md. Shoibe Hossain Rifat', url: 'https://github.com/Srifat01' },
      },
      {
        slug: 'portfolio',
        title: 'Personal Portfolio Website',
        website: 'here', // "You are Here" dekhabe. Real URL dite chaile admin panel theke bodlao
        github: 'https://github.com/antor1010/portfolio',
        description:
          'Linux Based Personal Portfolio Website. Showcases my skills, experience, projects, and certificates in a clean and responsive design. The website is optimized for performance and accessibility, providing an engaging user experience across all devices.',
      },
      {
        slug: 'mini-cloud-storage',
        title: 'Mini cloud storage system',
        website: null,
        github: 'https://github.com/antor1010/mini_cloud_storage_system.git',
        description:
          'Built a cloud storage backend API with file management, quota enforcement, and storage tracking using Node.js, Express.js, and MySQL. Implemented soft delete, deduplication, and transaction-based concurrency control for reliable operation.',
      },
    ],
  },
  {
    category: 'IoT Projects',
    items: [
      {
        slug: 'motor-fault-detection',
        title: 'Dc motor fault Detection',
        website: null,
        github: 'https://github.com/RAC0P/TinyML-Motor-Anomaly-Detection.git',
        description:
          'Developed an edge-based motor anomaly detection system using TinyML and ESP32, leveraging sensor data from vibration, temperature, and RPM monitoring. Trained and deployed an autoencoder model for real-time on-device anomaly detection, reducing reliance on cloud processing and enabling efficient edge intelligence.',
      },
    ],
  },
  {
    category: 'Cyber Security Projects',
    items: [
      {
        slug: 'hacking-tools-thm',
        title: 'Hacking Tools Tryhackme',
        website: null,
        github: 'https://github.com/antor1010/hacking_tool_Tryhackme.git',
        description:
          'Developed a Python-based cybersecurity practice toolkit for authorized TryHackMe lab environments, featuring login assessment automation, basic web vulnerability detection, and security testing utilities. Built to strengthen practical skills in web application security, vulnerability analysis, and penetration testing methodologies.',
      },
    ],
  },
  {
    category: 'Python Projects',
    items: [
      {
        slug: 'hand-gesture',
        title: 'Hand Gesture Recognition',
        website: null,
        github: 'https://github.com/antor1010/Hand_Cursor.git',
        description:
          'Developed a real-time hand gesture recognition system using OpenCV and MediaPipe, enabling intuitive control of a computer cursor through hand movements. Implemented advanced image processing techniques for accurate gesture detection and tracking, providing a seamless user experience for touchless interaction.',
      },
      {
        slug: 'time-tracker',
        title: 'Time Spent Tracker',
        website: null,
        github: 'https://github.com/antor1010/time_spend_app.git',
        description:
          'Built a Python-based time tracking application that allows users to log and categorize their daily activities, providing insights into time allocation and productivity. Implemented data visualization features to generate reports and charts for better analysis of time usage patterns.',
      },
    ],
  },
]

const accounts = [
  { name: 'GitHub', url: 'https://github.com/antor1010' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/antor-biswas-680752238' },
  { name: 'TryHackMe', url: 'https://tryhackme.com/p/antor10b' },
  { name: 'Facebook', url: 'https://www.facebook.com/antor.biswas.965' },
  { name: 'Instagram', url: 'https://www.instagram.com/aaantor_b?igsh=MW8wMzluODFxdzFhdw==' },
  { name: 'Twitter', url: 'https://x.com/AntorDeep74970' },
  { name: 'WhatsApp', url: 'https://wa.me/+916297751533' },
  { name: 'Discord', url: 'https://discord.com/users/antor_b' },
  { name: 'HackTheBox', url: 'https://profile.hackthebox.com/profile/019c9164-7ccb-731c-884f-acc55202c39a' },
  { name: 'LeetCode', url: 'https://leetcode.com/u/antor10/' },
  { name: 'HackerRank', url: 'https://www.hackerrank.com/profile/antorbiswas971' },
  { name: 'YouTube', url: 'https://youtube.com/@antorbiswas7919?si=oBr-NfGOk2BxvCL2' },
]

// ---------- media (images / videos) ----------
// Cloudinary te rakhle src e pura URL dao, jemon:
//   image: https://res.cloudinary.com/<CLOUD_NAME>/image/upload/travel/1.jpg
//   video: https://res.cloudinary.com/<CLOUD_NAME>/video/upload/guitar/1.mp4
// (Easy way: Admin Panel -> Images / Videos tab e Cloudinary upload ba URL paste.)
// Local file (public/ folder) ba URL (Cloudinary, YouTube etc.) dutoi chole. Admin panel theke-o add kora jay.
const range = (n) => Array.from({ length: n }, (_, i) => i + 1)
const media = {
  albums: [
    { title: 'Travel Photos', items: range(35).map((i) => ({ src: `/image/travel/${i}.jpg`, caption: '' })) },
    {
      title: 'Guitar Moments',
      items: ['1.jpg', '2.webp', '3.jpg', '4.jpg', '5.jpeg', '6.jpeg', '7.JPG', '8.JPG', '9.JPG', '10.jpg', '11.JPG', '12.JPG'].map((f) => ({ src: `/image/guitar/${f}`, caption: '' })),
    },
  ],
  playlists: [{ title: 'Guitar Videos', items: range(7).map((i) => ({ src: `/video/${i}.mp4`, caption: `Guitar video ${i}` })) }],
}

const defaultContent = {
  profile, about, education, interests, skills, experience, certificates, projects, accounts, media,
}
export default defaultContent
