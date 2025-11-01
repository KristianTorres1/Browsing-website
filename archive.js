// Website Data
const websitesData = [
    {
        id: 1,
        name: "Creative Portfolio",
        category: "Portfolio",
        description: "A stunning portfolio showcasing creative design work with smooth animations",
        fullDescription: "This beautiful portfolio website features a modern, minimalist design with smooth scroll animations and interactive elements. Perfect for designers, photographers, and creative professionals looking to showcase their work in an elegant way.",
        image: "superman1.jpg",
        url: "https://kristiantorres1.github.io/Portfolio-/portfolio.html",
        urll: "https://kristiantorres1.github.io/Portfolio-/portfolio.html",
        tags: ["Design", "Creative", "Portfolio"],
        features: ["Responsive Design", "Smooth Animations", "Dark Mode", "Image Gallery"],
        technologies: ["HTML5", "CSS3", "JavaScript"]
    },
    {
        id: 2,
        name: "Fast Food Restaurant",
        category: "Restaurant",
        description: "Modern fast-casual eatery with fresh ingredients, customizable bowls, and fast checkout.",
        fullDescription: "A fully-featured e-commerce platform built with user experience in mind. Includes product browsing, cart management, secure checkout, and user account features. The design is clean and intuitive, making shopping a breeze.",
        image: "websitt.jpg",
        urll: "https://themewagon.github.io/feane/index.html",
        url: "https://themewagon.com/themes/free-bootstrap-4-html5-restaurant-website-template-feane/",
        tags: ["Shopping", "Business", "E-Commerce"],
        features: ["Product Catalog", "Shopping Cart", "Secure Payments", "User Accounts"],
        technologies: ["HTML", "Node.js", "Stripe API", "MongoDB"]
    },
    {
        id: 3,
        name: "Tech Startup Landing",
        category: "Landing Page",
        description: "Eye-catching landing page for a tech startup with modern aesthetics",
        fullDescription: "A high-converting landing page designed for tech startups. Features compelling hero sections, feature highlights, testimonials, and clear call-to-action buttons. Built to capture attention and drive conversions.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
        url: "https://www.producthunt.com",
        urll: "https://www.producthunt.com",
        tags: ["Startup", "Landing Page", "Marketing"],
        features: ["Hero Section", "Feature Showcase", "Testimonials", "CTA Buttons"],
        technologies: ["HTML5", "TailwindCSS", "JavaScript", "AOS"]
    },
    {
        id: 4,
        name: "Blog & Magazine",
        category: "Blog",
        description: "Content-rich blog with elegant typography and reading experience",
        fullDescription: "A beautifully designed blog and magazine platform that puts content first. Features excellent typography, readable layouts, category organization, and social sharing capabilities. Perfect for writers and publishers.",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop",
        url: "https://medium.com",
        urll: "https://medium.com",
        tags: ["Content", "Blog", "Publishing"],
        features: ["Article Management", "Categories", "Social Sharing", "Comments"],
        technologies: ["WordPress", "PHP", "MySQL", "JavaScript"]
    },
    {
        id: 5,
        name: "Restaurant Website",
        category: "Restaurant",
        description: "Delicious restaurant website with menu showcase and online ordering",
        fullDescription: "An appetizing restaurant website featuring mouth-watering imagery, detailed menu presentations, online reservation system, and delivery options. The design creates a warm, inviting atmosphere that reflects the dining experience.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
        url: "https://www.opentable.com",
        urll: "https://www.opentable.com",
        tags: ["Food", "Restaurant", "Local Business"],
        features: ["Menu Display", "Online Reservations", "Gallery", "Contact Form"],
        technologies: ["HTML5", "CSS3", "JavaScript", "Google Maps API"]
    },
    {
        id: 6,
        name: "Fitness & Wellness",
        category: "Health",
        description: "Dynamic fitness website with workout plans and progress tracking",
        fullDescription: "A comprehensive fitness and wellness platform offering workout programs, nutrition guides, progress tracking, and community features. The energetic design motivates users to achieve their health goals.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
        url: "https://www.myfitnesspal.com",
        urll: "https://www.myfitnesspal.com",
        tags: ["Fitness", "Health", "Lifestyle"],
        features: ["Workout Plans", "Progress Tracking", "Nutrition Guides", "Community"],
        technologies: ["Vue.js", "Firebase", "Chart.js", "REST API"]
    },
    {
        id: 7,
        name: "Travel Adventure",
        category: "Travel",
        description: "Inspiring travel website with destination guides and booking features",
        fullDescription: "An inspiring travel platform that helps users discover new destinations, plan trips, and book accommodations. Features stunning photography, detailed destination guides, and seamless booking integration.",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop",
        url: "https://www.airbnb.com",
        urll: "https://www.airbnb.com",
        tags: ["Travel", "Tourism", "Adventure"],
        features: ["Destination Guides", "Booking System", "Reviews", "Interactive Maps"],
        technologies: ["React", "Node.js", "Mapbox", "Payment Gateway"]
    },
    {
        id: 8,
        name: "Photography Studio",
        category: "Portfolio",
        description: "Elegant photography portfolio with fullscreen galleries",
        fullDescription: "A stunning photography portfolio showcasing professional work through fullscreen galleries, slideshow presentations, and client testimonials. The minimalist design ensures photos take center stage.",
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop",
        url: "https://unsplash.com",
        urll: "https://unsplash.com",
        tags: ["Photography", "Art", "Portfolio"],
        features: ["Fullscreen Galleries", "Slideshows", "Client Area", "Print Shop"],
        technologies: ["HTML5", "CSS Grid", "Lightbox.js", "Lazy Loading"]
    },
    {
        id: 9,
        name: "SaaS Dashboard",
        category: "SaaS",
        description: "Professional SaaS application with analytics and data visualization",
        fullDescription: "A sophisticated SaaS dashboard offering comprehensive analytics, data visualization, user management, and reporting tools. The interface is clean and intuitive, making complex data easy to understand.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        url: "https://www.tableau.com",
        urll: "https://www.tableau.com",
        tags: ["SaaS", "Analytics", "Business"],
        features: ["Analytics Dashboard", "Data Visualization", "Reports", "Team Management"],
        technologies: ["Angular", "D3.js", "TypeScript", "REST API"]
    },
    {
        id: 10,
        name: "Education Platform",
        category: "Education",
        description: "Interactive learning platform with courses and progress tracking",
        fullDescription: "A comprehensive online learning platform featuring video courses, interactive quizzes, progress tracking, and certification programs. Designed to make education accessible and engaging for all learners.",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
        url: "https://www.coursera.org",
        urll: "https://www.coursera.org",
        tags: ["Education", "E-Learning", "Courses"],
        features: ["Video Courses", "Quizzes", "Certificates", "Discussion Forums"],
        technologies: ["React", "Video.js", "MongoDB", "Express"]
    },
    {
        id: 11,
        name: "Real Estate Listings",
        category: "Real Estate",
        description: "Property listing website with advanced search and virtual tours",
        fullDescription: "A modern real estate platform featuring property listings, advanced search filters, virtual tours, and mortgage calculators. The design is professional and trustworthy, helping buyers find their dream homes.",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
        url: "https://www.zillow.com",
        urll: "https://www.zillow.com",
        tags: ["Real Estate", "Property", "Business"],
        features: ["Property Listings", "Search Filters", "Virtual Tours", "Mortgage Calculator"],
        technologies: ["React", "Google Maps API", "3D Tours", "PostgreSQL"]
    },
    {
        id: 12,
        name: "Learning sites",
        category: "Entertainment",
        description: "Sleek music streaming platform with playlists and discovery features",
        fullDescription: "A beautiful music streaming platform offering personalized playlists, music discovery, social features, and high-quality audio. The interface is intuitive and makes finding your favorite music effortless.",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
        url: "https://www.spotify.com",
        urll: "https://www.spotify.com",
        tags: ["Music", "Entertainment", "Streaming"],
        features: ["Music Player", "Playlists", "Discovery", "Social Features"],
        technologies: ["React", "Web Audio API", "Node.js", "WebSockets"]
    },
    {
        id: 13,
        name: "Capstone archive",
        category: "Entertainment",
        description: "Sleek music streaming platform with playlists and discovery features",
        fullDescription: "A beautiful music streaming platform offering personalized playlists, music discovery, social features, and high-quality audio. The interface is intuitive and makes finding your favorite music effortless.",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
        url: "https://www.spotify.com",
        urll: "https://www.spotify.com",
        tags: ["Music", "Entertainment", "Streaming"],
        features: ["Music Player", "Playlists", "Discovery", "Social Features"],
        technologies: ["React", "Web Audio API", "Node.js", "WebSockets"]
    }
];

// Shared Dark Mode Functionality with Sound Effects
function initDarkMode() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// Shared Dark Mode Functionality with Realistic Light Switch Sound
function initDarkMode() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// Create realistic light switch sound
function playRealisticLightSwitchSound(isDark) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (isDark) {
        // Turning OFF - "click-clack" downward sound
        createSwitchSound(audioContext, 0, 800, 400, 0.08); // First click (down)
        createSwitchSound(audioContext, 0.04, 350, 200, 0.06); // Second clack (settle)
    } else {
        // Turning ON - "click-clack" upward sound
        createSwitchSound(audioContext, 0, 600, 900, 0.08); // First click (up)
        createSwitchSound(audioContext, 0.04, 400, 650, 0.06); // Second clack (settle)
    }
}

// Helper function to create individual click sounds
function createSwitchSound(audioContext, startTime, startFreq, endFreq, duration) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    // Connect nodes
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Use square wave for more "clicky" sound
    oscillator.type = 'square';
    
    // Frequency sweep
    oscillator.frequency.setValueAtTime(startFreq, audioContext.currentTime + startTime);
    oscillator.frequency.exponentialRampToValueAtTime(endFreq, audioContext.currentTime + startTime + duration);
    
    // Filter for more realistic tone
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, audioContext.currentTime + startTime);
    
    // Volume envelope - sharp attack, quick decay
    gainNode.gain.setValueAtTime(0, audioContext.currentTime + startTime);
    gainNode.gain.linearRampToValueAtTime(0.25, audioContext.currentTime + startTime + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + startTime + duration);
    
    // Play sound
    oscillator.start(audioContext.currentTime + startTime);
    oscillator.stop(audioContext.currentTime + startTime + duration);
}

// Alternative: Even more realistic mechanical switch sound
function playMechanicalSwitchSound(isDark) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (isDark) {
        // OFF - downward mechanical click
        // Initial contact break
        createNoiseClick(audioContext, 0, 0.02, 0.2);
        // Main switch movement
        createSwitchSound(audioContext, 0.01, 700, 300, 0.06);
        // Final settle
        createNoiseClick(audioContext, 0.05, 0.015, 0.12);
    } else {
        // ON - upward mechanical click
        // Initial contact
        createNoiseClick(audioContext, 0, 0.02, 0.18);
        // Main switch movement
        createSwitchSound(audioContext, 0.01, 500, 950, 0.06);
        // Final snap
        createNoiseClick(audioContext, 0.05, 0.018, 0.15);
    }
}

// Create noise-based click for more realism
function createNoiseClick(audioContext, startTime, duration, volume) {
    const bufferSize = audioContext.sampleRate * duration;
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Generate white noise
    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }
    
    const noiseSource = audioContext.createBufferSource();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    noiseSource.buffer = buffer;
    noiseSource.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Filter the noise
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200, audioContext.currentTime + startTime);
    filter.Q.setValueAtTime(2, audioContext.currentTime + startTime);
    
    gainNode.gain.setValueAtTime(volume, audioContext.currentTime + startTime);
    
    noiseSource.start(audioContext.currentTime + startTime);
}

function setupDarkModeToggle() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            
            // Play realistic sound effect (choose one):
            playRealisticLightSwitchSound(isDark); // Option 1: Simple realistic
            // playMechanicalSwitchSound(isDark);   // Option 2: Very realistic mechanical
            
            // Save preference
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
}

// Browse Page Functionality
function initBrowsePage() {
    const searchInput = document.getElementById('searchInput');
    const websitesGrid = document.getElementById('websitesGrid');
    const noResults = document.getElementById('noResults');
    const resultsCount = document.getElementById('resultsCount');

    if (!websitesGrid) return; // Not on browse page

    let filteredWebsites = [...websitesData];

    function createWebsiteCard(website) {
        const card = document.createElement('div');
        card.className = 'website-card';
        card.onclick = () => {
            window.location.href = `detail.html?id=${website.id}`;
        };

        const tagsHTML = website.tags.map(tag => 
            `<span class="tag">${tag}</span>`
        ).join('');

        card.innerHTML = `
            <img src="${website.image}" alt="${website.name}" class="website-image" loading="lazy">
            <div class="website-content">
                <span class="website-category">${website.category}</span>
                <h3 class="website-name">${website.name}</h3>
                <p class="website-description">${website.description}</p>
                <div class="website-tags">
                    ${tagsHTML}
                </div>
            </div>
        `;

        return card;
    }

    function renderWebsites(websites) {
        websitesGrid.innerHTML = '';
        
        if (websites.length === 0) {
            noResults.style.display = 'block';
            resultsCount.textContent = '';
            return;
        }

        noResults.style.display = 'none';
        resultsCount.textContent = `Showing ${websites.length} website${websites.length !== 1 ? 's' : ''}`;

        websites.forEach(website => {
            const card = createWebsiteCard(website);
            websitesGrid.appendChild(card);
        });
    }

    function filterWebsites(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        
        if (!term) {
            filteredWebsites = [...websitesData];
        } else {
            filteredWebsites = websitesData.filter(website => {
                return (
                    website.name.toLowerCase().includes(term) ||
                    website.category.toLowerCase().includes(term) ||
                    website.description.toLowerCase().includes(term) ||
                    website.tags.some(tag => tag.toLowerCase().includes(term))
                );
            });
        }
        
        renderWebsites(filteredWebsites);
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterWebsites(e.target.value);
        });
    }

    renderWebsites(websitesData);
}

// Detail Page Functionality
function initDetailPage() {
    const websiteDetail = document.getElementById('websiteDetail');
    
    if (!websiteDetail) return; // Not on detail page

    function getWebsiteIdFromURL() {
        const params = new URLSearchParams(window.location.search);
        return parseInt(params.get('id'));
    }

    function renderWebsiteDetail(website) {
        if (!website) {
            websiteDetail.innerHTML = `
                <div class="detail-content">
                    <h2>Website not found</h2>
                    <p>Sorry, we couldn't find the website you're looking for.</p>
                    <a href="brows.html" class="visit-button">← Back to Browse</a>
                </div>
            `;
            return;
        }

        const tagsHTML = website.tags.map(tag => 
            `<span class="website-category">${tag}</span>`
        ).join('');

        const featuresHTML = website.features.map(feature => 
            `<li>${feature}</li>`
        ).join('');

        const techHTML = website.technologies.map(tech => 
            `<li>${tech}</li>`
        ).join('');

        websiteDetail.innerHTML = `
            <img src="${website.image}" alt="${website.name}" class="detail-image">
            <div class="detail-content">
                <div class="detail-header">
                    <h1 class="detail-title">${website.name}</h1>
                    <div class="detail-meta">
                        ${tagsHTML}
                    </div>
                </div>

                <p class="detail-description">${website.fullDescription}</p>

                <div class="detail-section">
                    <h3 class="detail-section-title">Key Features</h3>
                    <ul class="features-list">
                        ${featuresHTML}
                    </ul>
                </div>

                <div class="detail-section">
                    <h3 class="detail-section-title">Language Used</h3>
                    <ul class="tech-list">
                        ${techHTML}
                    </ul>
                </div>

                <a href="${website.urll}" target="_blank" rel="noopener noreferrer" class="visit-button">
                    Visit Website →
                </a>
                
                <a href="${website.url}" target="_blank" rel="noopener noreferrer" class="download-button">
                    Download here✓
                </a>
            </div>
        `;
    }

    const websiteId = getWebsiteIdFromURL();
    const website = websitesData.find(w => w.id === websiteId);
    renderWebsiteDetail(website);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    setupDarkModeToggle();
    initBrowsePage();
    initDetailPage();
});