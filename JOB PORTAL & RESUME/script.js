// Sample job data
const jobsData = [
    {
        id: 1,
        title: 'Frontend Developer',
        company: 'ZOHO Corporation Pvt Ltd',
        location: 'Chennai, Tamil Nadu',
        salary: '$80,000 - $120,000',
        description: 'We are looking for a skilled frontend developer with experience in React and JavaScript.'
    },
    {
        id: 2,
        title: 'Backend Developer',
        company: 'HCL Technologies Ltd.',
        location: 'Bangalore, karnataka',
        salary: '$90,000 - $130,000',
        description: 'Experienced backend developer needed for Python and Django development.'
    },
    {
        id: 3,
        title: 'Full Stack Developer',
        company: 'Infosys Ltd.',
        location: 'Chennai, Tamil Nadu',
        salary: '$100,000 - $150,000',
        description: 'Full stack developer with expertise in Node.js, React, and MongoDB.'
    },
    {
        id: 4,
        title: 'UI/UX Designer',
        company: 'Creative Studios',
        location: 'Bangalore, karnataka',
        salary: '$70,000 - $110,000',
        description: 'Designer needed for creating beautiful and intuitive user interfaces.'
    },
    {
        id: 5,
        title: 'Data Scientist',
        company: 'Data Insights Inc.',
        location: 'Chennai, Tamil Nadu',
        salary: '$110,000 - $160,000',
        description: 'Data scientist with expertise in machine learning and Python.'
    },
    {
        id: 6,
        title: 'DevOps Engineer',
        company: 'RiJo Technologies Ltd',
        location: 'Chennai, Tamil Nadu',
        salary: '$95,000 - $140,000',
        description: 'DevOps engineer with experience in AWS, Docker, and Kubernetes.'
    }
];

// Load jobs on page load
document.addEventListener('DOMContentLoaded', function() {
    loadJobs();
});

// Load and display jobs
function loadJobs() {
    const jobsContainer = document.getElementById('jobsContainer');
    jobsContainer.innerHTML = '';

    jobsData.forEach(job => {
        const jobCard = createJobCard(job);
        jobsContainer.appendChild(jobCard);
    });
}

// Create a job card element
function createJobCard(job) {
    const card = document.createElement('div');
    card.className = 'job-card';
    card.innerHTML = `
        <h3>${job.title}</h3>
        <div class="company">${job.company}</div>
        <div class="location">📍 ${job.location}</div>
        <div class="salary">💰 ${job.salary}</div>
        <p>${job.description}</p>
        <button class="apply-btn" onclick="applyJob(${job.id})">Apply Now</button>
    `;
    return card;
}

// Apply for a job
function applyJob(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    alert(`Thank you for applying to ${job.title} at ${job.company}!\nWe will review your application and get back to you soon.`);
}

// Scroll to jobs section
function scrollToJobs() {
    const jobsSection = document.getElementById('jobs');
    jobsSection.scrollIntoView({ behavior: 'smooth' });
}

// Search functionality (placeholder)
function searchJobs(keyword) {
    const filtered = jobsData.filter(job => 
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(keyword.toLowerCase())
    );
    console.log('Filtered jobs:', filtered);
}
