// Navigation functionality
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll effect for navbar
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Skills Section Animation on Scroll
const skillsSection = document.getElementById('skills');
const skillsHeaderWrapper = document.querySelector('.skills-header-wrapper');
const skillsChartContainer = document.querySelector('.skills-chart-container');
const skillCategories = document.querySelectorAll('.skill-category');

const skillsSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animate header
      if (skillsHeaderWrapper) {
        skillsHeaderWrapper.classList.add('animate-in');
      }
      
      // Animate chart container with delay
      if (skillsChartContainer) {
        setTimeout(() => {
          skillsChartContainer.classList.add('animate-in');
        }, 400);
      }
      
      // Animate categories with staggered delay
      skillCategories.forEach((category, index) => {
        setTimeout(() => {
          category.classList.add('animate-in');
        }, 600 + (index * 150));
      });
      
      // Unobserve after animation
      skillsSectionObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2,
  rootMargin: '0px 0px -100px 0px'
});

if (skillsSection) {
  skillsSectionObserver.observe(skillsSection);
}

// Skill bar animation on scroll
const observerOptions = {
  threshold: 0.3,
  rootMargin: '0px 0px -100px 0px'
};

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const skillProgress = entry.target.querySelector('.skill-progress');
      if (skillProgress) {
        const width = skillProgress.style.width;
        skillProgress.style.width = '0';
        setTimeout(() => {
          skillProgress.style.width = width;
        }, 100);
      }
    }
  });
}, observerOptions);

const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach(item => {
  skillObserver.observe(item);
});

// Project modal functionality
const projectData = [
  {
    name: 'IoT-based Smart Device',
    tech: 'Python, Embedded C',
    summary: 'Designed, programmed, and deployed a device that monitors environmental data with real-time analytics.',
    image: 'skills_chart.png',
    description: 'This innovative IoT project combines hardware programming with software analytics to create a comprehensive environmental monitoring solution. The system captures multiple data points including temperature, humidity, and air quality metrics.',
    code: `// Sample Embedded C code for sensor reading\nvoid readEnvironmentalData() {\n  float temperature = readTemperature();\n  float humidity = readHumidity();\n  int airQuality = readAirQuality();\n  \n  // Send data to Python analytics\n  sendDataToCloud(temperature, humidity, airQuality);\n}\n\n# Python analytics processing\nimport pandas as pd\nimport numpy as np\n\ndef process_environmental_data(data):\n    df = pd.DataFrame(data)\n    analytics = df.describe()\n    return analytics`,
    outcomes: 'Successfully deployed efficient real-time environmental monitoring system with 99.5% uptime. Reduced data processing latency by 40% through optimized algorithms. System now monitors 5 different environmental parameters simultaneously with high accuracy.'
  },
  {
    name: 'Online Portfolio Website',
    tech: 'HTML, CSS, SQL',
    summary: 'Created a responsive personal website hosting technical documentation and project showcases.',
    image: 'shravni-portfolio-cover.png',
    description: 'A modern, responsive portfolio website designed to showcase technical projects and professional achievements. The site features a clean, professional design with an integrated database backend for dynamic content management.',
    code: `<!-- HTML Structure -->\n<section class="portfolio-showcase">\n  <div class="project-card">\n    <h3>Project Title</h3>\n    <p>Project description</p>\n  </div>\n</section>\n\n/* CSS Styling */\n.portfolio-showcase {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 2rem;\n  padding: 2rem;\n}\n\n-- SQL Database Schema\nCREATE TABLE projects (\n  id INT PRIMARY KEY,\n  title VARCHAR(255),\n  description TEXT,\n  tech_stack VARCHAR(255)\n);`,
    outcomes: 'Improved web-based self-promotion with 200+ monthly visitors. Enhanced professional visibility leading to 3 collaboration opportunities. Achieved 95+ Lighthouse performance score with fully responsive design across all devices.'
  }
];

const projectModal = document.getElementById('projectModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const projectDetailsBtns = document.querySelectorAll('.project-details-btn');

function openProjectModal(projectIndex) {
  const project = projectData[projectIndex];
  
  modalBody.innerHTML = `
    <h2 class="modal-project-title">${project.name}</h2>
    <div class="modal-project-tech">${project.tech}</div>
    
    <img src="${project.image}" alt="${project.name}" class="modal-project-image">
    
    <div class="modal-section">
      <h3>Project Overview</h3>
      <p>${project.description}</p>
    </div>
    
    <div class="modal-section">
      <h3>Technical Summary</h3>
      <p>${project.summary}</p>
    </div>
    
    <div class="modal-section">
      <h3>Code Snippet</h3>
      <div class="modal-code">${project.code}</div>
    </div>
    
    <div class="modal-section">
      <h3>Key Outcomes</h3>
      <p>${project.outcomes}</p>
    </div>
  `;
  
  projectModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  projectModal.classList.remove('active');
  document.body.style.overflow = '';
}

projectDetailsBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const projectIndex = parseInt(btn.getAttribute('data-project'));
    openProjectModal(projectIndex);
  });
});

modalClose.addEventListener('click', closeProjectModal);
modalOverlay.addEventListener('click', closeProjectModal);

// Close modal on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal.classList.contains('active')) {
    closeProjectModal();
  }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };
  
  // Show success message
  alert(`Thank you, ${formData.name}! Your message has been received. I'll get back to you soon at ${formData.email}.`);
  
  // Reset form
  contactForm.reset();
});

// Animate elements on scroll
const animateOnScrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

// Apply animation to cards and sections
const animatedElements = document.querySelectorAll('.project-card, .achievement-item, .strength-item');
animatedElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  animateOnScrollObserver.observe(el);
});

// Scroll indicator click
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
  scrollIndicator.addEventListener('click', () => {
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}