/* ==========================================================================
   Apex Learning Network - Core Client-Side SPA Application Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

// Global state variables
let activeRoute = '';
const appView = document.getElementById('app-view');
const header = document.getElementById('main-header');

// Initialize the application
function initApp() {
  // Setup mobile navigation event listeners
  initNavigation();
  
  // Setup global scroll handler for header styling
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Call once on load
  
  // Setup router event listeners
  window.addEventListener('hashchange', handleRouting);
  
  // Trigger initial routing
  handleRouting();
}

/* ==========================================================================
   1. NAVIGATION & LAYOUT HANDLERS
   ========================================================================== */

function initNavigation() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const overlay = document.getElementById('mobile-nav-overlay');
  
  function toggleMenu() {
    navMenu.classList.toggle('open');
    overlay.classList.toggle('open');
    toggleBtn.classList.toggle('active');
  }
  
  toggleBtn.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);
  
  // Close menu when clicking a link on mobile
  const navLinks = navMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Toggle sub-dropdowns on mobile if clicking dropdown parent
      const parentLi = link.parentElement;
      if (parentLi.classList.contains('nav-dropdown') && window.innerWidth <= 768) {
        e.preventDefault();
        parentLi.classList.toggle('active-drop');
        return;
      }
      
      if (navMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  });
}

function handleHeaderScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

/* ==========================================================================
   2. CLIENT-SIDE ROUTER & SEO SYSTEM
   ========================================================================== */

function handleRouting() {
  const hash = window.location.hash.trim();
  activeRoute = hash ? hash : '#home';
  
  // Reset window position
  window.scrollTo(0, 0);
  
  // Update nav menu active classes
  updateActiveNavLink();
  
  // Parse route parameters (e.g. #courses/mbbs -> ['courses', 'mbbs'])
  const routeParts = activeRoute.substring(1).split('/');
  const mainRoute = routeParts[0];
  const subParam = routeParts[1];
  
  // Route matching
  if (mainRoute === 'home') {
    renderHome();
  } else if (mainRoute === 'about') {
    renderAbout();
  } else if (mainRoute === 'courses') {
    if (subParam) {
      renderCourseDetails(subParam);
    } else {
      renderCourses();
    }
  } else if (mainRoute === 'colleges') {
    renderColleges();
  } else if (mainRoute === 'blogs') {
    if (subParam) {
      renderBlogReader(subParam);
    } else {
      renderBlogs();
    }
  } else if (mainRoute === 'reviews') {
    renderReviews();
  } else if (mainRoute === 'faq') {
    renderFaq();
  } else if (mainRoute === 'contact') {
    renderContact();
  } else if (mainRoute === 'privacy') {
    renderPrivacy();
  } else if (mainRoute === 'terms') {
    renderTerms();
  } else {
    // Fallback to home
    renderHome();
  }
}

// Update active states on header navbar
function updateActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const linkHash = link.getAttribute('href');
    // Match main routes
    if (activeRoute.startsWith(linkHash)) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Update page SEO parameters dynamically
function updateSEO(title, description, pageUrlPath = '') {
  document.title = `${title} | Apex Learning Network`;
  
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', description);
  }
  
  // Update JSON-LD schema description dynamically
  const schemaEl = document.getElementById('schema-markup');
  if (schemaEl) {
    try {
      const schemaData = JSON.parse(schemaEl.innerHTML);
      schemaData.name = `Apex Learning Network - ${title}`;
      schemaData.url = `https://www.apexlearningnetwork.com/#${pageUrlPath}`;
      schemaEl.innerHTML = JSON.stringify(schemaData, null, 2);
    } catch (e) {
      console.error('Error updating schema:', e);
    }
  }
}

/* ==========================================================================
   3. RENDER PAGES LOGIC
   ========================================================================== */

// --- 3.1 HOME PAGE RENDERER ---
function renderHome() {
  updateSEO(
    'Direct Admission Guidance for Top Colleges in Bangalore',
    'Get direct admission guidance and free career counselling for MBBS, BDS, MD/MS, MDS, Engineering, BBA, BCom, Law, Psychology, Nursing, and Paramedical courses in Bangalore.'
  );
  
  let html = `
    <!-- Hero Section -->
    <section class="hero">
      <div class="container hero-wrapper">
        <div class="hero-content">
          <div class="hero-tag">
            <i class="fa-solid fa-graduation-cap"></i> Trusted Admission Consultant 2026
          </div>
          <h1 class="hero-title">Direct Admission Guidance for Top Colleges in Bangalore</h1>
          <p class="hero-sub">Specializing in MBBS, BDS, MD/MS, MDS, Engineering, BBA, BCom, Law, Psychology, Journalism, Nursing & Paramedical Admissions.</p>
          <div class="hero-ctas">
            <button class="btn btn-primary" onclick="openLeadModal('Free Counselling Request')"><i class="fa-solid fa-user-tie"></i> Free Career Counselling</button>
            <button class="btn btn-secondary" onclick="openLeadModal('Apply Now - Hero')"><i class="fa-regular fa-paper-plane"></i> Apply Now</button>
            <a href="tel:+916002452250" class="btn btn-outline"><i class="fa-solid fa-phone"></i> Call +91 60024 52250</a>
          </div>
          <div class="hero-stats">
            <div class="stat-item">
              <h4>12+</h4>
              <p>Specialized Fields</p>
            </div>
            <div class="stat-item">
              <h4>150+</h4>
              <p>Top Partner Colleges</p>
            </div>
            <div class="stat-item">
              <h4>5000+</h4>
              <p>Students Counselled</p>
            </div>
          </div>
        </div>
        <div class="hero-graphics">
          <div class="circle-graphic circle-1"></div>
          <div class="circle-graphic circle-2"></div>
          <div class="hero-image-card">
            <!-- Glass Overlay Badges -->
            <div class="hero-glass-badge badge-top-colleges">
              <div class="badge-icon"><i class="fa-solid fa-building-columns"></i></div>
              <div class="badge-info">
                <h5>100% Verified</h5>
                <p>Top Bangalore Colleges</p>
              </div>
            </div>
            <div class="hero-glass-badge badge-counselling">
              <div class="badge-icon" style="background-color: var(--primary-color);"><i class="fa-solid fa-circle-nodes"></i></div>
              <div class="badge-info">
                <h5>Expert Guides</h5>
                <p>End-to-End Counselling</p>
              </div>
            </div>
            <!-- Dynamic Vector Illustration -->
            <svg class="illustration-svg" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="grad-illus" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color:var(--primary-color);stop-opacity:1" />
                  <stop offset="100%" style="stop-color:var(--secondary-color);stop-opacity:1" />
                </linearGradient>
              </defs>
              <!-- Background Grid Pattern -->
              <rect x="20" y="20" width="460" height="460" rx="24" fill="url(#grad-illus)" opacity="0.05"/>
              <!-- Abstract Educational Geometry -->
              <polygon points="250,50 420,150 420,350 250,450 80,350 80,150" fill="url(#grad-illus)" opacity="0.07" stroke="url(#grad-illus)" stroke-width="2"/>
              <!-- Book Icon representation -->
              <path d="M150 200 C 150 180, 200 170, 250 200 C 300 170, 350 180, 350 200 L 350 350 C 300 320, 250 330, 250 330 C 250 330, 200 320, 150 350 Z" fill="url(#grad-illus)" opacity="0.85"/>
              <path d="M250 200 L 250 330" stroke="white" stroke-width="3"/>
              <!-- Graduation Cap Representation -->
              <path d="M200 150 L 250 125 L 300 150 L 250 175 Z" fill="var(--accent-color)"/>
              <path d="M220 160 L 220 185 C 220 200, 280 200, 280 185 L 280 160" fill="var(--accent-color)" opacity="0.9"/>
              <line x1="300" y1="150" x2="300" y2="210" stroke="var(--accent-color)" stroke-width="3"/>
              <circle cx="300" cy="210" r="6" fill="var(--accent-color)"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- About Summary Section -->
    <section class="section-padding about">
      <div class="container about-grid">
        <div class="about-graphics">
          <div class="about-card p1">
            <div class="about-card-icon"><i class="fa-solid fa-compass"></i></div>
            <div>
              <h4>Career Guidance</h4>
              <p>Identify correct streams matching your natural capabilities and market trends.</p>
            </div>
          </div>
          <div class="about-card p2">
            <div class="about-card-icon"><i class="fa-solid fa-list-check"></i></div>
            <div>
              <h4>College Selection</h4>
              <p>Shortlist optimal institutions matching your financial limits and locations.</p>
            </div>
          </div>
          <div class="about-card p3">
            <div class="about-card-icon"><i class="fa-solid fa-passport"></i></div>
            <div>
              <h4>Documentation</h4>
              <p>Flawless support during college registration, option-entry lists, and verifying documents.</p>
            </div>
          </div>
          <div class="about-card p4">
            <div class="about-card-icon"><i class="fa-solid fa-coins"></i></div>
            <div>
              <h4>Scholarships</h4>
              <p>Locate government scholarships and private college grants to lower educational costs.</p>
            </div>
          </div>
        </div>
        <div class="about-content">
          <h2 class="section-title" style="text-align: left; display: block;">About Apex Learning Network</h2>
          <p class="hero-tag" style="margin-top: 10px; margin-bottom: 20px;">Guiding Students Towards Future-Ready Careers</p>
          <p class="about-text">Apex Learning Network is a premium educational consulting firm based in Bangalore. We specialize in providing direct admission guidance, course selection advice, and career counselling services to students looking for admission into top private colleges in Karnataka and across India.</p>
          <p class="about-text">Our advisors have deep expertise in KEA (Karnataka Examinations Authority) registrations, COMEDK choice-filling systems, NEET medical seat matrix allocations, and direct admissions procedures. We provide clean, transparent, and direct consultation, keeping parents and students fully informed.</p>
          <div class="about-features" style="margin-bottom: 30px;">
            <div class="feature-check">
              <div class="check-icon">✓</div>
              <p>100% Direct Admissions</p>
            </div>
            <div class="feature-check">
              <div class="check-icon">✓</div>
              <p>Verified Fee Structures</p>
            </div>
            <div class="feature-check">
              <div class="check-icon">✓</div>
              <p>KEA & NEET Support</p>
            </div>
            <div class="feature-check">
              <div class="check-icon">✓</div>
              <p>Hostel & Local Support</p>
            </div>
          </div>
          <a href="#about" class="btn btn-primary">Learn More About Us</a>
        </div>
      </div>
    </section>

    <!-- Courses Categories Section -->
    <section class="section-padding">
      <div class="container">
        <div class="text-center">
          <h2 class="section-title">Courses & Admissions Guidance</h2>
          <p class="section-subtitle">Choose from high-growth educational fields. We guide you to secure seats in Bangalore's premier private colleges.</p>
        </div>
        <div class="courses-grid" id="courses-grid-placeholder">
          <!-- Populated by JS -->
        </div>
        <div class="text-center" style="margin-top: 48px;">
          <a href="#courses" class="btn btn-outline">Explore All 12 Courses</a>
        </div>
      </div>
    </section>

    <!-- Interactive Tools: Eligibility Calculator & Search -->
    <section class="section-padding tools-section">
      <div class="container">
        <div class="text-center">
          <h2 class="section-title">Interactive Admission Tools</h2>
          <p class="section-subtitle">Check your eligibility score or search top colleges in Bangalore instantly.</p>
        </div>
        <div class="tools-grid">
          <!-- Eligibility Calculator Box -->
          <div class="calculator-box">
            <h3 class="calc-title"><i class="fa-solid fa-calculator" style="color: var(--secondary-color);"></i> Eligibility Calculator</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 24px;">Enter your scores to check admission possibilities for your desired stream.</p>
            
            <div class="form-group">
              <label for="calc-field">Target Course Stream</label>
              <select id="calc-field" class="form-control" onchange="toggleCalcFields()">
                <option value="medical">Medical (MBBS/MD/MS)</option>
                <option value="dental">Dental (BDS/MDS)</option>
                <option value="engineering" selected>Engineering (B.Tech)</option>
                <option value="management">Management (BBA/B.Com)</option>
                <option value="law">Law (BA LLB/LLB)</option>
                <option value="nursing">Nursing / Paramedical</option>
              </select>
            </div>
            
            <div class="form-group">
              <label id="calc-score-label" for="calc-percentage">12th Board Score (%)</label>
              <input type="number" id="calc-percentage" class="form-control" placeholder="Enter aggregate percentage (e.g. 82)" min="35" max="100">
            </div>
            
            <div class="form-group" id="calc-neet-group" style="display: none;">
              <label for="calc-neet">NEET Score / Rank</label>
              <input type="number" id="calc-neet" class="form-control" placeholder="Enter NEET Score (e.g. 450)" min="0" max="720">
            </div>
            
            <button class="btn btn-secondary" onclick="runEligibilityCheck()" style="width: 100%; border-radius: 8px;">Check Eligibility</button>
            
            <!-- Result Box -->
            <div class="calc-result-box" id="calc-result-box">
              <div class="calc-result-header" id="calc-result-header">High Eligibility</div>
              <div class="calc-result-text" id="calc-result-text">Based on your scores, you have excellent chances to secure a seat.</div>
              <button class="btn btn-primary btn-sm" style="font-size: 0.8rem; padding: 8px 16px; border-radius: 6px; width:100%;" onclick="openLeadModal('Eligibility Calculator Callback')">Get Detailed Seat Report</button>
            </div>
          </div>

          <!-- College Finder Search -->
          <div class="finder-box">
            <h3 class="calc-title"><i class="fa-solid fa-magnifying-glass" style="color: var(--secondary-color);"></i> Bangalore College Directory</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 24px;">Quickly search through 100+ private medical, engineering, and business colleges.</p>
            
            <div class="search-wrapper">
              <input type="text" id="finder-search" class="search-input" placeholder="Type college name or course (e.g. RV, MBBS, Christ)..." oninput="runFinderSearch()">
            </div>
            
            <div class="finder-results" id="finder-results-placeholder">
              <!-- Search items rendered dynamically -->
            </div>
            <p style="font-size: 0.8rem; color: var(--text-muted); text-align: center;">Click any college to request verified fee structures and admission cutoffs.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Highlights -->
    <section class="section-padding" style="background-color: var(--bg-card);">
      <div class="container">
        <div class="text-center">
          <h2 class="section-title">Verified Student Reviews</h2>
          <p class="section-subtitle">Real feedback from students and parents we've helped secure admissions in Bangalore.</p>
        </div>
        <div class="reviews-grid" id="reviews-highlight-placeholder">
          <!-- Populated by JS -->
        </div>
        <div class="text-center" style="margin-top: 48px;">
          <a href="#reviews" class="btn btn-outline">Read All 15+ Testimonials</a>
        </div>
      </div>
    </section>

    <!-- Blog Highlights -->
    <section class="section-padding">
      <div class="container">
        <div class="text-center">
          <h2 class="section-title">Expert Admissions Blogs</h2>
          <p class="section-subtitle">Read detailed, SEO-optimized guides written by senior counsellors to help you navigate admissions.</p>
        </div>
        <div class="blogs-grid" id="blogs-highlight-placeholder">
          <!-- Populated by JS -->
        </div>
        <div class="text-center" style="margin-top: 48px;">
          <a href="#blogs" class="btn btn-outline">Browse All Articles</a>
        </div>
      </div>
    </section>

    <!-- FAQ Summary -->
    <section class="section-padding faq-section">
      <div class="container">
        <div class="text-center">
          <h2 class="section-title">Frequently Asked Questions</h2>
          <p class="section-subtitle">Got questions? We have answers. Review our quick FAQ directory.</p>
        </div>
        <div class="faq-wrapper" id="faq-highlight-placeholder">
          <!-- Injected by JS -->
        </div>
        <div class="text-center" style="margin-top: 48px;">
          <a href="#faq" class="btn btn-outline">View Complete FAQ Directory</a>
        </div>
      </div>
    </section>

    <!-- Footer Lead Form -->
    <section class="section-padding" style="background: linear-gradient(135deg, var(--primary-color) 0%, #082d4f 100%); color: white;">
      <div class="container" style="max-width: 800px;">
        <div class="text-center">
          <h2 style="color: white; font-size: 2.2rem; margin-bottom: 12px;">Get Free Admission Counselling</h2>
          <p style="color: rgba(255,255,255,0.8); margin-bottom: 40px; font-size: 1.05rem;">Request details on direct admission seats, fees, documentation, and admission procedures.</p>
        </div>
        <div class="glass-card" style="background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.12); padding: 40px;">
          <form id="footer-lead-form" onsubmit="handleLeadSubmit(event, 'footer')">
            <input type="hidden" id="footer-lead-source" value="Footer Form">
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
              <div class="form-group" style="margin-bottom: 0;">
                <label style="color: rgba(255,255,255,0.95); font-size: 0.8rem; font-weight: 600;">Student Name *</label>
                <input type="text" id="footer-name" class="form-control" style="background: rgba(255,255,255,0.9); border: none; color: var(--text-dark);" placeholder="Enter your name" required>
              </div>
              <div class="form-group" style="margin-bottom: 0;">
                <label style="color: rgba(255,255,255,0.95); font-size: 0.8rem; font-weight: 600;">Mobile Number *</label>
                <input type="tel" id="footer-phone" class="form-control" style="background: rgba(255,255,255,0.9); border: none; color: var(--text-dark);" placeholder="10-digit number" pattern="[0-9]{10}" required>
              </div>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
              <div class="form-group" style="margin-bottom: 0;">
                <label style="color: rgba(255,255,255,0.95); font-size: 0.8rem; font-weight: 600;">Email Address *</label>
                <input type="email" id="footer-email" class="form-control" style="background: rgba(255,255,255,0.9); border: none; color: var(--text-dark);" placeholder="student@example.com" required>
              </div>
              <div class="form-group" style="margin-bottom: 0;">
                <label style="color: rgba(255,255,255,0.95); font-size: 0.8rem; font-weight: 600;">Course Interested In *</label>
                <select id="footer-course" class="form-control" style="background: rgba(255,255,255,0.9); border: none; color: var(--text-dark);" required>
                  <option value="" disabled selected>Select Course</option>
                  <option value="MBBS">MBBS Admissions</option>
                  <option value="BDS">BDS Admissions</option>
                  <option value="MD/MS">MD/MS Admissions</option>
                  <option value="MDS">MDS Admissions</option>
                  <option value="Engineering">Engineering Admissions</option>
                  <option value="BBA">BBA Admissions</option>
                  <option value="BCom">B.Com Admissions</option>
                  <option value="Law">Law Admissions</option>
                  <option value="Psychology">Psychology Admissions</option>
                  <option value="Journalism">Journalism & Mass Comm</option>
                  <option value="Nursing">Nursing Admissions</option>
                  <option value="Paramedical">Paramedical & Allied Health</option>
                </select>
              </div>
            </div>
            
            <div class="form-group">
              <label style="color: rgba(255,255,255,0.95); font-size: 0.8rem; font-weight: 600;">Preferred College (Optional)</label>
              <input type="text" id="footer-college" class="form-control" style="background: rgba(255,255,255,0.9); border: none; color: var(--text-dark);" placeholder="e.g. RVCE, St. John's, Christ University">
            </div>
            
            <div class="form-group">
              <label style="color: rgba(255,255,255,0.95); font-size: 0.8rem; font-weight: 600;">Message (Optional)</label>
              <textarea id="footer-message" class="form-control" style="background: rgba(255,255,255,0.9); border: none; color: var(--text-dark);" rows="3" placeholder="Explain your query (marks, quota details, budget)..."></textarea>
            </div>
            
            <button type="submit" class="btn btn-accent" style="width: 100%; border-radius: 8px; font-weight:700; height: 50px;">Get Free Career Counselling</button>
          </form>
        </div>
      </div>
    </section>
  `;
  
  appView.innerHTML = html;
  
  // Renders courses, reviews, blogs, and FAQ list elements inside homepage
  renderHomeFeatures();
}

// Sub elements rendering for home page
function renderHomeFeatures() {
  // 1. Featured Courses (MBBS, BDS, Engineering, BBA, Law, Nursing)
  const coursesGrid = document.getElementById('courses-grid-placeholder');
  if (coursesGrid) {
    const keys = ['mbbs', 'bds', 'engineering', 'bba', 'law', 'nursing'];
    let cHtml = '';
    keys.forEach(key => {
      const info = coursesData[key];
      const iconMap = {
        'mbbs': '<i class="fa-solid fa-user-doctor"></i>',
        'bds': '<i class="fa-solid fa-tooth"></i>',
        'engineering': '<i class="fa-solid fa-laptop-code"></i>',
        'bba': '<i class="fa-solid fa-briefcase"></i>',
        'law': '<i class="fa-solid fa-scale-balanced"></i>',
        'nursing': '<i class="fa-solid fa-user-nurse"></i>'
      };
      cHtml += `
        <div class="glass-card course-card">
          <div class="course-icon">${iconMap[key] || '<i class="fa-solid fa-book"></i>'}</div>
          <h3>${info.title.replace(' Admission Guidance', '')}</h3>
          <p>${info.overview.substring(0, 120)}...</p>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <a href="#courses/${info.slug}" class="blog-read-more" style="color: var(--secondary-color);">View Details <i class="fa-solid fa-arrow-right"></i></a>
            <button class="btn btn-outline" style="padding: 6px 14px; font-size: 0.8rem; border-radius: 15px;" onclick="openLeadModal('${info.title}')">Inquire</button>
          </div>
        </div>
      `;
    });
    coursesGrid.innerHTML = cHtml;
  }
  
  // 2. Featured reviews (top 3 reviews)
  const reviewsHighlight = document.getElementById('reviews-highlight-placeholder');
  if (reviewsHighlight) {
    let rHtml = '';
    for (let i = 0; i < 3; i++) {
      const r = reviewsData[i];
      let stars = '';
      for (let s = 0; s < r.rating; s++) {
        stars += '<i class="fa-solid fa-star"></i>';
      }
      rHtml += `
        <div class="review-card">
          <div>
            <div class="review-stars">${stars}</div>
            <p class="review-text">"${r.review}"</p>
          </div>
          <div class="review-author">
            <div class="author-avatar">${r.name.charAt(0)}</div>
            <div class="author-info">
              <h4>${r.name}</h4>
              <p>${r.course} - ${r.college}</p>
            </div>
          </div>
        </div>
      `;
    }
    reviewsHighlight.innerHTML = rHtml;
  }
  
  // 3. Featured blogs (top 3 blogs)
  const blogsHighlight = document.getElementById('blogs-highlight-placeholder');
  if (blogsHighlight) {
    let bHtml = '';
    for (let i = 0; i < 3; i++) {
      const b = blogsData[i];
      bHtml += `
        <div class="blog-card">
          <div class="blog-img-placeholder">
            <span class="blog-category">${b.category}</span>
            <i class="fa-solid fa-newspaper"></i>
          </div>
          <div class="blog-body">
            <div class="blog-meta">
              <span><i class="fa-regular fa-calendar-days"></i> ${b.date}</span>
              <span><i class="fa-regular fa-clock"></i> ${b.readTime}</span>
            </div>
            <h3>${b.title}</h3>
            <p>${b.summary}</p>
            <a href="#blogs/${b.slug}" class="blog-read-more">Read Full Post <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      `;
    }
    blogsHighlight.innerHTML = bHtml;
  }
  
  // 4. FAQ highlights (top 5 generic education questions)
  const faqHighlight = document.getElementById('faq-highlight-placeholder');
  if (faqHighlight) {
    const genericFaqs = [
      {
        "q": "What is the Management Quota admission process in Bangalore engineering colleges?",
        "a": "Management Quota seats permit private engineering colleges to admit students directly based on minimum 10+2 marks. Fees are paid directly to the university account. Call us to confirm specific fee brackets."
      },
      {
        "q": "How can I secure an MBBS seat through NEET counselling?",
        "a": "You must qualify in the NEET-UG exam and register on the KEA portal for private medical colleges in Karnataka. Counselling handles allotment based on merit ranks and preferences."
      },
      {
        "q": "Are direct admissions legal for BBA and B.Com in Bangalore?",
        "a": "Yes, private and autonomous universities offer direct admissions under NRI/Management quotas for BBA and B.Com. Minimum aggregate percentage criteria applies."
      },
      {
        "q": "Is NEET mandatory for allied health science/paramedical courses?",
        "a": "No, NEET is not mandatory for allied health courses (BPT, B.Sc. Radiology, etc.). Admission is based on 10+2 marks through direct merit."
      },
      {
        "q": "Does Apex Learning Network charge charges before admission?",
        "a": "No, our primary advisory and career counselling sessions are completely free of charge. We guide you to pay all college fees directly to institutional accounts."
      }
    ];
    
    let fHtml = '';
    genericFaqs.forEach((faq, index) => {
      fHtml += `
        <div class="faq-item">
          <div class="faq-question" onclick="toggleFaqAccordion(${index})">
            <h4>${faq.q}</h4>
            <span class="faq-toggle-icon" id="faq-icon-${index}">+</span>
          </div>
          <div class="faq-answer" id="faq-ans-${index}">
            <p>${faq.a}</p>
          </div>
        </div>
      `;
    });
    faqHighlight.innerHTML = fHtml;
  }
  
  // Run initial calculations
  toggleCalcFields();
  runFinderSearch();
}

// --- 3.2 ABOUT US PAGE RENDERER ---
function renderAbout() {
  updateSEO(
    'About Us - Leading Education Consultant Bangalore',
    'Learn about Apex Learning Network. We help students get direct admissions in Bangalore through professional career guidance, documentation support, and counselling services.'
  );
  
  appView.innerHTML = `
    <section class="section-padding" style="background-color: white; padding-top: 130px;">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">About Apex Learning Network</h1>
          <p class="section-subtitle">"Guiding Students Towards Future-Ready Careers"</p>
        </div>
        
        <div style="max-width: 900px; margin: 0 auto;">
          <p style="font-size: 1.15rem; color: var(--text-dark); margin-bottom: 24px; line-height: 1.8; text-align: center; font-weight: 500;">
            Apex Learning Network is a premium educational counselling and admissions consulting agency based in Bangalore. We specialize in assisting medical, engineering, commerce, law, and paramedical students to choose appropriate careers and secure seats in leading institutions across Karnataka.
          </p>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin: 48px 0;">
            <div>
              <h3 style="margin-bottom: 16px; font-size: 1.4rem; color: var(--primary-color);">Our Philosophy</h3>
              <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 16px;">
                We believe every student is unique, possessing specific talents and developmental potential. A student's future should not be constrained solely by a single entrance exam score. 
              </p>
              <p style="color: var(--text-muted); font-size: 0.95rem;">
                Through transparent, moral, and comprehensive educational advising, we help bridge the gap between student aspirations and quality higher education.
              </p>
            </div>
            <div>
              <h3 style="margin-bottom: 16px; font-size: 1.4rem; color: var(--primary-color);">Our Admissions Edge</h3>
              <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 16px;">
                With over a decade of database archives, cutoff trend analyses, and direct partnerships with Karnataka's leading educational trusts, we provide unmatched guidance.
              </p>
              <p style="color: var(--text-muted); font-size: 0.95rem;">
                We handle the heavy paperwork, counsel on choices, explain cost structures transparently, and streamline the registration processes.
              </p>
            </div>
          </div>
          
          <h2 class="section-title text-center" style="display: block; font-size: 1.8rem; margin-bottom: 40px;">Our Complete Consulting Services</h2>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 30px; margin-bottom: 60px;">
            <div class="glass-card" style="padding: 24px;">
              <h4 style="margin-bottom: 10px; color: var(--primary-color); display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-compass" style="color: var(--secondary-color);"></i> 1. Career Guidance</h4>
              <p style="font-size: 0.9rem; color: var(--text-muted);">Psychometric analysis of interests and capability profiles to narrow down ideal courses of study.</p>
            </div>
            <div class="glass-card" style="padding: 24px;">
              <h4 style="margin-bottom: 10px; color: var(--primary-color); display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-building-columns" style="color: var(--secondary-color);"></i> 2. College Selection</h4>
              <p style="font-size: 0.9rem; color: var(--text-muted);">Comparing fees, infrastructural labs, patient workloads, and campus placement files for custom shortlists.</p>
            </div>
            <div class="glass-card" style="padding: 24px;">
              <h4 style="margin-bottom: 10px; color: var(--primary-color); display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-envelope-open-text" style="color: var(--secondary-color);"></i> 3. Admission Assistance</h4>
              <p style="font-size: 0.9rem; color: var(--text-muted);">Complete support during KEA registration rounds, COMEDK options entries, and NRI/Management allocation slots.</p>
            </div>
            <div class="glass-card" style="padding: 24px;">
              <h4 style="margin-bottom: 10px; color: var(--primary-color); display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-folder-open" style="color: var(--secondary-color);"></i> 4. Documentation Support</h4>
              <p style="font-size: 0.9rem; color: var(--text-muted);">Helping verify domicile paperwork, eligibility certificates, affidavits, and bank guarantee structures.</p>
            </div>
            <div class="glass-card" style="padding: 24px;">
              <h4 style="margin-bottom: 10px; color: var(--primary-color); display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-hand-holding-dollar" style="color: var(--secondary-color);"></i> 5. Scholarship Guidance</h4>
              <p style="font-size: 0.9rem; color: var(--text-muted);">Helping eligible candidates locate fee concessions, trust-funded scholarships, and education loan certifications.</p>
            </div>
            <div class="glass-card" style="padding: 24px;">
              <h4 style="margin-bottom: 10px; color: var(--primary-color); display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-user-group" style="color: var(--secondary-color);"></i> 6. Counselling Services</h4>
              <p style="font-size: 0.9rem; color: var(--text-muted);">One-on-one psychological support for students to manage exam stress and college transition anxiety.</p>
            </div>
          </div>
          
          <div class="glass-card text-center" style="background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%); color: white; padding: 48px;">
            <h3 style="color: white; margin-bottom: 12px; font-size: 1.6rem;">Ready to Secure Your College Seat?</h3>
            <p style="color: rgba(255,255,255,0.9); margin-bottom: 28px; max-width: 600px; margin-left: auto; margin-right: auto; font-size: 0.95rem;">
              Connect with our lead consultant for a free, transparent assessment of your admission probabilities.
            </p>
            <button class="btn btn-accent" onclick="openLeadModal('Counselling Inquiry - About Page')">Schedule Free Counselling Now</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

// --- 3.3 COURSES MAIN LIST PAGE RENDERER ---
function renderCourses() {
  updateSEO(
    'Browse Courses - Direct Admission Guidance Bangalore',
    'Review all undergraduate & post-graduate programs offering direct admission guidance in Bangalore. Engineering, MBBS, BDS, Law, BBA, Nursing.'
  );
  
  let html = `
    <section class="section-padding" style="background-color: var(--bg-main); padding-top: 130px;">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">Courses & Admissions 2026</h1>
          <p class="section-subtitle">Select a course to view details, duration, eligibility rules, and top private Bangalore colleges.</p>
        </div>
        
        <div class="courses-grid">
  `;
  
  const iconMap = {
    'mbbs': '<i class="fa-solid fa-user-doctor"></i>',
    'bds': '<i class="fa-solid fa-tooth"></i>',
    'md-ms': '<i class="fa-solid fa-hand-holding-hand"></i>',
    'mds': '<i class="fa-solid fa-stethoscope"></i>',
    'engineering': '<i class="fa-solid fa-laptop-code"></i>',
    'bba': '<i class="fa-solid fa-briefcase"></i>',
    'bcom': '<i class="fa-solid fa-chart-line"></i>',
    'law': '<i class="fa-solid fa-scale-balanced"></i>',
    'psychology': '<i class="fa-solid fa-brain"></i>',
    'journalism': '<i class="fa-solid fa-tower-broadcast"></i>',
    'nursing': '<i class="fa-solid fa-user-nurse"></i>',
    'paramedical': '<i class="fa-solid fa-kit-medical"></i>'
  };
  
  Object.keys(coursesData).forEach(key => {
    const course = coursesData[key];
    html += `
      <div class="glass-card course-card">
        <div>
          <div class="course-icon">${iconMap[key] || '<i class="fa-solid fa-graduation-cap"></i>'}</div>
          <h3>${course.title.replace(' Admission Guidance', '')}</h3>
          <p style="font-size: 0.85rem; color: var(--secondary-color); font-weight:600; margin-bottom: 8px;">Duration: ${course.duration}</p>
          <p>${course.overview.substring(0, 140)}...</p>
        </div>
        <div style="display: flex; gap: 12px; align-items: center; margin-top: auto;">
          <a href="#courses/${course.slug}" class="btn btn-outline" style="padding: 8px 16px; font-size: 0.85rem; flex-grow: 1;">View Course Info</a>
          <button class="btn btn-primary" style="padding: 8px 16px; font-size: 0.85rem;" onclick="openLeadModal('${course.title}')">Apply</button>
        </div>
      </div>
    `;
  });
  
  html += `
        </div>
      </div>
    </section>
  `;
  
  appView.innerHTML = html;
}

// --- 3.4 COURSE DETAIL PAGE RENDERER ---
function renderCourseDetails(slug) {
  const course = coursesData[slug];
  if (!course) {
    appView.innerHTML = `<div class="container text-center" style="padding: 150px 0;"><h2>Course Not Found</h2><a href="#courses">Back to Courses</a></div>`;
    return;
  }
  
  updateSEO(
    `${course.title} in Bangalore`,
    `Complete details on ${course.title} in Bangalore. Learn about eligibility criteria, course duration, specializations, and the top 10 private colleges in Karnataka.`,
    `courses/${slug}`
  );
  
  let collegesHtml = '';
  course.colleges.forEach(col => {
    collegesHtml += `<li>${col}</li>`;
  });
  
  let specsHtml = '';
  course.specializations.forEach(spec => {
    specsHtml += `<span style="display: inline-block; background-color: var(--bg-main); color: var(--primary-color); border: 1px solid rgba(15, 76, 129, 0.1); padding: 6px 14px; border-radius: 20px; font-size: 0.85rem; font-weight: 500; margin-right: 8px; margin-bottom: 8px;">${spec}</span>`;
  });
  
  let opportunitiesHtml = '';
  course.careerOpportunities.forEach(opp => {
    opportunitiesHtml += `<li style="margin-bottom: 8px; font-size: 0.95rem; color: var(--text-dark); position: relative; padding-left: 20px;"><span style="position: absolute; left: 0; color: var(--secondary-color);">•</span> ${opp}</li>`;
  });
  
  appView.innerHTML = `
    <section class="section-padding" style="background-color: var(--bg-main); padding-top: 130px;">
      <div class="container">
        <div style="margin-bottom: 24px;">
          <a href="#courses" style="font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 6px;"><i class="fa-solid fa-arrow-left"></i> Back to All Courses</a>
        </div>
        
        <h1 style="font-size: 2.3rem; margin-bottom: 12px; color: var(--primary-color);">${course.title}</h1>
        <p class="hero-tag" style="margin-bottom: 30px;">Duration: ${course.duration}</p>
        
        <div class="course-detail-container">
          <!-- Main Content -->
          <div class="course-detail-main">
            <h3 style="margin-bottom: 16px; font-size: 1.4rem;">Program Overview</h3>
            <p style="color: var(--text-dark); font-size: 1.05rem; line-height: 1.7; margin-bottom: 28px;">${course.overview}</p>
            
            <h3 style="margin-bottom: 16px; font-size: 1.4rem;">Eligibility Criteria</h3>
            <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; background-color: #FFF9E6; border-left: 4px solid var(--accent-color); padding: 16px; border-radius: 4px; margin-bottom: 32px;">
              <strong>Academic Rules:</strong> ${course.eligibility}
            </p>
            
            <h3 style="margin-bottom: 16px; font-size: 1.4rem;">Specializations & Branches</h3>
            <div style="margin-bottom: 32px;">
              ${specsHtml}
            </div>
            
            <h3 style="margin-bottom: 16px; font-size: 1.4rem;">Career Opportunities</h3>
            <ul style="list-style: none; padding-left: 0; margin-bottom: 32px;">
              ${opportunitiesHtml}
            </ul>
          </div>
          
          <!-- Sidebar -->
          <div class="course-detail-sidebar">
            <div class="sidebar-card">
              <h3>${course.collegesTitle}</h3>
              <ul class="college-list-detailed">
                ${collegesHtml}
              </ul>
              <button class="btn btn-primary" style="width: 100%; border-radius: 8px; margin-top: 16px;" onclick="openLeadModal('${course.title} - Top Colleges Request')">Inquire Fees & Cutoffs</button>
            </div>
            
            <div class="sidebar-card" style="background-color: #0E1621; color: white;">
              <h3 style="color: white; border-bottom-color: rgba(255,255,255,0.1);">Get Free Counselling</h3>
              <p style="font-size: 0.85rem; opacity: 0.8; margin-bottom: 20px;">
                Enter details below to consult with our expert on admission options for ${course.title.replace(' Admission Guidance', '')}.
              </p>
              <form onsubmit="handleLeadSubmit(event, 'sidebar')">
                <input type="hidden" id="sidebar-course" value="${course.title}">
                <div class="form-group">
                  <input type="text" id="sidebar-name" class="form-control" style="background: rgba(255,255,255,0.9);" placeholder="Student Name" required>
                </div>
                <div class="form-group">
                  <input type="tel" id="sidebar-phone" class="form-control" style="background: rgba(255,255,255,0.9);" placeholder="Mobile Number" pattern="[0-9]{10}" required>
                </div>
                <div class="form-group">
                  <input type="email" id="sidebar-email" class="form-control" style="background: rgba(255,255,255,0.9);" placeholder="Email ID" required>
                </div>
                <button type="submit" class="btn btn-secondary" style="width: 100%; border-radius: 8px;">Submit Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// --- 3.5 COLLEGES DIRECTORY PAGE RENDERER ---
function renderColleges() {
  updateSEO(
    'Top Private Colleges in Bangalore & Karnataka',
    'Explore the complete directory of premier medical, dental, engineering, BBA, and nursing colleges in Bangalore. View admission options and fee structures.'
  );
  
  let html = `
    <section class="section-padding" style="background-color: var(--bg-main); padding-top: 130px;">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">Bangalore College Directory</h1>
          <p class="section-subtitle">Search verified private colleges in Karnataka. Filter by educational stream or search by keyword.</p>
        </div>
        
        <div class="reviews-filter-bar">
          <button class="filter-btn active" id="coll-filter-all" onclick="filterColleges('all')">All Colleges</button>
          <button class="filter-btn" id="coll-filter-medical" onclick="filterColleges('medical')">Medical & Dental</button>
          <button class="filter-btn" id="coll-filter-engineering" onclick="filterColleges('engineering')">Engineering</button>
          <button class="filter-btn" id="coll-filter-management" onclick="filterColleges('management')">Commerce & Business</button>
          <button class="filter-btn" id="coll-filter-paramedical" onclick="filterColleges('paramedical')">Nursing & Allied Health</button>
          <button class="filter-btn" id="coll-filter-law" onclick="filterColleges('law')">Law & Humanities</button>
        </div>
        
        <div style="max-width: 600px; margin: 0 auto 40px auto;">
          <input type="text" id="dir-search-input" class="search-input" style="width: 100%; height: 50px; border-radius: 25px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); padding-left: 24px;" placeholder="Search college names (e.g. Ramaiah, St. John's, RVCE)..." oninput="runDirectorySearch()">
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px;" id="directory-colleges-placeholder">
          <!-- Injected dynamically -->
        </div>
      </div>
    </section>
  `;
  
  appView.innerHTML = html;
  
  // Render college cards
  runDirectorySearch();
}

let activeCollegesFilter = 'all';

function filterColleges(cat) {
  activeCollegesFilter = cat;
  
  // Update active button styling
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    if (btn.id === `coll-filter-${cat}`) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  runDirectorySearch();
}

function runDirectorySearch() {
  const query = document.getElementById('dir-search-input') ? document.getElementById('dir-search-input').value.toLowerCase().trim() : '';
  const container = document.getElementById('directory-colleges-placeholder');
  if (!container) return;
  
  // Aggregate all colleges from coursesData
  let list = [];
  
  Object.keys(coursesData).forEach(key => {
    const course = coursesData[key];
    
    // Categorize
    let category = 'other';
    if (key === 'mbbs' || key === 'md-ms') category = 'medical';
    else if (key === 'bds' || key === 'mds') category = 'medical'; // Grouped for simplicity
    else if (key === 'engineering') category = 'engineering';
    else if (key === 'bba' || key === 'bcom') category = 'management';
    else if (key === 'nursing' || key === 'paramedical') category = 'paramedical';
    else if (key === 'law' || key === 'psychology' || key === 'journalism') category = 'law';
    
    course.colleges.forEach(name => {
      // Avoid duplicates
      if (!list.find(x => x.name === name)) {
        list.push({
          name: name,
          courseName: course.title.replace(' Admission Guidance', ''),
          slug: course.slug,
          category: category
        });
      }
    });
  });
  
  // Filter by category
  if (activeCollegesFilter !== 'all') {
    list = list.filter(x => x.category === activeCollegesFilter);
  }
  
  // Filter by search query
  if (query) {
    list = list.filter(x => x.name.toLowerCase().includes(query) || x.courseName.toLowerCase().includes(query));
  }
  
  if (list.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No colleges found matching search criteria.</div>`;
    return;
  }
  
  let cardsHtml = '';
  list.forEach(c => {
    cardsHtml += `
      <div class="glass-card" style="padding: 24px; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <span style="font-size: 0.7rem; background-color: rgba(0, 168, 168, 0.1); color: var(--secondary-color); font-weight:700; padding: 4px 10px; border-radius: 20px; text-transform: uppercase;">${c.category}</span>
          <h4 style="margin: 12px 0 6px 0; font-size: 1.1rem; color: var(--primary-color); line-height: 1.3;">${c.name}</h4>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 16px;">Primary Stream: ${c.courseName}</p>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 12px;">
          <a href="#courses/${c.slug}" style="font-size: 0.85rem; font-weight:600;">Course Guide</a>
          <button class="btn btn-primary btn-sm" style="font-size: 0.75rem; padding: 6px 14px; border-radius: 15px;" onclick="openLeadModal('${c.name} - Direct Admission Inquiry', '${c.courseName}')">Inquire Seat</button>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = cardsHtml;
}

// --- 3.6 BLOGS DIRECTORY PAGE RENDERER ---
function renderBlogs() {
  updateSEO(
    'Career Guides & Admission Blogs',
    'Stay updated with the latest educational articles, career guides, NEET counselling procedures, and KCET registration procedures from Apex Learning Network.'
  );
  
  let html = `
    <section class="section-padding" style="background-color: var(--bg-main); padding-top: 130px;">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">Educational Guides & News</h1>
          <p class="section-subtitle">Read complete, career-focused analyses written by senior admissions specialists.</p>
        </div>
        
        <div class="reviews-filter-bar">
          <button class="filter-btn active" id="blog-filter-all" onclick="filterBlogs('all')">All Categories</button>
          <button class="filter-btn" id="blog-filter-technology" onclick="filterBlogs('Technology')">Technology</button>
          <button class="filter-btn" id="blog-filter-healthcare" onclick="filterBlogs('Healthcare')">Healthcare</button>
          <button class="filter-btn" id="blog-filter-education" onclick="filterBlogs('Education')">Admissions & Education</button>
          <button class="filter-btn" id="blog-filter-humanities" onclick="filterBlogs('Humanities')">Humanities & Media</button>
        </div>
        
        <div style="max-width: 600px; margin: 0 auto 40px auto;">
          <input type="text" id="blog-search-input" class="search-input" style="width: 100%; height: 50px; border-radius: 25px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); padding-left: 24px;" placeholder="Search blog titles and keywords..." oninput="runBlogsSearch()">
        </div>
        
        <div class="blogs-grid" id="blogs-directory-placeholder">
          <!-- Populated dynamically -->
        </div>
      </div>
    </section>
  `;
  
  appView.innerHTML = html;
  
  runBlogsSearch();
}

let activeBlogCategory = 'all';

function filterBlogs(cat) {
  activeBlogCategory = cat;
  
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    if (btn.id === `blog-filter-${cat.toLowerCase().replace(/[^a-z]/g, '')}`) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  runBlogsSearch();
}

function runBlogsSearch() {
  const query = document.getElementById('blog-search-input') ? document.getElementById('blog-search-input').value.toLowerCase().trim() : '';
  const container = document.getElementById('blogs-directory-placeholder');
  if (!container) return;
  
  let list = [...blogsData];
  
  if (activeBlogCategory !== 'all') {
    list = list.filter(x => x.category === activeBlogCategory);
  }
  
  if (query) {
    list = list.filter(x => x.title.toLowerCase().includes(query) || x.summary.toLowerCase().includes(query) || x.keywords.toLowerCase().includes(query));
  }
  
  if (list.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No blog posts found matching search criteria.</div>`;
    return;
  }
  
  let cardsHtml = '';
  list.forEach(b => {
    cardsHtml += `
      <div class="blog-card">
        <div class="blog-img-placeholder">
          <span class="blog-category">${b.category}</span>
          <i class="fa-solid fa-newspaper"></i>
        </div>
        <div class="blog-body">
          <div class="blog-meta">
            <span><i class="fa-regular fa-calendar-days"></i> ${b.date}</span>
            <span><i class="fa-regular fa-clock"></i> ${b.readTime}</span>
          </div>
          <h3>${b.title}</h3>
          <p>${b.summary}</p>
          <a href="#blogs/${b.slug}" class="blog-read-more">Read Full Post <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = cardsHtml;
}

// --- 3.7 BLOG READER VIEW PAGE RENDERER ---
function renderBlogReader(slug) {
  const blog = blogsData.find(x => x.slug === slug);
  if (!blog) {
    appView.innerHTML = `<div class="container text-center" style="padding: 150px 0;"><h2>Blog Post Not Found</h2><a href="#blogs">Back to Blogs</a></div>`;
    return;
  }
  
  updateSEO(
    blog.title,
    blog.metaDescription,
    `blogs/${slug}`
  );
  
  let faqsHtml = '';
  blog.faqs.forEach((faq, index) => {
    faqsHtml += `
      <div class="blog-faq-item">
        <h4>Q: ${faq.q}</h4>
        <p>A: ${faq.a}</p>
      </div>
    `;
  });
  
  appView.innerHTML = `
    <section class="section-padding" style="background-color: var(--bg-main); padding-top: 130px;">
      <div class="container">
        <div style="margin-bottom: 24px;">
          <a href="#blogs" style="font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 6px;"><i class="fa-solid fa-arrow-left"></i> Back to Blogs</a>
        </div>
        
        <article class="blog-reader-container">
          <div class="blog-header">
            <span style="font-size: 0.75rem; background-color: rgba(0, 168, 168, 0.1); color: var(--secondary-color); font-weight:700; padding: 4px 12px; border-radius: 20px; text-transform: uppercase;">${blog.category}</span>
            <h1 style="margin-top: 16px;">${blog.title}</h1>
            <div class="blog-meta" style="margin-bottom: 0;">
              <span><i class="fa-regular fa-calendar-days"></i> Published: ${blog.date}</span>
              <span><i class="fa-regular fa-clock"></i> Reading Time: ${blog.readTime}</span>
              <span><i class="fa-solid fa-tag"></i> Keywords: ${blog.keywords.split(',')[0]}</span>
            </div>
          </div>
          
          <div class="blog-reader-content">
            ${blog.content}
          </div>
          
          <div class="blog-faq-wrapper">
            <h3 style="margin-bottom: 24px; font-size: 1.4rem; color: var(--primary-color);">Frequently Asked Questions</h3>
            <div>
              ${faqsHtml}
            </div>
          </div>
          
          <div class="glass-card text-center" style="background: rgba(15, 76, 129, 0.04); border-color: rgba(15, 76, 129, 0.1); margin-top: 48px; padding: 32px;">
            <h3 style="font-size: 1.3rem; margin-bottom: 8px;">Confused about your career pathway?</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 20px; max-width: 500px; margin-left:auto; margin-right:auto;">
              Connect with senior education consultants at Apex for a free admissions strategy report.
            </p>
            <button class="btn btn-primary" onclick="openLeadModal('Counselling inquiry - Blog: ${blog.title}')">Get Free Consultation</button>
          </div>
        </article>
      </div>
    </section>
  `;
}

// --- 3.8 TESTIMONIALS & REVIEWS PAGE RENDERER ---
function renderReviews() {
  updateSEO(
    'Student Reviews & Testimonials',
    'Read real success stories of engineering, MBBS, and BBA students we\'ve helped place in Bangalore\'s top institutions.'
  );
  
  let html = `
    <section class="section-padding" style="background-color: var(--bg-main); padding-top: 130px;">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">Verified Student Success Stories</h1>
          <p class="section-subtitle">Explore realistic, verified testimonials from parents and students across different streams.</p>
        </div>
        
        <div class="reviews-filter-bar">
          <button class="filter-btn active" id="rev-filter-all" onclick="filterReviews('all')">All Reviews</button>
          <button class="filter-btn" id="rev-filter-medical" onclick="filterReviews('Medical')">Medical & Dental</button>
          <button class="filter-btn" id="rev-filter-engineering" onclick="filterReviews('Engineering')">Engineering</button>
          <button class="filter-btn" id="rev-filter-management" onclick="filterReviews('Management')">Business & Commerce</button>
          <button class="filter-btn" id="rev-filter-paramedical" onclick="filterReviews('Paramedical')">Nursing & Paramedical</button>
          <button class="filter-btn" id="rev-filter-law" onclick="filterReviews('Law')">Law</button>
          <button class="filter-btn" id="rev-filter-humanities" onclick="filterReviews('Humanities')">Humanities</button>
        </div>
        
        <div class="reviews-grid" id="reviews-directory-placeholder" style="margin-bottom: 60px;">
          <!-- Loaded dynamically -->
        </div>
        
        <!-- Review Submission Card -->
        <div class="glass-card" style="max-width: 600px; margin: 0 auto; padding: 40px;">
          <h3 class="text-center" style="margin-bottom: 8px;">Submit Your Placement Review</h3>
          <p class="text-center" style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 24px;">Helped by our counselling? Share your story with prospective students.</p>
          
          <form onsubmit="handleReviewSubmit(event)">
            <div class="form-group">
              <label for="rev-name">Full Name *</label>
              <input type="text" id="rev-name" class="form-control" placeholder="Your name" required>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
              <div class="form-group">
                <label for="rev-course">Course Studied *</label>
                <input type="text" id="rev-course" class="form-control" placeholder="e.g. MBBS, CSE" required>
              </div>
              <div class="form-group">
                <label for="rev-college">Allocated College *</label>
                <input type="text" id="rev-college" class="form-control" placeholder="e.g. RVCE, St John's" required>
              </div>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
              <div class="form-group">
                <label for="rev-cat">Review Category *</label>
                <select id="rev-cat" class="form-control" required>
                  <option value="Medical">Medical / Dental</option>
                  <option value="Engineering" selected>Engineering</option>
                  <option value="Management">Business / Commerce</option>
                  <option value="Paramedical">Nursing / Paramedical</option>
                  <option value="Law">Law</option>
                  <option value="Humanities">Humanities</option>
                </select>
              </div>
              <div class="form-group">
                <label for="rev-rating">Star Rating *</label>
                <select id="rev-rating" class="form-control" required>
                  <option value="5">★★★★★ (5 Stars)</option>
                  <option value="4">★★★★☆ (4 Stars)</option>
                  <option value="3">★★★☆☆ (3 Stars)</option>
                </select>
              </div>
            </div>
            
            <div class="form-group">
              <label for="rev-text">Your Review Details *</label>
              <textarea id="rev-text" class="form-control" rows="4" placeholder="Describe how our counselling team helped you secure your admission..." required></textarea>
            </div>
            
            <button type="submit" class="btn btn-secondary" style="width: 100%; border-radius: 8px;">Submit Review Details</button>
          </form>
        </div>
      </div>
    </section>
  `;
  
  appView.innerHTML = html;
  
  renderReviewsList('all');
}

let activeReviewsFilter = 'all';

function filterReviews(cat) {
  activeReviewsFilter = cat;
  
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    if (btn.id === `rev-filter-${cat.toLowerCase()}`) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  renderReviewsList(cat);
}

function renderReviewsList(cat) {
  const container = document.getElementById('reviews-directory-placeholder');
  if (!container) return;
  
  let list = [...reviewsData];
  if (cat !== 'all') {
    list = list.filter(x => x.tag === cat);
  }
  
  let rHtml = '';
  list.forEach(r => {
    let stars = '';
    for (let s = 0; s < r.rating; s++) {
      stars += '<i class="fa-solid fa-star"></i>';
    }
    rHtml += `
      <div class="review-card" style="min-height: auto;">
        <div>
          <div class="review-stars">${stars}</div>
          <p class="review-text" style="font-size: 0.9rem; margin-bottom: 16px;">"${r.review}"</p>
        </div>
        <div class="review-author" style="margin-top: 10px;">
          <div class="author-avatar">${r.name.charAt(0)}</div>
          <div class="author-info">
            <h4>${r.name}</h4>
            <p>${r.course} - ${r.college}</p>
          </div>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = rHtml;
}

function handleReviewSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('rev-name').value;
  const course = document.getElementById('rev-course').value;
  const college = document.getElementById('rev-college').value;
  const cat = document.getElementById('rev-cat').value;
  const rating = parseInt(document.getElementById('rev-rating').value);
  const text = document.getElementById('rev-text').value;
  
  // Add to in-memory dataset
  reviewsData.unshift({
    name: name,
    course: course,
    college: college,
    rating: rating,
    review: text,
    tag: cat
  });
  
  // Clear form
  e.target.reset();
  
  // Show thank you alert
  alert('Thank you for sharing your experience! Your review has been added to our records and is visible on this page.');
  
  // Re-render
  filterReviews('all');
}

// --- 3.9 COMPLETE FAQ DIRECTORY PAGE RENDERER ---
function renderFaq() {
  updateSEO(
    'Admission FAQs - Frequently Asked Questions',
    'Find answers to general questions about KCET, COMEDK choice filling, medical seats matrix, and Bangalore direct admission procedures.'
  );
  
  const catalogFaqs = [
    {
      "q": "What is direct admission and how does it work?",
      "a": "Direct admission refers to securing seats under the Management Quota or NRI Quota in private self-financing colleges. Candidates must meet the basic eligibility criteria set by university regulators, but do not require high merit ranks."
    },
    {
      "q": "Is qualifying in NEET mandatory for MBBS and BDS Management Quota?",
      "a": "Yes, NEET qualification is absolutely mandatory. Under Supreme Court directives, no medical or dental seat in India (including private, Deemed, and NRI seats) can be allocated to a non-qualified candidate."
    },
    {
      "q": "What is the fee difference between Government Quota and Management Quota?",
      "a": "Government quota seats in private colleges have highly subsidized fees regulated by state committees. Management quota seats have higher fees set directly by university boards to support institutional operations."
    },
    {
      "q": "Can non-Karnataka students participate in KCET counselling?",
      "a": "Generally no. KCET is restricted to students who satisfy Karnataka domicile criteria (e.g. studied 7+ years in Karnataka). Students from other states can apply via COMEDK for engineering, or MCC/KEA Open quota for medical/dental seats."
    },
    {
      "q": "What is COMEDK choice filling?",
      "a": "COMEDK choice filling is a critical online process during engineering counselling where candidates list their preferred colleges and branches in order of priority. Placement allotment depends directly on this list."
    },
    {
      "q": "Are B.Sc. Nursing admissions merit-based or rank-based?",
      "a": "In Karnataka, B.Sc. Nursing admissions in private colleges are primarily merit-based (marks in Physics, Chemistry, Biology in 12th Board) or through state-level registrations. NEET is not mandatory."
    },
    {
      "q": "What documentation is required during KEA medical counselling?",
      "a": "You will need: NEET admit card & scorecard, 10th and 12th marks sheets, Domicile certificate (if applicable), Income/Caste certificates (if claiming reservations), Study certificates, and passport-size photographs."
    },
    {
      "q": "Can I open an independent clinic after finishing BDS?",
      "a": "Yes. Upon completing your BDS degree and mandatory 1-year internship, you can register with the Dental Council of India (DCI) and set up your private dental clinic."
    },
    {
      "q": "What is the difference between Christ University's BBA programs?",
      "a": "Christ University offers core BBA, BBA Honours, and integrated BBA options (Finance, Business Analytics). Selection includes their aptitude test (CUET), micro-presentations, and personal interviews."
    },
    {
      "q": "Does your consultancy guarantee seats in colleges?",
      "a": "We provide legal guidance, cutoff trends analysis, and options allocation strategies which maximize admission chances. We assist in registering through proper legal quotas. We do not provide illegal seat guarantees."
    }
  ];
  
  let faqHtml = '';
  catalogFaqs.forEach((faq, index) => {
    faqHtml += `
      <div class="faq-item">
        <div class="faq-question" onclick="toggleFaqAccordion(${index})">
          <h4>${faq.q}</h4>
          <span class="faq-toggle-icon" id="faq-icon-${index}">+</span>
        </div>
        <div class="faq-answer" id="faq-ans-${index}">
          <p>${faq.a}</p>
        </div>
      </div>
    `;
  });
  
  appView.innerHTML = `
    <section class="section-padding faq-section" style="padding-top: 130px;">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">Frequently Asked Questions</h1>
          <p class="section-subtitle">Have questions about admissions, fees, quotas, or counselling? Check our comprehensive guide below.</p>
        </div>
        
        <div class="faq-wrapper">
          ${faqHtml}
        </div>
      </div>
    </section>
  `;
}

// FAQ accordion toggles
function toggleFaqAccordion(index) {
  const answer = document.getElementById(`faq-ans-${index}`);
  const icon = document.getElementById(`faq-icon-${index}`);
  const item = answer.parentElement;
  
  if (answer.style.maxHeight && answer.style.maxHeight !== '0px') {
    answer.style.maxHeight = '0px';
    item.classList.remove('active');
  } else {
    answer.style.maxHeight = answer.scrollHeight + 'px';
    item.classList.add('active');
  }
}

// --- 3.10 CONTACT US PAGE RENDERER ---
function renderContact() {
  updateSEO(
    'Contact Us - Apex Admissions Helpline',
    'Get in touch with Apex Learning Network admissions helpline. Call +91 60024 52250 or email apexlearningnetworks@gmail.com for counselling assistance.'
  );
  
  appView.innerHTML = `
    <section class="section-padding" style="background-color: var(--bg-main); padding-top: 130px;">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">Get in Touch</h1>
          <p class="section-subtitle">Reach out to our central admissions office for instant support, fee schedules, or seat bookings.</p>
        </div>
        
        <div class="contact-grid">
          <!-- Office Contacts -->
          <div class="contact-info">
            <h3 style="font-size: 1.5rem; color: var(--primary-color); margin-bottom: 12px;">Office Information</h3>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 24px;">Our team is available 7 days a week from 9:00 AM to 8:00 PM to assist you.</p>
            
            <div class="contact-item">
              <div class="contact-item-icon"><i class="fa-solid fa-phone"></i></div>
              <div class="contact-item-details">
                <h4>Admissions Helplines</h4>
                <p><a href="tel:+916002452250">+91 60024 52250</a> (Call & WhatsApp)</p>
                <p><a href="tel:+916003452250">+91 60034 52250</a> (Helpline)</p>
              </div>
            </div>
            
            <div class="contact-item">
              <div class="contact-item-icon"><i class="fa-solid fa-envelope"></i></div>
              <div class="contact-item-details">
                <h4>Email Admissions</h4>
                <p><a href="mailto:apexlearningnetworks@gmail.com">apexlearningnetworks@gmail.com</a></p>
              </div>
            </div>
            
            <div class="contact-item">
              <div class="contact-item-icon"><i class="fa-solid fa-location-dot"></i></div>
              <div class="contact-item-details">
                <h4>Office Location</h4>
                <p>Infantry Road, Near KEA Office, Tasker Town, Bangalore, Karnataka 560001</p>
              </div>
            </div>
            
            <!-- Styled SVG Map mockup -->
            <div style="border-radius: var(--border-radius-md); overflow:hidden; border: 1px solid rgba(0,0,0,0.08); box-shadow: 0 4px 15px rgba(0,0,0,0.03);">
              <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" style="background-color: #E2E8F0; width:100%; display:block;">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                <!-- Road Representation -->
                <path d="M 0,100 L 400,100" stroke="#CBD5E1" stroke-width="32" fill="none" />
                <path d="M 120,0 L 120,200" stroke="#CBD5E1" stroke-width="24" fill="none" />
                <!-- Road Lines -->
                <path d="M 0,100 L 400,100" stroke="white" stroke-dasharray="10, 10" stroke-width="2" fill="none" />
                <path d="M 120,0 L 120,200" stroke="white" stroke-dasharray="10, 10" stroke-width="2" fill="none" />
                <!-- Label text -->
                <text x="10" y="80" fill="#64748B" font-family="sans-serif" font-size="10" font-weight="700">INFANTRY ROAD</text>
                <text x="135" y="30" fill="#64748B" font-family="sans-serif" font-size="10" font-weight="700">TO KEA OFFICE</text>
                <!-- Location pin -->
                <circle cx="200" cy="100" r="16" fill="rgba(15, 76, 129, 0.2)" />
                <circle cx="200" cy="100" r="8" fill="var(--primary-color)" />
                <!-- Card Badge on map -->
                <rect x="220" y="60" width="160" height="50" rx="8" fill="white" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.1))"/>
                <text x="230" y="80" fill="var(--primary-color)" font-family="sans-serif" font-size="10" font-weight="700">APEX LEARNING</text>
                <text x="230" y="95" fill="#64748B" font-family="sans-serif" font-size="8">Infantry Road Office</text>
              </svg>
            </div>
          </div>
          
          <!-- Detailed Lead Form -->
          <div class="contact-form-box">
            <h3 style="font-size: 1.5rem; margin-bottom: 8px;">Request Callback</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 24px;">Complete the secure form below to start your free educational appraisal.</p>
            
            <form id="contact-page-form" onsubmit="handleLeadSubmit(event, 'contact')">
              <input type="hidden" id="contact-lead-source" value="Contact Us Page Form">
              
              <div class="form-group">
                <label for="contact-name">Student Name *</label>
                <input type="text" id="contact-name" class="form-control" placeholder="Enter student's full name" required>
              </div>
              
              <div class="form-group">
                <label for="contact-phone">Mobile Number *</label>
                <input type="tel" id="contact-phone" class="form-control" placeholder="10-digit mobile number" pattern="[0-9]{10}" required>
              </div>
              
              <div class="form-group">
                <label for="contact-email">Email Address *</label>
                <input type="email" id="contact-email" class="form-control" placeholder="student@example.com" required>
              </div>
              
              <div class="form-group">
                <label for="contact-course">Course Interested In *</label>
                <select id="contact-course" class="form-control" required>
                  <option value="" disabled selected>Select Course</option>
                  <option value="MBBS">MBBS Admissions</option>
                  <option value="BDS">BDS Admissions</option>
                  <option value="MD/MS">MD/MS Admissions</option>
                  <option value="MDS">MDS Admissions</option>
                  <option value="Engineering">Engineering Admissions</option>
                  <option value="BBA">BBA Admissions</option>
                  <option value="BCom">B.Com Admissions</option>
                  <option value="Law">Law Admissions</option>
                  <option value="Psychology">Psychology Admissions</option>
                  <option value="Journalism">Journalism & Mass Comm</option>
                  <option value="Nursing">Nursing Admissions</option>
                  <option value="Paramedical">Paramedical & Allied Health</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="contact-college">Preferred College (Optional)</label>
                <input type="text" id="contact-college" class="form-control" placeholder="e.g. RVCE, St. John's, Christ University">
              </div>
              
              <div class="form-group">
                <label for="contact-message">Message Details (Optional)</label>
                <textarea id="contact-message" class="form-control" rows="4" placeholder="Mention marks, budgeting targets, or special assistance needed..."></textarea>
              </div>
              
              <button type="submit" class="btn btn-secondary" style="width: 100%; border-radius: 8px; font-weight: 600;">Request Free Callback</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

// --- 3.11 PRIVACY POLICY ---
function renderPrivacy() {
  updateSEO(
    'Privacy Policy',
    'Understand how Apex Learning Network collects, secures, and handles student lead registrations.'
  );
  
  appView.innerHTML = `
    <section class="section-padding" style="background-color: white; padding-top: 130px;">
      <div class="container" style="max-width: 800px;">
        <h1 style="margin-bottom: 20px;">Privacy Policy</h1>
        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 30px;">Last Updated: June 6, 2026</p>
        
        <div style="color: var(--text-dark); line-height: 1.7; font-size: 0.95rem;">
          <p style="margin-bottom: 16px;">
            At Apex Learning Network, accessible from this website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Apex Learning Network and how we use it.
          </p>
          <h3 style="margin: 24px 0 12px 0;">Information We Collect</h3>
          <p style="margin-bottom: 16px;">
            The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
          </p>
          <p style="margin-bottom: 16px;">
            If you contact us directly or fill out a form, we may receive details such as your name, email address, phone number, academic records, and the contents of any message you send.
          </p>
          
          <h3 style="margin: 24px 0 12px 0;">How We Use Your Information</h3>
          <p style="margin-bottom: 16px;">We use the collected details to:</p>
          <ul style="margin-left: 20px; margin-bottom: 16px;">
            <li>Provide, operate, and maintain our website services.</li>
            <li>Improve, personalize, and expand our educational advisory.</li>
            <li>Understand and analyze how you navigate our pages.</li>
            <li>Communicate with you regarding admission details, document clearances, and fee structures.</li>
            <li>Process your inquiries and match you with partner colleges.</li>
          </ul>
          
          <h3 style="margin: 24px 0 12px 0;">Data Security</h3>
          <p style="margin-bottom: 16px;">
            We implement industry-standard electronic security measures to safeguard student records. We do not sell or lease student contact numbers to independent third-party marketers. All data is exclusively utilized for your requested college admission purposes.
          </p>
        </div>
      </div>
    </section>
  `;
}

// --- 3.12 TERMS & CONDITIONS ---
function renderTerms() {
  updateSEO(
    'Terms & Conditions',
    'Review the terms of service governing educational advisory consultancies with Apex Learning Network.'
  );
  
  appView.innerHTML = `
    <section class="section-padding" style="background-color: white; padding-top: 130px;">
      <div class="container" style="max-width: 800px;">
        <h1 style="margin-bottom: 20px;">Terms & Conditions</h1>
        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 30px;">Last Updated: June 6, 2026</p>
        
        <div style="color: var(--text-dark); line-height: 1.7; font-size: 0.95rem;">
          <p style="margin-bottom: 16px;">
            Welcome to Apex Learning Network. These terms and conditions outline the rules and regulations for the use of Apex Learning Network's educational advisory services.
          </p>
          
          <h3 style="margin: 24px 0 12px 0;">Admissions Disclaimer</h3>
          <p style="margin-bottom: 16px;">
            Apex Learning Network is an independent educational consulting firm. We provide guidance, seat availability lists, fee structure breakdowns, and counselling support. 
          </p>
          <p style="margin-bottom: 16px; font-weight: 500; color: var(--primary-color);">
            IMPORTANT: We do not hold power to allocate seats directly, nor do we bypass state/national counselling rules (like NEET or KCET). Final seat allotments are conducted by respective regulatory boards and college managements.
          </p>
          
          <h3 style="margin: 24px 0 12px 0;">Payments and Fees</h3>
          <p style="margin-bottom: 16px;">
            Our primary career advising sessions are completely free of charge. Respective college fees, tuition structures, hostelry payments, and registration sums must be paid by the student directly to official university bank accounts. We are not liable for any private transactions completed outside university portals.
          </p>
          
          <h3 style="margin: 24px 0 12px 0;">Limitation of Liability</h3>
          <p style="margin-bottom: 16px;">
            While we strive to compile accurate, verified cutoff parameters and pricing schedules, college fee structures are subject to sudden shifts by state panels. Apex Learning Network is not responsible for variations in official fee structures announced after counselling registration.
          </p>
        </div>
      </div>
    </section>
  `;
}

/* ==========================================================================
   4. INTERACTIVE TOOL COMPONENT LOGIC
   ========================================================================== */

// --- 4.1 ELIGIBILITY CALCULATOR LOGIC ---
function toggleCalcFields() {
  const field = document.getElementById('calc-field').value;
  const neetGroup = document.getElementById('calc-neet-group');
  const scoreLabel = document.getElementById('calc-score-label');
  
  if (field === 'medical' || field === 'dental') {
    neetGroup.style.display = 'block';
    scoreLabel.textContent = '12th Biology Score (%)';
  } else {
    neetGroup.style.display = 'none';
    scoreLabel.textContent = '12th Board Score (%)';
  }
  
  // Hide previous result
  const resultBox = document.getElementById('calc-result-box');
  if (resultBox) resultBox.style.display = 'none';
}

function runEligibilityCheck() {
  const field = document.getElementById('calc-field').value;
  const score = parseFloat(document.getElementById('calc-percentage').value);
  const neet = parseFloat(document.getElementById('calc-neet').value);
  
  const resultBox = document.getElementById('calc-result-box');
  const resultHeader = document.getElementById('calc-result-header');
  const resultText = document.getElementById('calc-result-text');
  
  if (!score || isNaN(score)) {
    alert('Please enter a valid 12th Board Score percentage.');
    return;
  }
  
  let status = 'Counselling Required';
  let message = '';
  let color = 'var(--text-dark)';
  
  if (field === 'medical' || field === 'dental') {
    if (!neet || isNaN(neet)) {
      alert('NEET Score is mandatory to calculate medical/dental eligibility.');
      return;
    }
    
    if (neet >= 550) {
      status = 'High Government/Merit Eligibility';
      message = 'Excellent NEET score! You have high probability for government/subsidized merit seats in premier medical institutions.';
      color = 'var(--secondary-color)';
    } else if (neet >= 350) {
      status = 'Strong Private College Eligibility';
      message = 'Good score. You have strong options for merit/semi-government seats in reputed private medical colleges in Karnataka.';
      color = 'var(--secondary-color)';
    } else if (neet >= 137) { // Standard qualifying cutoff threshold
      status = 'Management Quota / Counselling Eligible';
      message = 'You are NEET-qualified. Eligible to secure private college seats via Management Quota or KEA general rounds. Counselling assistance is recommended.';
      color = 'var(--accent-color)';
    } else {
      status = 'Not Qualified';
      message = 'NEET score falls below historical qualifying cutoffs. Admission in clinical streams is restricted. Consider Allied Health or Biotechnology options.';
      color = 'red';
    }
  } else if (field === 'engineering') {
    if (score >= 80) {
      status = 'High Merit Eligibility';
      message = 'Excellent board score. Eligible for top-tier Bangalore colleges (RVCE, BMS, Ramaiah) via COMEDK or KCET rounds.';
      color = 'var(--secondary-color)';
    } else if (score >= 60) {
      status = 'Medium Eligibility - Choice Filling Crucial';
      message = 'Good score. Possibilities in reputed Bangalore institutes (NMIT, CMRIT, NHCE). Strategic COMEDK choice-filling is required.';
      color = 'var(--secondary-color)';
    } else if (score >= 45) {
      status = 'Direct Management Quota Eligible';
      message = 'Fulfills basic AICTE criteria. Eligible for direct admission under Management Quota in selected streams. Contact us for specific college allotments.';
      color = 'var(--accent-color)';
    } else {
      status = 'Eligibility Restrained';
      message = 'Marks fall below standard engineering aggregate requirements. Let us help you explore alternative diploma or technical B.Sc programs.';
      color = 'red';
    }
  } else { // Management / Law / Humanities / Nursing
    if (score >= 75) {
      status = 'Premium College Eligibility';
      message = 'Outstanding academic records. Strong chances to secure direct seats in Christ University, St. Joseph\'s, or Mount Carmel College.';
      color = 'var(--secondary-color)';
    } else if (score >= 50) {
      status = 'Reputed Private College Eligible';
      message = 'Good scores. Eligible for direct admissions in Presidency, Jain University, or Reva University. Free counselling recommended.';
      color = 'var(--secondary-color)';
    } else {
      status = 'Management Quota counselling recommended';
      message = 'Eligible for direct admission seats in leading private trusts in Bangalore. Let our experts assist you with choice-making.';
      color = 'var(--accent-color)';
    }
  }
  
  resultHeader.textContent = status;
  resultHeader.style.color = color;
  resultText.textContent = message;
  resultBox.style.display = 'block';
}

// --- 4.2 COLLEGE FINDER LOGIC ---
function runFinderSearch() {
  const query = document.getElementById('finder-search') ? document.getElementById('finder-search').value.toLowerCase().trim() : '';
  const container = document.getElementById('finder-results-placeholder');
  if (!container) return;
  
  // Aggregate all colleges from coursesData
  let list = [];
  Object.keys(coursesData).forEach(key => {
    const course = coursesData[key];
    course.colleges.forEach(name => {
      // Avoid duplicate names
      if (!list.find(x => x.name === name)) {
        list.push({
          name: name,
          courseName: course.title.replace(' Admission Guidance', ''),
          slug: course.slug
        });
      }
    });
  });
  
  // Apply filter query
  if (query) {
    list = list.filter(x => x.name.toLowerCase().includes(query) || x.courseName.toLowerCase().includes(query));
  }
  
  // Limit to 5 results for home page display
  const limitList = list.slice(0, 5);
  
  if (limitList.length === 0) {
    container.innerHTML = `<div style="padding: 20px; text-align: center; color: var(--text-muted); font-size: 0.85rem;">No colleges found. Try typing another term.</div>`;
    return;
  }
  
  let listHtml = '';
  limitList.forEach(item => {
    listHtml += `
      <div class="finder-item" onclick="openLeadModal('${item.name} - Finder Query', '${item.courseName}')">
        <div class="finder-item-course">${item.courseName}</div>
        <div class="finder-item-title">${item.name}</div>
      </div>
    `;
  });
  
  container.innerHTML = listHtml;
}

/* ==========================================================================
   5. LEAD CAPTURE & MODAL HANDLING
   ========================================================================== */

// Open Global Lead Modal
window.openLeadModal = function(source, coursePref = '') {
  const modal = document.getElementById('lead-modal');
  const sourceInput = document.getElementById('modal-lead-source');
  const courseSelect = document.getElementById('modal-course');
  const titleEl = document.getElementById('modal-form-title');
  
  if (!modal) return;
  
  sourceInput.value = source;
  titleEl.textContent = source.includes('Colleges') || source.includes('Finder') ? 'Request College Seat Report' : 'Free Career Counselling';
  
  // Auto-fill course dropdown if possible
  if (coursePref) {
    for (let i = 0; i < courseSelect.options.length; i++) {
      if (coursePref.toLowerCase().includes(courseSelect.options[i].value.toLowerCase())) {
        courseSelect.selectedIndex = i;
        break;
      }
    }
  }
  
  modal.classList.add('open');
};

// Close Global Lead Modal
window.closeLeadModal = function() {
  const modal = document.getElementById('lead-modal');
  if (modal) modal.classList.remove('open');
};

// Simulated Lead Submissions
window.handleLeadSubmit = function(e, type) {
  e.preventDefault();
  
  let name = '';
  let phone = '';
  let email = '';
  let course = '';
  let college = '';
  let source = 'Inquiry Form';
  
  if (type === 'modal') {
    name = document.getElementById('modal-name').value;
    phone = document.getElementById('modal-phone').value;
    email = document.getElementById('modal-email').value;
    course = document.getElementById('modal-course').value;
    college = document.getElementById('modal-college').value;
    source = document.getElementById('modal-lead-source').value;
    closeLeadModal();
  } else if (type === 'footer') {
    name = document.getElementById('footer-name').value;
    phone = document.getElementById('footer-phone').value;
    email = document.getElementById('footer-email').value;
    course = document.getElementById('footer-course').value;
    college = document.getElementById('footer-college').value;
    source = document.getElementById('footer-lead-source').value;
  } else if (type === 'contact') {
    name = document.getElementById('contact-name').value;
    phone = document.getElementById('contact-phone').value;
    email = document.getElementById('contact-email').value;
    course = document.getElementById('contact-course').value;
    college = document.getElementById('contact-college').value;
    source = document.getElementById('contact-lead-source').value;
  } else if (type === 'sidebar') {
    name = document.getElementById('sidebar-name').value;
    phone = document.getElementById('sidebar-phone').value;
    email = document.getElementById('sidebar-email').value;
    course = document.getElementById('sidebar-course').value;
    college = 'Detailed Sidebar card';
    source = 'Course details sidebar';
  }
  
  // Clear the active form elements
  e.target.reset();
  
  // Log simulated webhook endpoint delivery
  console.log(`[LEAD RECEIVED]: Source: ${source} | Name: ${name} | Phone: ${phone} | Email: ${email} | Course: ${course} | College: ${college}`);
  
  // Show customized success message
  openSuccessModal(name, course, phone);
};

function openSuccessModal(name, course, phone) {
  const successModal = document.getElementById('success-modal');
  document.getElementById('success-user-name').textContent = name;
  document.getElementById('success-user-course').textContent = course;
  document.getElementById('success-user-phone').textContent = phone;
  
  if (successModal) {
    successModal.classList.add('open');
  }
}

window.closeSuccessModal = function() {
  const successModal = document.getElementById('success-modal');
  if (successModal) {
    successModal.classList.remove('open');
  }
};
