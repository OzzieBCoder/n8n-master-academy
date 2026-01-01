// N8n Master Academy - Main Application Logic with Smart Progression
// Enhanced with prerequisite auto-completion

class N8nAcademy {
  constructor() {
    this.currentLevel = 'beginner';
    this.currentProject = null;
    this.completedProjects = new Set();
    this.quizResults = {};
    this.settings = {
      smartProgression: true, // Enable smart progression by default
      darkMode: false
    };
    this.lastSyncTime = null;
    this.syncStatus = 'idle'; // idle, syncing, synced, error, offline
    
    this.init();
  }
  
  async init() {
    // Load settings
    this.loadSettings();
    
    // Apply dark mode if enabled
    if (this.settings.darkMode) {
      document.body.classList.add('dark-mode');
    }
    
    // Initialize Supabase
    await supabaseService.initialize();
    
    // Check for existing session
    const hasSession = await supabaseService.restoreSession();
    
    if (hasSession) {
      // Load data from Supabase
      await this.loadFromSupabase();
      this.hideLoginModal();
      this.updateUserInfo();
    } else {
      // Check localStorage for any local data
      this.loadFromLocalStorage();
      // Show login modal
      this.showLoginModal();
    }
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Render initial view
    this.renderLevelSelection();
    this.updateProgressBar();
    this.updateAchievements();
    
    // Update sync status
    this.updateSyncStatus();
  }
  
  setupEventListeners() {
    // Level selection
    document.querySelectorAll('.level-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const level = e.currentTarget.dataset.level;
        this.selectLevel(level);
      });
    });
    
    // Tab navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = e.currentTarget.dataset.tab;
        this.switchTab(tab);
      });
    });
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleLogin();
      });
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.handleLogout());
    }
    
    // Manual sync button
    const syncBtn = document.getElementById('manualSyncBtn');
    if (syncBtn) {
      syncBtn.addEventListener('click', () => this.manualSync());
    }
    
    // Dark mode toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
      darkModeToggle.checked = this.settings.darkMode;
      darkModeToggle.addEventListener('change', (e) => {
        this.toggleDarkMode(e.target.checked);
      });
    }
    
    // Smart progression toggle
    const smartProgressionToggle = document.getElementById('smartProgressionToggle');
    if (smartProgressionToggle) {
      smartProgressionToggle.checked = this.settings.smartProgression;
      smartProgressionToggle.addEventListener('change', (e) => {
        this.settings.smartProgression = e.target.checked;
        this.saveSettings();
      });
    }
    
    // Chatbot
    this.setupChatbot();
    
    // Search functionality
    const searchInput = document.getElementById('projectSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchProjects(e.target.value);
      });
    }
  }
  
  async handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const displayName = document.getElementById('loginDisplayName').value;
    
    if (!email) {
      alert('Please enter your email');
      return;
    }
    
    const loginBtn = document.querySelector('#loginForm button[type="submit"]');
    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';
    
    const result = await supabaseService.login(email, displayName);
    
    if (result.success) {
      // Migrate localStorage data if any exists
      if (this.completedProjects.size > 0) {
        await supabaseService.migrateLocalData();
      }
      
      // Load data from Supabase
      await this.loadFromSupabase();
      
      // Hide modal and update UI
      this.hideLoginModal();
      this.updateUserInfo();
      this.renderLevelSelection();
      this.updateProgressBar();
      
      // Show welcome message
      this.showNotification('Welcome! Your progress will now sync across all devices.', 'success');
    } else {
      alert('Login failed: ' + result.error);
      loginBtn.disabled = false;
      loginBtn.textContent = 'Start Learning';
    }
  }
  
  handleLogout() {
    if (confirm('Are you sure you want to logout? Your progress is saved in the cloud.')) {
      supabaseService.logout();
      
      // Clear local data
      this.completedProjects.clear();
      this.quizResults = {};
      localStorage.removeItem('completedProjects');
      localStorage.removeItem('quizResults');
      
      // Reload page
      location.reload();
    }
  }
  
  updateUserInfo() {
    const user = supabaseService.currentUser;
    if (user) {
      const userInfoDiv = document.getElementById('userInfo');
      if (userInfoDiv) {
        userInfoDiv.innerHTML = `
          <div class="user-details">
            <span class="user-email">${user.display_name || user.email}</span>
            <button id="logoutBtn" class="btn-secondary btn-sm">Logout</button>
          </div>
        `;
        
        // Re-attach logout handler
        document.getElementById('logoutBtn').addEventListener('click', () => this.handleLogout());
      }
    }
  }
  
  showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
      modal.classList.add('active');
    }
  }
  
  hideLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
      modal.classList.remove('active');
    }
  }
  
  async loadFromSupabase() {
    const progressResult = await supabaseService.getAllProgress();
    
    if (progressResult.success && progressResult.data) {
      this.completedProjects.clear();
      progressResult.data.forEach(p => {
        if (p.completed) {
          this.completedProjects.add(p.project_id);
        }
      });
      
      // Also update localStorage for offline access
      this.saveToLocalStorage();
    }
    
    // Load quiz results
    const levels = ['beginner', 'intermediate', 'advanced', 'expert'];
    for (const level of levels) {
      const quizResult = await supabaseService.getQuizResults(level);
      if (quizResult.success && quizResult.data && quizResult.data.length > 0) {
        const passed = quizResult.data.some(r => r.passed);
        this.quizResults[level] = passed;
      }
    }
    
    this.lastSyncTime = new Date();
    this.updateSyncStatus('synced');
  }
  
  loadFromLocalStorage() {
    const completed = localStorage.getItem('completedProjects');
    if (completed) {
      this.completedProjects = new Set(JSON.parse(completed));
    }
    
    const quizData = localStorage.getItem('quizResults');
    if (quizData) {
      this.quizResults = JSON.parse(quizData);
    }
  }
  
  saveToLocalStorage() {
    localStorage.setItem('completedProjects', JSON.stringify([...this.completedProjects]));
    localStorage.setItem('quizResults', JSON.stringify(this.quizResults));
  }
  
  loadSettings() {
    const settings = localStorage.getItem('n8n_settings');
    if (settings) {
      this.settings = { ...this.settings, ...JSON.parse(settings) };
    }
  }
  
  saveSettings() {
    localStorage.setItem('n8n_settings', JSON.stringify(this.settings));
  }
  
  toggleDarkMode(enabled) {
    this.settings.darkMode = enabled;
    this.saveSettings();
    document.body.classList.toggle('dark-mode', enabled);
  }
  
  async manualSync() {
    if (!supabaseService.isLoggedIn()) {
      this.showNotification('Please login to sync data', 'error');
      return;
    }
    
    this.updateSyncStatus('syncing');
    await this.loadFromSupabase();
    this.showNotification('Data synced successfully!', 'success');
  }
  
  updateSyncStatus(status = null) {
    if (status) {
      this.syncStatus = status;
    }
    
    const statusEl = document.getElementById('syncStatus');
    const syncTimeEl = document.getElementById('lastSyncTime');
    
    if (!statusEl) return;
    
    const statusConfig = {
      idle: { icon: '⚪', text: 'Not synced', color: '#95a5a6' },
      syncing: { icon: '🔄', text: 'Syncing...', color: '#3498db' },
      synced: { icon: '✅', text: 'Synced', color: '#27ae60' },
      error: { icon: '❌', text: 'Sync error', color: '#e74c3c' },
      offline: { icon: '📡', text: 'Offline', color: '#95a5a6' }
    };
    
    const config = statusConfig[this.syncStatus] || statusConfig.idle;
    statusEl.innerHTML = `<span style="color: ${config.color}">${config.icon} ${config.text}</span>`;
    
    if (syncTimeEl && this.lastSyncTime) {
      const timeAgo = this.getTimeAgo(this.lastSyncTime);
      syncTimeEl.textContent = `Last synced: ${timeAgo}`;
    }
  }
  
  getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
  }
  
  selectLevel(level) {
    this.currentLevel = level;
    
    // Update active state
    document.querySelectorAll('.level-card').forEach(card => {
      card.classList.remove('active');
    });
    document.querySelector(`[data-level="${level}"]`).classList.add('active');
    
    // Render projects for this level
    this.renderProjects(level);
  }
  
  switchTab(tab) {
    // Update active tab button
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    // Show corresponding content
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(`${tab}Tab`).classList.add('active');
    
    // Render content based on tab
    if (tab === 'projects') {
      this.renderLevelSelection();
    } else if (tab === 'progress') {
      this.renderProgress();
    } else if (tab === 'quiz') {
      this.renderQuizTab();
    } else if (tab === 'debugging') {
      this.renderDebuggingGuide();
    } else if (tab === 'settings') {
      this.renderSettings();
    }
  }
  
  renderLevelSelection() {
    const container = document.getElementById('levelSelection');
    if (!container) return;
    
    const levels = ['beginner', 'intermediate', 'advanced', 'expert'];
    const levelData = {
      beginner: { icon: '🌱', name: 'Beginner', projects: 10, description: 'Master the fundamentals' },
      intermediate: { icon: '📈', name: 'Intermediate', projects: 10, description: 'Build complex integrations' },
      advanced: { icon: '🚀', name: 'Advanced', projects: 10, description: 'Enterprise automation & AI' },
      expert: { icon: '👑', name: 'Expert', projects: 10, description: 'Production-grade systems' }
    };
    
    let html = '<div class="level-grid">';
    
    levels.forEach(level => {
      const data = levelData[level];
      const projects = curriculum.levels[level].projects;
      const completed = projects.filter(p => this.completedProjects.has(p.id)).length;
      const isUnlocked = this.isLevelUnlocked(level);
      const progress = (completed / projects.length) * 100;
      
      html += `
        <div class="level-card ${!isUnlocked ? 'locked' : ''}" data-level="${level}">
          <div class="level-icon">${data.icon}</div>
          <div class="level-info">
            <h3>${data.name}</h3>
            <p>${data.description}</p>
            <div class="level-stats">
              <span>${completed}/${projects.length} Projects</span>
              ${!isUnlocked ? '<span class="lock-icon">🔒 Complete previous level</span>' : ''}
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    // Re-attach event listeners
    document.querySelectorAll('.level-card:not(.locked)').forEach(card => {
      card.addEventListener('click', (e) => {
        const level = e.currentTarget.dataset.level;
        this.selectLevel(level);
        this.switchTab('projects');
      });
    });
  }
  
  renderProjects(level) {
    const container = document.getElementById('projectsContainer');
    if (!container) return;
    
    const levelProjects = curriculum.levels[level].projects;
    
    let html = `
      <div class="projects-header">
        <h2>${curriculum.levels[level].icon} ${curriculum.levels[level].name} Projects</h2>
        <p>${curriculum.levels[level].description}</p>
      </div>
      <div class="projects-list">
    `;
    
    levelProjects.forEach((project, index) => {
      const isCompleted = this.completedProjects.has(project.id);
      const isUnlocked = this.isProjectUnlocked(project.id);
      const prerequisites = this.getPrerequisitesInfo(project.prerequisites);
      
      html += `
        <div class="project-card ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}" data-project-id="${project.id}">
          <div class="project-header">
            <div class="project-number">${project.id}</div>
            <div class="project-title-section">
              <h3>${project.title}</h3>
              <div class="project-meta">
                <span class="duration">⏱️ ${project.duration}</span>
                ${isCompleted ? '<span class="completed-badge">✓ Completed</span>' : ''}
                ${!isUnlocked ? '<span class="locked-badge">🔒 Locked</span>' : ''}
              </div>
            </div>
          </div>
          
          ${!isUnlocked && prerequisites ? `
            <div class="prerequisites-warning">
              <strong>Prerequisites:</strong> ${prerequisites}
            </div>
          ` : ''}
          
          <div class="project-content">
            <p class="project-description">${project.description}</p>
            
            <div class="project-use-case">
              <strong>Use Case:</strong> ${project.useCase}
            </div>
            
            <div class="project-concepts">
              <strong>Key Concepts:</strong>
              <ul>
                ${project.concepts.map(c => `<li>${c}</li>`).join('')}
              </ul>
            </div>
            
            ${project.technicalDeepDive ? `
              <div class="technical-deep-dive">
                <h4>🎓 ${project.technicalDeepDive.title}</h4>
                <ul>
                  ${project.technicalDeepDive.topics.map(t => `<li>${t}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
            
            <div class="project-tutorial">
              <h4>📝 Step-by-Step Tutorial</h4>
              <ol>
                ${project.tutorial.map(step => `<li>${step}</li>`).join('')}
              </ol>
            </div>
            
            ${project.tips && project.tips.length > 0 ? `
              <div class="project-tips">
                <h4>💡 Tips</h4>
                <ul>
                  ${project.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
            
            ${isUnlocked ? `
              <div class="project-actions">
                ${!isCompleted ? `
                  <button class="btn-primary complete-project-btn" data-project-id="${project.id}">
                    Mark as Complete
                  </button>
                ` : `
                  <button class="btn-secondary uncomplete-project-btn" data-project-id="${project.id}">
                    Mark as Incomplete
                  </button>
                `}
              </div>
            ` : ''}
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    // Attach event listeners to complete/uncomplete buttons
    document.querySelectorAll('.complete-project-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectId = e.target.dataset.projectId;
        this.completeProject(projectId);
      });
    });
    
    document.querySelectorAll('.uncomplete-project-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectId = e.target.dataset.projectId;
        this.uncompleteProject(projectId);
      });
    });
  }
  
  getPrerequisitesInfo(prerequisites) {
    if (!prerequisites || prerequisites.length === 0) return null;
    
    return prerequisites.map(id => {
      const project = this.findProjectById(id);
      return project ? project.title : id;
    }).join(', ');
  }
  
  findProjectById(projectId) {
    for (const level in curriculum.levels) {
      const project = curriculum.levels[level].projects.find(p => p.id === projectId);
      if (project) return project;
    }
    return null;
  }
  
  getAllPrerequisites(projectId) {
    const project = this.findProjectById(projectId);
    if (!project || !project.prerequisites) return [];
    
    let allPrerequisites = [...project.prerequisites];
    
    // Recursively get prerequisites of prerequisites
    project.prerequisites.forEach(prereqId => {
      const prereqProject = this.findProjectById(prereqId);
      if (prereqProject) {
        allPrerequisites = [...allPrerequisites, ...this.getAllPrerequisites(prereqId)];
      }
    });
    
    // Remove duplicates
    return [...new Set(allPrerequisites)];
  }
  
  async completeProject(projectId) {
    const project = this.findProjectById(projectId);
    if (!project) return;
    
    // Check if smart progression is enabled
    if (this.settings.smartProgression) {
      // Get all prerequisites
      const prerequisites = this.getAllPrerequisites(projectId);
      const incompletePrerequisites = prerequisites.filter(id => !this.completedProjects.has(id));
      
      if (incompletePrerequisites.length > 0) {
        // Show confirmation modal
        this.showSmartProgressionModal(projectId, incompletePrerequisites);
        return;
      }
    }
    
    // Complete normally (manually)
    await this.markProjectComplete(projectId, true);
  }
  
  showSmartProgressionModal(projectId, incompletePrerequisites) {
    const project = this.findProjectById(projectId);
    const prerequisiteNames = incompletePrerequisites.map(id => {
      const p = this.findProjectById(id);
      return p ? `${p.id}: ${p.title}` : id;
    });
    
    const modalHtml = `
      <div class="modal active" id="smartProgressionModal">
        <div class="modal-content">
          <h2>🎉 Smart Progression Detected!</h2>
          <p>You're about to complete an advanced project: <strong>${project.title}</strong></p>
          
          <div class="smart-progression-info">
            <p>Since you've demonstrated advanced knowledge, we can automatically mark these prerequisite projects as completed:</p>
            <div class="prerequisite-list">
              ${prerequisiteNames.map(name => `<div class="prerequisite-item">✓ ${name}</div>`).join('')}
            </div>
            <p class="count-info">Total: <strong>${incompletePrerequisites.length} projects</strong> will be auto-completed</p>
          </div>
          
          <div class="modal-actions">
            <button class="btn-primary" id="confirmSmartProgression">
              Yes, Complete All (${incompletePrerequisites.length + 1} projects)
            </button>
            <button class="btn-secondary" id="completeOnlyThisProject">
              Only Complete This Project
            </button>
            <button class="btn-secondary" id="cancelCompletion">
              Cancel
            </button>
          </div>
        </div>
      </div>
    `;
    
    // Add modal to body
    const existingModal = document.getElementById('smartProgressionModal');
    if (existingModal) {
      existingModal.remove();
    }
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Attach event listeners
    document.getElementById('confirmSmartProgression').addEventListener('click', async () => {
      await this.completeWithPrerequisites(projectId, incompletePrerequisites);
      document.getElementById('smartProgressionModal').remove();
    });
    
    document.getElementById('completeOnlyThisProject').addEventListener('click', async () => {
      await this.markProjectComplete(projectId, true);
      document.getElementById('smartProgressionModal').remove();
    });
    
    document.getElementById('cancelCompletion').addEventListener('click', () => {
      document.getElementById('smartProgressionModal').remove();
    });
  }
  
  async completeWithPrerequisites(projectId, prerequisites) {
    const projectsToComplete = [projectId, ...prerequisites];
    
    this.updateSyncStatus('syncing');
    
    // Mark all projects as completed
    for (const id of projectsToComplete) {
      const isMainProject = id === projectId;
      this.completedProjects.add(id);
      
      // Sync to Supabase if logged in
      if (supabaseService.isLoggedIn()) {
        await supabaseService.syncProgress(id, true, 0, '', isMainProject);
      }
    }
    
    // Save to localStorage
    this.saveToLocalStorage();
    
    // Update UI
    this.renderProjects(this.currentLevel);
    this.updateProgressBar();
    this.updateAchievements();
    this.updateSyncStatus('synced');
    
    // Show notification
    this.showNotification(
      `🎉 Great work! Completed ${projectsToComplete.length} projects (${prerequisites.length} auto-completed as prerequisites)`,
      'success'
    );
    
    // Check for level completion
    this.checkLevelCompletion();
  }
  
  async markProjectComplete(projectId, completedManually = true) {
    this.completedProjects.add(projectId);
    
    // Sync to Supabase if logged in
    if (supabaseService.isLoggedIn()) {
      this.updateSyncStatus('syncing');
      await supabaseService.syncProgress(projectId, true, 0, '', completedManually);
      this.updateSyncStatus('synced');
    }
    
    // Save to localStorage
    this.saveToLocalStorage();
    
    // Update UI
    this.renderProjects(this.currentLevel);
    this.updateProgressBar();
    this.updateAchievements();
    
    // Show notification
    this.showNotification(`Project ${projectId} completed! 🎉`, 'success');
    
    // Check for level completion
    this.checkLevelCompletion();
  }
  
  async uncompleteProject(projectId) {
    this.completedProjects.delete(projectId);
    
    // Sync to Supabase if logged in
    if (supabaseService.isLoggedIn()) {
      this.updateSyncStatus('syncing');
      await supabaseService.syncProgress(projectId, false, 0, '', true);
      this.updateSyncStatus('synced');
    }
    
    // Save to localStorage
    this.saveToLocalStorage();
    
    // Update UI
    this.renderProjects(this.currentLevel);
    this.updateProgressBar();
    this.updateAchievements();
  }
  
  isProjectUnlocked(projectId) {
    const project = this.findProjectById(projectId);
    if (!project) return false;
    
    // Check if all prerequisites are completed
    if (project.prerequisites && project.prerequisites.length > 0) {
      return project.prerequisites.every(prereqId => this.completedProjects.has(prereqId));
    }
    
    return true;
  }
  
  isLevelUnlocked(level) {
    const levels = ['beginner', 'intermediate', 'advanced', 'expert'];
    const levelIndex = levels.indexOf(level);
    
    if (levelIndex === 0) return true; // Beginner always unlocked
    
    // Check if previous level is completed and quiz passed
    const previousLevel = levels[levelIndex - 1];
    const previousProjects = curriculum.levels[previousLevel].projects;
    const allCompleted = previousProjects.every(p => this.completedProjects.has(p.id));
    const quizPassed = this.quizResults[previousLevel] === true;
    
    return allCompleted && quizPassed;
  }
  
  checkLevelCompletion() {
    const levelProjects = curriculum.levels[this.currentLevel].projects;
    const allCompleted = levelProjects.every(p => this.completedProjects.has(p.id));
    
    if (allCompleted && !this.quizResults[this.currentLevel]) {
      this.showNotification(
        `🎊 Level completed! Take the quiz to unlock the next level.`,
        'success'
      );
      this.switchTab('quiz');
    }
  }
  
  updateProgressBar() {
    const totalProjects = Object.values(curriculum.levels).reduce((sum, level) => 
      sum + level.projects.length, 0
    );
    const completed = this.completedProjects.size;
    const percentage = (completed / totalProjects) * 100;
    
    const progressBar = document.getElementById('overallProgress');
    if (progressBar) {
      progressBar.style.width = `${percentage}%`;
    }
    
    const progressText = document.getElementById('progressText');
    if (progressText) {
      progressText.textContent = `${completed}/${totalProjects} Projects Complete (${Math.round(percentage)}%)`;
    }
  }
  
  updateAchievements() {
    // Simple achievement system
    const achievements = [];
    
    if (this.completedProjects.size >= 1) {
      achievements.push({ name: 'First Steps', icon: '🎯', description: 'Complete your first project' });
    }
    if (this.completedProjects.size >= 10) {
      achievements.push({ name: 'Getting Started', icon: '🌟', description: 'Complete 10 projects' });
    }
    if (this.completedProjects.size >= 20) {
      achievements.push({ name: 'Momentum Builder', icon: '🚀', description: 'Complete 20 projects' });
    }
    if (this.completedProjects.size >= 40) {
      achievements.push({ name: 'Master', icon: '👑', description: 'Complete all 40 projects' });
    }
    
    // Quiz achievements
    if (this.quizResults.beginner) {
      achievements.push({ name: 'Beginner Certified', icon: '🎓', description: 'Pass beginner quiz' });
    }
    if (this.quizResults.intermediate) {
      achievements.push({ name: 'Intermediate Certified', icon: '📈', description: 'Pass intermediate quiz' });
    }
    if (this.quizResults.advanced) {
      achievements.push({ name: 'Advanced Certified', icon: '🚀', description: 'Pass advanced quiz' });
    }
    if (this.quizResults.expert) {
      achievements.push({ name: 'Expert Certified', icon: '👑', description: 'Pass expert quiz' });
    }
    
    const container = document.getElementById('achievementsList');
    if (container) {
      if (achievements.length === 0) {
        container.innerHTML = '<p>Complete projects to unlock achievements!</p>';
      } else {
        container.innerHTML = achievements.map(a => `
          <div class="achievement-item">
            <span class="achievement-icon">${a.icon}</span>
            <div>
              <strong>${a.name}</strong>
              <p>${a.description}</p>
            </div>
          </div>
        `).join('');
      }
    }
  }
  
  renderProgress() {
    const container = document.getElementById('progressContent');
    if (!container) return;
    
    const levels = ['beginner', 'intermediate', 'advanced', 'expert'];
    let html = '<div class="progress-overview">';
    
    levels.forEach(level => {
      const levelData = curriculum.levels[level];
      const completed = levelData.projects.filter(p => this.completedProjects.has(p.id)).length;
      const total = levelData.projects.length;
      const percentage = (completed / total) * 100;
      
      html += `
        <div class="level-progress-card">
          <h3>${levelData.icon} ${levelData.name}</h3>
          <div class="progress-stats">
            <span>${completed}/${total} projects</span>
            <span>${Math.round(percentage)}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${percentage}%"></div>
          </div>
          ${this.quizResults[level] ? '<span class="quiz-passed">✓ Quiz Passed</span>' : ''}
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  }
  
  renderQuizTab() {
    const container = document.getElementById('quizContent');
    if (!container) return;
    
    const levels = ['beginner', 'intermediate', 'advanced', 'expert'];
    let html = '<div class="quiz-selection">';
    
    levels.forEach(level => {
      const levelData = curriculum.levels[level];
      const projects = levelData.projects;
      const allCompleted = projects.every(p => this.completedProjects.has(p.id));
      const quizPassed = this.quizResults[level];
      const isUnlocked = allCompleted;
      
      html += `
        <div class="quiz-card ${!isUnlocked ? 'locked' : ''} ${quizPassed ? 'passed' : ''}">
          <h3>${levelData.icon} ${levelData.name} Quiz</h3>
          <p>${quizzes[level].questions.length} questions • ${quizzes[level].passingScore}% to pass</p>
          
          ${!isUnlocked ? '<p class="lock-message">🔒 Complete all projects in this level first</p>' : ''}
          ${quizPassed ? '<p class="pass-message">✓ Passed!</p>' : ''}
          
          ${isUnlocked && !quizPassed ? `
            <button class="btn-primary start-quiz-btn" data-level="${level}">
              Start Quiz
            </button>
          ` : ''}
          ${isUnlocked && quizPassed ? `
            <button class="btn-secondary start-quiz-btn" data-level="${level}">
              Retake Quiz
            </button>
          ` : ''}
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    // Attach event listeners
    document.querySelectorAll('.start-quiz-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const level = e.target.dataset.level;
        this.startQuiz(level);
      });
    });
  }
  
  startQuiz(level) {
    const quiz = quizzes[level];
    this.currentQuiz = {
      level: level,
      questions: quiz.questions,
      currentQuestion: 0,
      answers: [],
      score: 0
    };
    
    this.renderQuizQuestion();
  }
  
  renderQuizQuestion() {
    const container = document.getElementById('quizContent');
    const quiz = this.currentQuiz;
    const question = quiz.questions[quiz.currentQuestion];
    
    const html = `
      <div class="quiz-question-container">
        <div class="quiz-header">
          <h2>${quizzes[quiz.level].title}</h2>
          <p>Question ${quiz.currentQuestion + 1} of ${quiz.questions.length}</p>
        </div>
        
        <div class="question">
          <h3>${question.question}</h3>
          <div class="options">
            ${question.options.map((option, index) => `
              <button class="option-btn" data-index="${index}">
                ${option}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    
    container.innerHTML = html;
    
    // Attach event listeners
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const selectedIndex = parseInt(e.target.dataset.index);
        this.answerQuestion(selectedIndex);
      });
    });
  }
  
  answerQuestion(selectedIndex) {
    const quiz = this.currentQuiz;
    const question = quiz.questions[quiz.currentQuestion];
    const isCorrect = selectedIndex === question.correct;
    
    quiz.answers.push({
      question: question.question,
      selected: selectedIndex,
      correct: question.correct,
      isCorrect: isCorrect
    });
    
    if (isCorrect) {
      quiz.score++;
    }
    
    // Show feedback
    this.showQuestionFeedback(isCorrect, question.explanation);
    
    // Move to next question or show results
    setTimeout(() => {
      quiz.currentQuestion++;
      if (quiz.currentQuestion < quiz.questions.length) {
        this.renderQuizQuestion();
      } else {
        this.showQuizResults();
      }
    }, 2000);
  }
  
  showQuestionFeedback(isCorrect, explanation) {
    const feedback = document.createElement('div');
    feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedback.innerHTML = `
      <div class="feedback-content">
        <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong>
        <p>${explanation}</p>
      </div>
    `;
    
    document.querySelector('.quiz-question-container').appendChild(feedback);
  }
  
  async showQuizResults() {
    const quiz = this.currentQuiz;
    const percentage = (quiz.score / quiz.questions.length) * 100;
    const passed = percentage >= quizzes[quiz.level].passingScore;
    
    if (passed) {
      this.quizResults[quiz.level] = true;
      
      // Sync to Supabase
      if (supabaseService.isLoggedIn()) {
        await supabaseService.saveQuizResult(
          quiz.level,
          quiz.score,
          quiz.questions.length,
          passed,
          quiz.answers
        );
        
        // Unlock achievement
        await supabaseService.unlockAchievement(
          `quiz_${quiz.level}`,
          `${quiz.level.charAt(0).toUpperCase() + quiz.level.slice(1)} Quiz Passed`
        );
      }
      
      this.saveToLocalStorage();
    }
    
    const container = document.getElementById('quizContent');
    const html = `
      <div class="quiz-results">
        <h2>${passed ? '🎉 Congratulations!' : '😢 Not Quite'}</h2>
        <div class="score-display">
          <div class="score-circle ${passed ? 'pass' : 'fail'}">
            <span class="score-number">${Math.round(percentage)}%</span>
            <span class="score-label">${quiz.score}/${quiz.questions.length}</span>
          </div>
        </div>
        
        ${passed ? `
          <p class="pass-message">You've passed the ${quiz.level} quiz! ${this.isLevelUnlocked(this.getNextLevel(quiz.level)) ? 'The next level is now unlocked!' : ''}</p>
        ` : `
          <p class="fail-message">You need ${quizzes[quiz.level].passingScore}% to pass. Review the material and try again!</p>
        `}
        
        <div class="quiz-actions">
          <button class="btn-primary" id="backToQuizzes">Back to Quizzes</button>
          ${!passed ? `<button class="btn-secondary" id="retryQuiz">Try Again</button>` : ''}
        </div>
      </div>
    `;
    
    container.innerHTML = html;
    
    document.getElementById('backToQuizzes').addEventListener('click', () => {
      this.renderQuizTab();
      if (passed) {
        this.updateProgressBar();
        this.updateAchievements();
        this.renderLevelSelection();
      }
    });
    
    const retryBtn = document.getElementById('retryQuiz');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        this.startQuiz(quiz.level);
      });
    }
  }
  
  getNextLevel(currentLevel) {
    const levels = ['beginner', 'intermediate', 'advanced', 'expert'];
    const index = levels.indexOf(currentLevel);
    return index < levels.length - 1 ? levels[index + 1] : null;
  }
  
  renderDebuggingGuide() {
    // This would contain debugging tips and common issues
    const container = document.getElementById('debuggingContent');
    if (container) {
      container.innerHTML = `
        <div class="debugging-guide">
          <h2>🐛 Debugging Guide</h2>
          <p>Common issues and solutions will appear here as you progress through projects.</p>
        </div>
      `;
    }
  }
  
  renderSettings() {
    // Settings are already in the tab, just need to make sure values are set
    const darkModeToggle = document.getElementById('darkModeToggle');
    const smartProgressionToggle = document.getElementById('smartProgressionToggle');
    
    if (darkModeToggle) darkModeToggle.checked = this.settings.darkMode;
    if (smartProgressionToggle) smartProgressionToggle.checked = this.settings.smartProgression;
  }
  
  setupChatbot() {
    // Simple chatbot implementation
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotForm = document.getElementById('chatbotForm');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotMessages = document.getElementById('chatbotMessages');
    
    if (chatbotToggle) {
      chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.add('active');
      });
    }
    
    if (chatbotClose) {
      chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
      });
    }
    
    if (chatbotForm) {
      chatbotForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const message = chatbotInput.value.trim();
        if (!message) return;
        
        // Add user message
        this.addChatMessage(message, 'user');
        chatbotInput.value = '';
        
        // Get AI response (simplified - in real app would call AI API)
        const response = this.getChatbotResponse(message);
        this.addChatMessage(response, 'bot');
        
        // Save to Supabase if logged in
        if (supabaseService.isLoggedIn()) {
          await supabaseService.saveChatMessage(message, response, this.currentProject);
        }
      });
    }
  }
  
  addChatMessage(message, sender) {
    const chatbotMessages = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.textContent = message;
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }
  
  getChatbotResponse(message) {
    // Simplified chatbot - in production would use actual AI
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('api') || lowerMessage.includes('http')) {
      return 'APIs allow different applications to communicate. In n8n, use the HTTP Request node to make API calls. Remember to check authentication requirements and status codes!';
    } else if (lowerMessage.includes('webhook')) {
      return 'Webhooks are HTTP endpoints that receive data from external services in real-time. Use the Webhook trigger node in n8n and activate your workflow to get a production webhook URL.';
    } else if (lowerMessage.includes('error') || lowerMessage.includes('fail')) {
      return 'For error handling, enable "Continue on Fail" in node settings or use the Error Trigger node. Always check execution logs for detailed error messages.';
    } else if (lowerMessage.includes('oauth')) {
      return 'OAuth 2.0 allows secure authorization without sharing passwords. In n8n, set up credentials with Client ID and Secret from the service provider, then connect to authorize access.';
    } else {
      return 'I\'m here to help with n8n questions! Ask me about APIs, webhooks, nodes, workflows, or debugging. For specific project help, refer to the tutorial steps.';
    }
  }
  
  searchProjects(query) {
    if (!query) {
      this.renderProjects(this.currentLevel);
      return;
    }
    
    const lowerQuery = query.toLowerCase();
    const levelProjects = curriculum.levels[this.currentLevel].projects;
    const filteredProjects = levelProjects.filter(p => 
      p.title.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.concepts.some(c => c.toLowerCase().includes(lowerQuery))
    );
    
    // Render filtered projects (simplified)
    this.renderProjects(this.currentLevel);
  }
  
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new N8nAcademy();
});
