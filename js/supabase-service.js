// Enhanced Supabase Service with Smart Progression Support
// Handles all database operations for N8n Master Academy

class SupabaseService {
  constructor() {
    this.client = null;
    this.currentUser = null;
    this.isInitialized = false;
    this.offlineQueue = [];
    this.isOnline = navigator.onLine;
    
    // Supabase configuration
    this.SUPABASE_URL = 'https://bvwgpzqlphsgkpbuinov.supabase.co';
    this.SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ2d2dwenFscGhzZ2twYnVpbm92Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcyOTQ0ODYsImV4cCI6MjA4Mjg3MDQ4Nn0.Gn5TO5uk4ByM7xWAKK7-12Q_x8MnfvUHI3o7CziKxbg';
    
    // Track online/offline status
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.processOfflineQueue();
    });
    
    window.addEventListener('offline', () => {
      this.isOnline = false;
    });
  }
  
  // Initialize Supabase client
  async initialize() {
    try {
      this.client = supabase.createClient(this.SUPABASE_URL, this.SUPABASE_ANON_KEY);
      this.isInitialized = true;
      console.log('Supabase initialized successfully');
      return true;
    } catch (error) {
      console.error('Failed to initialize Supabase:', error);
      return false;
    }
  }
  
  // Check if user is logged in
  isLoggedIn() {
    return this.currentUser !== null;
  }
  
  // Login or create user
  async login(email, displayName = null) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }
      
      // Check if user exists
      const { data: existingUser, error: fetchError } = await this.client
        .from('users')
        .select('*')
        .eq('email', email)
        .single();
      
      if (existingUser) {
        // Update last active
        await this.client
          .from('users')
          .update({ last_active: new Date().toISOString() })
          .eq('id', existingUser.id);
        
        this.currentUser = existingUser;
      } else {
        // Create new user
        const { data: newUser, error: createError } = await this.client
          .from('users')
          .insert([{
            email: email,
            display_name: displayName || email.split('@')[0],
            created_at: new Date().toISOString(),
            last_active: new Date().toISOString()
          }])
          .select()
          .single();
        
        if (createError) throw createError;
        this.currentUser = newUser;
      }
      
      // Store in localStorage
      localStorage.setItem('n8n_user', JSON.stringify(this.currentUser));
      
      return { success: true, user: this.currentUser };
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: error.message };
    }
  }
  
  // Restore user session from localStorage
  async restoreSession() {
    try {
      const storedUser = localStorage.getItem('n8n_user');
      if (storedUser) {
        this.currentUser = JSON.parse(storedUser);
        
        if (!this.isInitialized) {
          await this.initialize();
        }
        
        // Update last active
        await this.client
          .from('users')
          .update({ last_active: new Date().toISOString() })
          .eq('id', this.currentUser.id);
        
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to restore session:', error);
      return false;
    }
  }
  
  // Logout
  logout() {
    this.currentUser = null;
    localStorage.removeItem('n8n_user');
  }
  
  // Sync progress for a project
  async syncProgress(projectId, completed, timeSpent = 0, notes = '', completedManually = true) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    const operation = async () => {
      try {
        const progressData = {
          user_id: this.currentUser.id,
          project_id: projectId,
          completed: completed,
          completed_at: completed ? new Date().toISOString() : null,
          time_spent_minutes: timeSpent,
          notes: notes,
          completed_manually: completedManually,
          updated_at: new Date().toISOString()
        };
        
        // Check if record exists
        const { data: existing } = await this.client
          .from('progress')
          .select('id')
          .eq('user_id', this.currentUser.id)
          .eq('project_id', projectId)
          .single();
        
        if (existing) {
          // Update existing
          const { data, error } = await this.client
            .from('progress')
            .update(progressData)
            .eq('id', existing.id)
            .select()
            .single();
          
          if (error) throw error;
          return { success: true, data };
        } else {
          // Insert new
          const { data, error } = await this.client
            .from('progress')
            .insert([{ ...progressData, created_at: new Date().toISOString() }])
            .select()
            .single();
          
          if (error) throw error;
          return { success: true, data };
        }
      } catch (error) {
        console.error('Sync progress failed:', error);
        return { success: false, error: error.message };
      }
    };
    
    if (this.isOnline) {
      return await operation();
    } else {
      this.offlineQueue.push({ type: 'progress', operation, data: { projectId, completed, timeSpent, notes, completedManually } });
      return { success: true, queued: true };
    }
  }
  
  // Batch sync multiple projects (for smart progression)
  async batchSyncProgress(projects) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    try {
      const progressData = projects.map(p => ({
        user_id: this.currentUser.id,
        project_id: p.projectId,
        completed: true,
        completed_at: new Date().toISOString(),
        time_spent_minutes: p.timeSpent || 0,
        notes: p.notes || '',
        completed_manually: p.completedManually || false,
        updated_at: new Date().toISOString(),
        created_at: new Date().toISOString()
      }));
      
      // Upsert all records
      const { data, error } = await this.client
        .from('progress')
        .upsert(progressData, {
          onConflict: 'user_id,project_id'
        })
        .select();
      
      if (error) throw error;
      return { success: true, data, count: data.length };
    } catch (error) {
      console.error('Batch sync failed:', error);
      return { success: false, error: error.message };
    }
  }
  
  // Get all progress for current user
  async getAllProgress() {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    try {
      const { data, error } = await this.client
        .from('progress')
        .select('*')
        .eq('user_id', this.currentUser.id);
      
      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Get progress failed:', error);
      return { success: false, error: error.message };
    }
  }
  
  // Save quiz result
  async saveQuizResult(level, score, totalQuestions, passed, answers) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    const operation = async () => {
      try {
        // Get attempt number
        const { data: previousAttempts } = await this.client
          .from('quiz_results')
          .select('attempt_number')
          .eq('user_id', this.currentUser.id)
          .eq('level', level)
          .order('attempt_number', { ascending: false })
          .limit(1);
        
        const attemptNumber = previousAttempts && previousAttempts.length > 0
          ? previousAttempts[0].attempt_number + 1
          : 1;
        
        const { data, error } = await this.client
          .from('quiz_results')
          .insert([{
            user_id: this.currentUser.id,
            level: level,
            score: score,
            total_questions: totalQuestions,
            passed: passed,
            attempt_number: attemptNumber,
            answers: answers,
            completed_at: new Date().toISOString()
          }])
          .select()
          .single();
        
        if (error) throw error;
        return { success: true, data };
      } catch (error) {
        console.error('Save quiz result failed:', error);
        return { success: false, error: error.message };
      }
    };
    
    if (this.isOnline) {
      return await operation();
    } else {
      this.offlineQueue.push({ type: 'quiz', operation, data: { level, score, totalQuestions, passed, answers } });
      return { success: true, queued: true };
    }
  }
  
  // Get quiz results for a level
  async getQuizResults(level) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    try {
      const { data, error } = await this.client
        .from('quiz_results')
        .select('*')
        .eq('user_id', this.currentUser.id)
        .eq('level', level)
        .order('completed_at', { ascending: false });
      
      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Get quiz results failed:', error);
      return { success: false, error: error.message };
    }
  }
  
  // Unlock achievement
  async unlockAchievement(achievementType, achievementName) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    const operation = async () => {
      try {
        // Check if already unlocked
        const { data: existing } = await this.client
          .from('achievements')
          .select('id')
          .eq('user_id', this.currentUser.id)
          .eq('achievement_type', achievementType)
          .single();
        
        if (existing) {
          return { success: true, alreadyUnlocked: true };
        }
        
        const { data, error } = await this.client
          .from('achievements')
          .insert([{
            user_id: this.currentUser.id,
            achievement_type: achievementType,
            achievement_name: achievementName,
            unlocked_at: new Date().toISOString()
          }])
          .select()
          .single();
        
        if (error) throw error;
        return { success: true, data };
      } catch (error) {
        console.error('Unlock achievement failed:', error);
        return { success: false, error: error.message };
      }
    };
    
    if (this.isOnline) {
      return await operation();
    } else {
      this.offlineQueue.push({ type: 'achievement', operation, data: { achievementType, achievementName } });
      return { success: true, queued: true };
    }
  }
  
  // Get all achievements
  async getAllAchievements() {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    try {
      const { data, error } = await this.client
        .from('achievements')
        .select('*')
        .eq('user_id', this.currentUser.id)
        .order('unlocked_at', { ascending: false });
      
      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Get achievements failed:', error);
      return { success: false, error: error.message };
    }
  }
  
  // Save chatbot conversation
  async saveChatMessage(question, answer, projectId = null) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    const operation = async () => {
      try {
        const { data, error } = await this.client
          .from('chatbot_history')
          .insert([{
            user_id: this.currentUser.id,
            question: question,
            answer: answer,
            project_id: projectId,
            created_at: new Date().toISOString()
          }])
          .select()
          .single();
        
        if (error) throw error;
        return { success: true, data };
      } catch (error) {
        console.error('Save chat failed:', error);
        return { success: false, error: error.message };
      }
    };
    
    if (this.isOnline) {
      return await operation();
    } else {
      this.offlineQueue.push({ type: 'chat', operation, data: { question, answer, projectId } });
      return { success: true, queued: true };
    }
  }
  
  // Get chatbot history
  async getChatHistory(limit = 50) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    try {
      const { data, error } = await this.client
        .from('chatbot_history')
        .select('*')
        .eq('user_id', this.currentUser.id)
        .order('created_at', { ascending: false })
        .limit(limit);
      
      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Get chat history failed:', error);
      return { success: false, error: error.message };
    }
  }
  
  // Process offline queue when back online
  async processOfflineQueue() {
    if (this.offlineQueue.length === 0) return;
    
    console.log(`Processing ${this.offlineQueue.length} queued operations...`);
    
    const queue = [...this.offlineQueue];
    this.offlineQueue = [];
    
    for (const item of queue) {
      try {
        await item.operation();
      } catch (error) {
        console.error('Failed to process queued operation:', error);
        // Re-queue if failed
        this.offlineQueue.push(item);
      }
    }
    
    console.log('Offline queue processed');
  }
  
  // Migrate data from localStorage to Supabase
  async migrateLocalData() {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    try {
      console.log('Starting data migration from localStorage...');
      
      // Migrate progress
      const localProgress = JSON.parse(localStorage.getItem('completedProjects') || '[]');
      if (localProgress.length > 0) {
        console.log(`Migrating ${localProgress.length} completed projects...`);
        
        for (const projectId of localProgress) {
          await this.syncProgress(projectId, true, 0, 'Migrated from localStorage', true);
        }
      }
      
      // Migrate quiz results
      const levels = ['beginner', 'intermediate', 'advanced', 'expert'];
      for (const level of levels) {
        const quizKey = `quiz_${level}_passed`;
        const passed = localStorage.getItem(quizKey) === 'true';
        
        if (passed) {
          console.log(`Migrating quiz result for ${level}...`);
          // We don't have the original score, so we'll just mark it as passed
          await this.saveQuizResult(level, 70, 10, true, {});
        }
      }
      
      console.log('Data migration completed successfully');
      return { success: true };
    } catch (error) {
      console.error('Data migration failed:', error);
      return { success: false, error: error.message };
    }
  }
  
  // Get user statistics
  async getUserStats() {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    try {
      // Get all data
      const progressResult = await this.getAllProgress();
      const achievementsResult = await this.getAllAchievements();
      
      if (!progressResult.success || !achievementsResult.success) {
        throw new Error('Failed to fetch user data');
      }
      
      const progress = progressResult.data || [];
      const achievements = achievementsResult.data || [];
      
      // Calculate stats
      const completedProjects = progress.filter(p => p.completed);
      const manuallyCompleted = completedProjects.filter(p => p.completed_manually);
      const autoCompleted = completedProjects.filter(p => !p.completed_manually);
      const totalTimeSpent = progress.reduce((sum, p) => sum + (p.time_spent_minutes || 0), 0);
      
      return {
        success: true,
        stats: {
          totalProjects: completedProjects.length,
          manuallyCompleted: manuallyCompleted.length,
          autoCompleted: autoCompleted.length,
          totalTimeSpent: totalTimeSpent,
          achievements: achievements.length,
          joinedDate: this.currentUser.created_at,
          lastActive: this.currentUser.last_active
        }
      };
    } catch (error) {
      console.error('Get user stats failed:', error);
      return { success: false, error: error.message };
    }
  }
}

// Create global instance
const supabaseService = new SupabaseService();
