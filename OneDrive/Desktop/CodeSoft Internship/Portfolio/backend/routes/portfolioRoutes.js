const express = require('express');
const router = express.Router();

// Get portfolio data
router.get('/', (req, res) => {
  res.json({
    status: 'success',
    data: {
      name: 'Tanmay Bhatnagar',
      title: 'Software Developer',
      about: 'Seeking an entry-level opportunity with an esteemed organization where I can utilize my skills & enhance learning in the field of work.',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 70 },
        { name: 'JavaScript', level: 80 }
      ],
      projects: [
        {
          name: 'Landing Page',
          tech: 'HTML, CSS, JS',
          description: 'A responsive landing page'
        },
        {
          name: 'Hope',
          tech: 'Python',
          description: 'Python application'
        },
        {
          name: 'HotStar Clone',
          tech: 'HTML, CSS, JS',
          description: 'Streaming platform clone'
        },
        {
          name: 'Calculator',
          tech: 'HTML, CSS',
          description: 'Web-based calculator'
        },
        {
          name: 'Portfolio for CodSoft',
          tech: 'HTML, CSS, JS',
          description: 'Portfolio website'
        }
      ],
      contact: {
        email: 'btanmay8204@gmail.com',
        location: 'India, Andhra Pradesh, Vijaywada',
        languages: ['English', 'Hindi', 'Tamil']
      }
    }
  });
});

module.exports = router;
