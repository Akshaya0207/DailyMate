// DailyMate - Smart Scheduler & Personal Diary App

class DailyMateApp {
    constructor() {
        this.currentUser = null;
        this.tasks = [];
        this.diaryEntries = [];
        this.events = [];
        this.wellnessGoals = {};
        this.userProfile = {};
        this.currentDate = new Date();
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.notificationCheckInterval = null;
        
        // Add notification sound
        this.notificationSound = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
        this.notificationSound.volume = 0.5;
    }

    init() {
        console.log('Initializing DailyMate app...');
        try {
            this.setupEventListeners();
            console.log('Event listeners setup complete');
            this.checkAuthState();
            console.log('Auth state listener setup complete');
            this.setupNotificationCheck();
            console.log('Notification check setup complete');
            this.applyTheme();
            console.log('Theme applied');
            this.ensureButtonFunctionality();
            console.log('Button functionality ensured');
            console.log('DailyMate app initialization complete');
        } catch (error) {
            console.error('Error during app initialization:', error);
        }
    }

    ensureButtonFunctionality() {
        // Ensure all buttons have proper event listeners
        setTimeout(() => {
            this.setupWellnessGoalListeners();
            this.setupTaskActionListeners();
            this.setupEventActionListeners();
            this.setupDiaryActionListeners();
        }, 100);
    }

    setupEventListeners() {
        // Auth form listeners - these should always exist
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const showRegister = document.getElementById('show-register');
        const showLogin = document.getElementById('show-login');

        console.log('Setting up auth form listeners...');
        console.log('Login form found:', !!loginForm);
        console.log('Register form found:', !!registerForm);
        console.log('Show register link found:', !!showRegister);
        console.log('Show login link found:', !!showLogin);

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
            console.log('Login form event listener added');
        } else {
            console.error('Login form not found!');
        }
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
            console.log('Register form event listener added');
        } else {
            console.error('Register form not found!');
        }
        if (showRegister) {
            showRegister.addEventListener('click', (e) => this.toggleAuthForms(e));
            console.log('Show register event listener added');
        } else {
            console.error('Show register link not found!');
        }
        if (showLogin) {
            showLogin.addEventListener('click', (e) => this.toggleAuthForms(e));
            console.log('Show login event listener added');
        } else {
            console.error('Show login link not found!');
        }

        // Navigation listeners
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Task form listeners
        const addTaskBtn = document.getElementById('add-task-btn');
        const saveTaskBtn = document.getElementById('save-task-btn');
        const cancelTaskBtn = document.getElementById('cancel-task-btn');

        if (addTaskBtn) {
            addTaskBtn.addEventListener('click', () => this.toggleTaskForm());
        }
        if (saveTaskBtn) {
            saveTaskBtn.addEventListener('click', () => this.saveTask());
        }
        if (cancelTaskBtn) {
            cancelTaskBtn.addEventListener('click', () => this.toggleTaskForm());
        }

        // Diary form listeners
        const addEntryBtn = document.getElementById('add-entry-btn');
        const saveEntryBtn = document.getElementById('save-entry-btn');
        const cancelEntryBtn = document.getElementById('cancel-entry-btn');

        if (addEntryBtn) {
            addEntryBtn.addEventListener('click', () => this.toggleEntryForm());
        }
        if (saveEntryBtn) {
            saveEntryBtn.addEventListener('click', () => this.saveDiaryEntry());
        }
        if (cancelEntryBtn) {
            cancelEntryBtn.addEventListener('click', () => this.toggleEntryForm());
        }

        // Event form listeners
        const addEventBtn = document.getElementById('add-event-btn');
        const saveEventBtn = document.getElementById('save-event-btn');
        const cancelEventBtn = document.getElementById('cancel-event-btn');

        if (addEventBtn) {
            addEventBtn.addEventListener('click', () => this.toggleEventForm());
        }
        if (saveEventBtn) {
            saveEventBtn.addEventListener('click', () => this.saveEvent());
        }
        if (cancelEventBtn) {
            cancelEventBtn.addEventListener('click', () => this.toggleEventForm());
        }

        // Calendar navigation
        const prevMonth = document.getElementById('prev-month');
        const nextMonth = document.getElementById('next-month');

        if (prevMonth) {
            prevMonth.addEventListener('click', () => this.changeMonth(-1));
        }
        if (nextMonth) {
            nextMonth.addEventListener('click', () => this.changeMonth(1));
        }

        // Profile dropdown
        const profileIcon = document.getElementById('profile-icon');
        if (profileIcon) {
            profileIcon.addEventListener('click', () => this.toggleProfileMenu());
        }
        document.addEventListener('click', (e) => this.handleProfileMenuClick(e));

        // Profile menu item events
        document.querySelectorAll('.profile-menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                this.handleProfileAction(e.currentTarget.dataset.action);
            });
        });

        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleTheme();
            });
        }

        // Search and filter listeners
        const taskSearch = document.getElementById('task-search');
        const categoryFilter = document.getElementById('category-filter');
        const priorityFilter = document.getElementById('priority-filter');
        const clearFilters = document.getElementById('clear-filters');

        if (taskSearch) {
            taskSearch.addEventListener('input', () => this.filterTasks());
        }
        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => this.filterTasks());
        }
        if (priorityFilter) {
            priorityFilter.addEventListener('change', () => this.filterTasks());
        }
        if (clearFilters) {
            clearFilters.addEventListener('click', () => this.clearFilters());
        }

        // Notification listeners
        const enableNotifications = document.getElementById('enable-notifications');
        const skipNotifications = document.getElementById('skip-notifications');

        if (enableNotifications) {
            enableNotifications.addEventListener('click', () => this.enableNotifications());
        }
        if (skipNotifications) {
            skipNotifications.addEventListener('click', () => this.hideNotificationModal());
        }

        // Set default datetime for new tasks
        const taskDatetime = document.getElementById('task-datetime');
        if (taskDatetime) {
            const now = new Date();
            const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            taskDatetime.value = localDateTime;
        }

        // Set default date for diary entries
        const entryDate = document.getElementById('entry-date');
        if (entryDate) {
            entryDate.value = new Date().toISOString().split('T')[0];
        }
    }

    checkAuthState() {
        console.log('Setting up auth state listener...');
        try {
            auth.onAuthStateChanged((user) => {
                console.log('Auth state changed:', user ? 'User logged in' : 'User logged out');
                if (user) {
                    console.log('User details:', user.email);
                    this.currentUser = user;
                    console.log('Showing app...');
                    this.showApp();
                    this.updateUserInitial();
                    this.loadUserData();
                    this.startNotificationCheck();
                } else {
                    console.log('No user, showing auth...');
                    this.currentUser = null;
                    this.showAuth();
                    this.stopNotificationCheck();
                }
            });
        } catch (error) {
            console.error('Error setting up auth state listener:', error);
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        console.log('Login attempt started');
        
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;

        console.log('Email:', email);
        console.log('Password length:', password.length);

        if (!email || !password) {
            console.log('Missing email or password');
            this.showError('Please fill in all fields');
            return;
        }

        try {
            console.log('Attempting Firebase login...');
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            this.currentUser = userCredential.user;
            console.log('Login successful:', this.currentUser.email);
            this.showSuccess('Welcome back!');
            // Remove showApp() call - let checkAuthState handle it
        } catch (error) {
            console.error('Login error:', error);
            let errorMessage = 'Login failed. ';
            switch (error.code) {
                case 'auth/user-not-found':
                    errorMessage += 'No account found with this email.';
                    break;
                case 'auth/wrong-password':
                    errorMessage += 'Incorrect password.';
                    break;
                case 'auth/invalid-email':
                    errorMessage += 'Invalid email address.';
                    break;
                case 'auth/too-many-requests':
                    errorMessage += 'Too many failed attempts. Please try again later.';
                    break;
                default:
                    errorMessage += error.message;
            }
            this.showError(errorMessage);
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value;

        if (!email || !password) {
            this.showError('Please fill in all fields');
            return;
        }

        if (password.length < 6) {
            this.showError('Password must be at least 6 characters long');
            return;
        }

        try {
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            this.currentUser = userCredential.user;
            console.log('Registration successful:', this.currentUser.email);
            this.showSuccess('Account created successfully! Welcome to DailyMate!');
            // Remove showApp() call - let checkAuthState handle it
        } catch (error) {
            console.error('Registration error:', error);
            let errorMessage = 'Registration failed. ';
            switch (error.code) {
                case 'auth/email-already-in-use':
                    errorMessage += 'An account with this email already exists.';
                    break;
                case 'auth/invalid-email':
                    errorMessage += 'Invalid email address.';
                    break;
                case 'auth/weak-password':
                    errorMessage += 'Password is too weak. Please choose a stronger password.';
                    break;
                default:
                    errorMessage += error.message;
            }
            this.showError(errorMessage);
        }
    }

    async handleLogout() {
        try {
            await auth.signOut();
        } catch (error) {
            this.showError('Logout failed: ' + error.message);
        }
    }

    toggleProfileMenu() {
        const menu = document.getElementById('profile-menu');
        menu.classList.toggle('show');
    }

    handleProfileMenuClick(e) {
        const profileDropdown = document.querySelector('.profile-dropdown');
        const menu = document.getElementById('profile-menu');
        const themeToggle = document.getElementById('theme-toggle');
        
        // Don't close if clicking on theme toggle
        if (e.target === themeToggle || themeToggle.contains(e.target)) {
            return;
        }
        
        if (!profileDropdown.contains(e.target)) {
            menu.classList.remove('show');
        }
    }

    handleProfileAction(action) {
        const menu = document.getElementById('profile-menu');
        menu.classList.remove('show');
        
        switch (action) {
            case 'profile':
                this.showProfile();
                break;
            case 'theme':
                // Theme toggle is handled by separate event listener
                break;
            case 'switch-account':
                this.showSwitchAccountModal();
                break;
            case 'logout':
                this.handleLogout();
                break;
        }
    }

    showProfile() {
        const modalContent = `
            <div class="profile-form">
                <h3>User Profile</h3>
                <form id="profile-form">
                    <div class="form-row">
                        <div class="input-group">
                            <label for="profile-name">Full Name</label>
                            <input type="text" id="profile-name" placeholder="Enter your full name" value="${this.userProfile?.name || ''}" required>
                        </div>
                        <div class="input-group">
                            <label for="profile-mobile">Mobile Number</label>
                            <input type="tel" id="profile-mobile" placeholder="Enter mobile number" value="${this.userProfile?.mobile || ''}" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="input-group">
                            <label for="profile-age">Age</label>
                            <input type="number" id="profile-age" placeholder="Enter your age" min="1" max="120" value="${this.userProfile?.age || ''}" required>
                        </div>
                        <div class="input-group">
                            <label for="profile-gender">Gender</label>
                            <select id="profile-gender" required>
                                <option value="">Select Gender</option>
                                <option value="male" ${this.userProfile?.gender === 'male' ? 'selected' : ''}>Male</option>
                                <option value="female" ${this.userProfile?.gender === 'female' ? 'selected' : ''}>Female</option>
                                <option value="other" ${this.userProfile?.gender === 'other' ? 'selected' : ''}>Other</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="input-group">
                            <label for="profile-email">Email</label>
                            <input type="email" id="profile-email" placeholder="Enter your email" value="${this.currentUser?.email || ''}" readonly>
                        </div>
                        <div class="input-group">
                            <label for="profile-join-date">Member Since</label>
                            <input type="text" id="profile-join-date" value="${this.userProfile?.joinDate || new Date().toLocaleDateString()}" readonly>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">
                            Cancel
                        </button>
                        <button type="submit" class="btn-primary">
                            Save Profile
                        </button>
                    </div>
                </form>
            </div>
        `;
        
        this.showModal('User Profile', modalContent);
        
        // Add event listener for form submission
        const profileForm = document.getElementById('profile-form');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveProfile();
            });
        }
    }

    saveProfile() {
        const name = document.getElementById('profile-name').value;
        const mobile = document.getElementById('profile-mobile').value;
        const age = document.getElementById('profile-age').value;
        const gender = document.getElementById('profile-gender').value;
        const email = document.getElementById('profile-email').value;

        if (!name || !mobile || !age || !gender) {
            this.showError('Please fill in all required fields');
            return;
        }

        // Validate mobile number (basic validation)
        const mobileRegex = /^[0-9]{10,15}$/;
        if (!mobileRegex.test(mobile.replace(/\s/g, ''))) {
            this.showError('Please enter a valid mobile number');
            return;
        }

        // Validate age
        if (age < 1 || age > 120) {
            this.showError('Please enter a valid age between 1 and 120');
            return;
        }

        const profileData = {
            name: name,
            mobile: mobile,
            age: parseInt(age),
            gender: gender,
            email: email,
            joinDate: this.userProfile?.joinDate || new Date().toLocaleDateString(),
            lastUpdated: new Date().toISOString()
        };

        // Save to Firestore
        const userRef = db.collection('users').doc(this.currentUser.uid);
        userRef.set({
            profile: profileData
        }, { merge: true })
        .then(() => {
            this.userProfile = profileData;
            this.updateUserInitial();
            this.showSuccess('Profile updated successfully! ✨');
            
            // Close modal
            const modalOverlay = document.querySelector('.modal-overlay');
            if (modalOverlay) {
                modalOverlay.remove();
            }
        })
        .catch((error) => {
            console.error('Error saving profile:', error);
            this.showError('Failed to save profile. Please try again.');
        });
    }

    loadUserProfile() {
        if (!this.currentUser) return;

        const userRef = db.collection('users').doc(this.currentUser.uid);
        userRef.get()
        .then((doc) => {
            if (doc.exists && doc.data().profile) {
                this.userProfile = doc.data().profile;
                this.updateUserInitial();
            } else {
                // Set default profile if none exists
                this.userProfile = {
                    name: this.currentUser.displayName || this.currentUser.email.split('@')[0],
                    mobile: '',
                    age: '',
                    gender: '',
                    email: this.currentUser.email,
                    joinDate: new Date().toLocaleDateString(),
                    lastUpdated: new Date().toISOString()
                };
                this.updateUserInitial();
            }
        })
        .catch((error) => {
            console.error('Error loading user profile:', error);
        });
    }

    updateHomeStats() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const pendingTasks = totalTasks - completedTasks;
        const diaryEntries = this.diaryEntries.length;

        document.getElementById('total-tasks').textContent = totalTasks;
        document.getElementById('completed-tasks').textContent = completedTasks;
        document.getElementById('pending-tasks').textContent = pendingTasks;
        document.getElementById('diary-entries').textContent = diaryEntries;

        // Update insights
        this.updateTaskInsights();
    }

    updateTaskInsights() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        
        // Completion rate
        const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
        document.getElementById('completion-rate').textContent = `${completionRate}%`;

        // Most active category
        const categoryCounts = {};
        this.tasks.forEach(task => {
            categoryCounts[task.category] = (categoryCounts[task.category] || 0) + 1;
        });
        
        const topCategory = Object.keys(categoryCounts).length > 0 
            ? Object.keys(categoryCounts).reduce((a, b) => categoryCounts[a] > categoryCounts[b] ? a : b)
            : 'None';
        
        const categoryEmojis = {
            work: '💼',
            study: '📚',
            health: '🏥',
            personal: '👤',
            fitness: '💪',
            social: '👥',
            finance: '💰',
            other: '📌'
        };
        
        document.getElementById('top-category').textContent = topCategory !== 'None' 
            ? `${categoryEmojis[topCategory]} ${topCategory}` 
            : 'None';

        // Productivity streak (simplified - can be enhanced)
        const today = new Date().toISOString().split('T')[0];
        const todayTasks = this.tasks.filter(task => {
            const taskDate = task.datetime.toDate ? task.datetime.toDate() : new Date(task.datetime);
            return this.isSameDay(taskDate, new Date()) && task.completed;
        });
        
        const streak = todayTasks.length > 0 ? 1 : 0; // Simplified streak calculation
        document.getElementById('productivity-streak').textContent = `${streak} days`;
    }

    updateRecentActivity() {
        const activityList = document.getElementById('recent-activity-list');
        
        // Combine tasks and diary entries for recent activity
        const allActivities = [];
        
        // Add tasks
        this.tasks.forEach(task => {
            allActivities.push({
                type: 'task',
                title: task.title,
                time: task.createdAt,
                description: `Task ${task.completed ? 'completed' : 'created'}`
            });
        });
        
        // Add diary entries
        this.diaryEntries.forEach(entry => {
            allActivities.push({
                type: 'diary',
                title: entry.title,
                time: entry.createdAt,
                description: 'Diary entry created'
            });
        });
        
        // Sort by time (most recent first)
        allActivities.sort((a, b) => {
            const timeA = a.time.toDate ? a.time.toDate() : new Date(a.time);
            const timeB = b.time.toDate ? b.time.toDate() : new Date(b.time);
            return timeB - timeA;
        });
        
        // Show only the 5 most recent activities
        const recentActivities = allActivities.slice(0, 5);
        
        if (recentActivities.length === 0) {
            activityList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-info-circle"></i>
                    <p>No recent activity. Start by adding your first task or diary entry!</p>
                </div>
            `;
            return;
        }
        
        activityList.innerHTML = recentActivities.map(activity => {
            const time = activity.time.toDate ? activity.time.toDate() : new Date(activity.time);
            return `
                <div class="activity-item">
                    <div class="activity-icon ${activity.type}">
                        <i class="fas fa-${activity.type === 'task' ? 'calendar-alt' : 'book'}"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">${activity.title}</div>
                        <div class="activity-time">${activity.description} • ${this.formatDateTime(time)}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    toggleAuthForms(e) {
        e.preventDefault();
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        
        if (loginForm.classList.contains('hidden')) {
            // Switch to login
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
            // Clear register form
            document.getElementById('register-email').value = '';
            document.getElementById('register-password').value = '';
        } else {
            // Switch to register
            registerForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
            // Clear login form
            document.getElementById('login-email').value = '';
            document.getElementById('login-password').value = '';
        }
    }

    showAuth() {
        console.log('Showing auth container');
        const authContainer = document.getElementById('auth-container');
        const appContainer = document.getElementById('app-container');
        
        if (authContainer) {
            authContainer.classList.remove('hidden');
        } else {
            console.error('Auth container not found');
        }
        
        if (appContainer) {
            appContainer.classList.add('hidden');
        } else {
            console.error('App container not found');
        }
    }

    showApp() {
        console.log('Showing app container');
        const authContainer = document.getElementById('auth-container');
        const appContainer = document.getElementById('app-container');
        
        if (authContainer) {
            authContainer.classList.add('hidden');
        } else {
            console.error('Auth container not found');
        }
        
        if (appContainer) {
            appContainer.classList.remove('hidden');
        } else {
            console.error('App container not found');
        }
    }

    updateUserInitial() {
        const userInitial = document.getElementById('user-initial');
        if (userInitial) {
            if (this.userProfile && this.userProfile.name) {
                userInitial.textContent = this.userProfile.name.charAt(0).toUpperCase();
            } else if (this.currentUser) {
                userInitial.textContent = this.currentUser.email.charAt(0).toUpperCase();
            }
        }
    }

    switchTab(tabName) {
        // Update navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');

        // Load specific data for the tab
        if (tabName === 'calendar') {
            this.renderCalendar();
        } else if (tabName === 'wellness') {
            // Ensure wellness goals are properly loaded when switching to wellness tab
            console.log('Switching to wellness tab, ensuring goals are loaded...');
            this.loadWellnessGoals();
        }
    }

    // Task Management
    toggleTaskForm() {
        const form = document.getElementById('add-task-form');
        form.classList.toggle('hidden');
        
        if (!form.classList.contains('hidden')) {
            // Reset form and set default datetime
            document.getElementById('task-title').value = '';
            document.getElementById('task-description').value = '';
            document.getElementById('task-priority').value = 'medium';
            
            const now = new Date();
            const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            document.getElementById('task-datetime').value = localDateTime;
        }
    }

    async saveTask() {
        const title = document.getElementById('task-title').value.trim();
        const category = document.getElementById('task-category').value;
        const description = document.getElementById('task-description').value.trim();
        const datetime = document.getElementById('task-datetime').value;
        const priority = document.getElementById('task-priority').value;
        const tags = document.getElementById('task-tags').value.trim();

        if (!title || !category || !datetime) {
            this.showError('Please fill in all required fields');
            return;
        }

        try {
            const taskData = {
                title,
                category,
                description,
                datetime: new Date(datetime),
                priority,
                tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
                completed: false,
                userId: this.currentUser.uid,
                createdAt: new Date()
            };

            await db.collection('tasks').add(taskData);
            this.toggleTaskForm();
            this.showSuccess('Task saved successfully!');
        } catch (error) {
            this.showError('Failed to save task: ' + error.message);
        }
    }

    async loadTasks() {
        try {
            const snapshot = await db.collection('tasks')
                .where('userId', '==', this.currentUser.uid)
                .orderBy('datetime', 'asc')
                .get();

            this.tasks = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            this.renderTasks();
        } catch (error) {
            console.error('Error loading tasks:', error);
        }
    }

    filterTasks() {
        const searchTerm = document.getElementById('task-search').value.toLowerCase();
        const categoryFilter = document.getElementById('category-filter').value;
        const priorityFilter = document.getElementById('priority-filter').value;

        const filteredTasks = this.tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(searchTerm) ||
                                (task.description && task.description.toLowerCase().includes(searchTerm)) ||
                                (task.tags && task.tags.some(tag => tag.toLowerCase().includes(searchTerm)));
            
            const matchesCategory = !categoryFilter || task.category === categoryFilter;
            const matchesPriority = !priorityFilter || task.priority === priorityFilter;

            return matchesSearch && matchesCategory && matchesPriority;
        });

        this.renderTasks(filteredTasks);
    }

    clearFilters() {
        document.getElementById('task-search').value = '';
        document.getElementById('category-filter').value = '';
        document.getElementById('priority-filter').value = '';
        this.renderTasks();
    }

    renderTasks(tasksToRender = null) {
        const taskList = document.getElementById('task-list');
        const tasks = tasksToRender || this.tasks;
        
        if (tasks.length === 0) {
            taskList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-calendar-plus"></i>
                    <h3>${tasksToRender ? 'No tasks found' : 'No tasks yet'}</h3>
                    <p>${tasksToRender ? 'Try adjusting your search or filters.' : 'Add your first task to get started with your schedule!'}</p>
                </div>
            `;
            return;
        }

        taskList.innerHTML = tasks.map(task => {
            const taskDate = task.datetime.toDate ? task.datetime.toDate() : new Date(task.datetime);
            const isOverdue = taskDate < new Date() && !task.completed;
            const isToday = this.isSameDay(taskDate, new Date());
            
            const categoryEmojis = {
                work: '💼',
                study: '📚',
                health: '🏥',
                personal: '👤',
                fitness: '💪',
                social: '👥',
                finance: '💰',
                other: '📌'
            };
            
            return `
                <div class="task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority ${isOverdue ? 'overdue' : ''}" data-task-id="${task.id}">
                    <div class="task-header">
                        <div>
                            <div class="task-title">${task.title}</div>
                            <div class="task-meta">
                                <span class="task-category">${categoryEmojis[task.category] || '📌'} ${task.category}</span>
                                <span class="task-datetime">
                                    <i class="fas fa-clock"></i>
                                    ${this.formatDateTime(taskDate)} ${isToday ? '(Today)' : ''} ${isOverdue ? '(Overdue)' : ''}
                                </span>
                            </div>
                        </div>
                        <div class="priority-badge priority-${task.priority}">${task.priority}</div>
                    </div>
                    ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
                    ${task.tags && task.tags.length > 0 ? `
                        <div class="task-tags">
                            ${task.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                    ` : ''}
                    <div class="task-actions">
                        ${!task.completed ? 
                            `<button class="complete-btn" data-task-id="${task.id}" data-action="complete">
                                <i class="fas fa-check"></i> Complete
                            </button>` : 
                            `<button class="complete-btn" data-task-id="${task.id}" data-action="uncomplete">
                                <i class="fas fa-undo"></i> Undo
                            </button>`
                        }
                        <button class="delete-btn" data-task-id="${task.id}" data-action="delete">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    async completeTask(taskId) {
        try {
            await db.collection('tasks').doc(taskId).update({ completed: true });
            await this.loadTasks();
        } catch (error) {
            this.showError('Failed to complete task: ' + error.message);
        }
    }

    async uncompleteTask(taskId) {
        try {
            await db.collection('tasks').doc(taskId).update({ completed: false });
            await this.loadTasks();
        } catch (error) {
            this.showError('Failed to undo task: ' + error.message);
        }
    }

    async deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            try {
                await db.collection('tasks').doc(taskId).delete();
                await this.loadTasks();
                this.showSuccess('Task deleted successfully!');
            } catch (error) {
                this.showError('Failed to delete task: ' + error.message);
            }
        }
    }

    // Diary Management
    toggleEntryForm() {
        const form = document.getElementById('add-entry-form');
        form.classList.toggle('hidden');
        
        if (!form.classList.contains('hidden')) {
            // Reset form and set default date
            document.getElementById('entry-title').value = '';
            document.getElementById('entry-content').value = '';
            document.getElementById('entry-date').value = new Date().toISOString().split('T')[0];
        }
    }

    async saveDiaryEntry() {
        const title = document.getElementById('entry-title').value.trim();
        const content = document.getElementById('entry-content').value.trim();
        const date = document.getElementById('entry-date').value;
        const saveBtn = document.getElementById('save-entry-btn');
        const editId = saveBtn.dataset.editId;

        if (!title || !content || !date) {
            this.showError('Please fill in all required fields');
            return;
        }

        try {
            const entryData = {
                title,
                content,
                date: new Date(date),
                userId: this.currentUser.uid,
                updatedAt: new Date()
            };

            if (editId) {
                // Update existing entry
                await db.collection('diaryEntries').doc(editId).update(entryData);
                this.showSuccess('Diary entry updated successfully!');
                // Clear edit mode
                delete saveBtn.dataset.editId;
                saveBtn.textContent = 'Save Entry';
            } else {
                // Create new entry
                entryData.createdAt = new Date();
                await db.collection('diaryEntries').add(entryData);
                this.showSuccess('Diary entry saved successfully!');
            }

            this.toggleEntryForm();
        } catch (error) {
            this.showError('Failed to save entry: ' + error.message);
        }
    }

    async loadDiaryEntries() {
        try {
            const snapshot = await db.collection('diaryEntries')
                .where('userId', '==', this.currentUser.uid)
                .orderBy('date', 'desc')
                .get();

            this.diaryEntries = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            this.renderDiaryEntries();
        } catch (error) {
            console.error('Error loading diary entries:', error);
        }
    }

    renderDiaryEntries() {
        const entriesList = document.getElementById('entries-list');
        
        if (this.diaryEntries.length === 0) {
            entriesList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-book"></i>
                    <h3>No diary entries yet</h3>
                    <p>Start writing your thoughts and experiences!</p>
                </div>
            `;
            return;
        }

        entriesList.innerHTML = this.diaryEntries.map(entry => {
            const entryDate = entry.date.toDate ? entry.date.toDate() : new Date(entry.date);
            
            return `
                <div class="entry-item" data-entry-id="${entry.id}">
                    <div class="entry-header">
                        <div>
                            <div class="entry-title">${entry.title}</div>
                            <div class="entry-date">
                                <i class="fas fa-calendar"></i>
                                ${this.formatDate(entryDate)}
                            </div>
                        </div>
                    </div>
                    <div class="entry-content">${entry.content}</div>
                    <div class="entry-actions">
                        <button class="edit-entry-btn" data-entry-id="${entry.id}" data-action="edit">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="delete-entry-btn" data-entry-id="${entry.id}" data-action="delete">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    async deleteDiaryEntry(entryId) {
        if (confirm('Are you sure you want to delete this diary entry?')) {
            try {
                await db.collection('diaryEntries').doc(entryId).delete();
                await this.loadDiaryEntries();
                this.showSuccess('Diary entry deleted successfully!');
            } catch (error) {
                this.showError('Failed to delete entry: ' + error.message);
            }
        }
    }

    editDiaryEntry(entryId) {
        // Find the entry to edit
        const entry = this.diaryEntries.find(e => e.id === entryId);
        if (!entry) {
            this.showError('Entry not found');
            return;
        }

        // Populate the form with entry data
        document.getElementById('entry-title').value = entry.title;
        document.getElementById('entry-content').value = entry.content;
        document.getElementById('entry-date').value = entry.date.toDate ? 
            entry.date.toDate().toISOString().split('T')[0] : 
            new Date(entry.date).toISOString().split('T')[0];

        // Show the form
        this.toggleEntryForm();

        // Update save button to handle edit
        const saveBtn = document.getElementById('save-entry-btn');
        saveBtn.textContent = 'Update Entry';
        saveBtn.dataset.editId = entryId;

        this.showSuccess('Edit mode activated. Update your entry and click "Update Entry"');
    }

    // Calendar View
    changeMonth(delta) {
        this.currentDate.setMonth(this.currentDate.getMonth() + delta);
        this.renderCalendar();
    }

    renderCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        document.getElementById('current-month').textContent = 
            this.currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());

        const calendarGrid = document.getElementById('calendar-grid');
        if (!calendarGrid) {
            console.error('Calendar grid not found');
            return;
        }

        let calendarHTML = `
            <div class="calendar-header-row">
                <div class="calendar-day-header">Sun</div>
                <div class="calendar-day-header">Mon</div>
                <div class="calendar-day-header">Tue</div>
                <div class="calendar-day-header">Wed</div>
                <div class="calendar-day-header">Thu</div>
                <div class="calendar-day-header">Fri</div>
                <div class="calendar-day-header">Sat</div>
            </div>
        `;

        for (let week = 0; week < 6; week++) {
            calendarHTML += '<div class="calendar-week">';
            
            for (let day = 0; day < 7; day++) {
                const currentDate = new Date(startDate);
                currentDate.setDate(startDate.getDate() + (week * 7) + day);
                
                let dayClass = 'calendar-day';
                if (currentDate.getMonth() !== month) {
                    dayClass += ' other-month';
                }
                if (this.isSameDay(currentDate, new Date())) {
                    dayClass += ' today';
                }
                
                // Check if day has any items
                const dayTasks = this.tasks.filter(task => {
                    const taskDate = task.datetime.toDate ? task.datetime.toDate() : new Date(task.datetime);
                    return this.isSameDay(taskDate, currentDate);
                });
                
                const dayEvents = this.events.filter(event => {
                    const eventDate = event.date.toDate ? event.date.toDate() : new Date(event.date);
                    return this.isSameDay(eventDate, currentDate);
                });
                
                const dayDiaryEntries = this.diaryEntries.filter(entry => {
                    const entryDate = entry.date.toDate ? entry.date.toDate() : new Date(entry.date);
                    return this.isSameDay(entryDate, currentDate);
                });
                
                const totalItems = dayTasks.length + dayEvents.length + dayDiaryEntries.length;
                
                if (totalItems > 0) {
                    dayClass += ' has-items';
                }
                
                calendarHTML += `
                    <div class="${dayClass}" data-date="${currentDate.toISOString()}">
                        <div class="day-number">${currentDate.getDate()}</div>
                        ${totalItems > 0 ? `
                            <div class="day-indicators">
                                ${dayTasks.length > 0 ? '<div class="day-indicator task-indicator" title="' + dayTasks.length + ' task(s)">📋</div>' : ''}
                                ${dayEvents.length > 0 ? '<div class="day-indicator event-indicator" title="' + dayEvents.length + ' event(s)">⭐</div>' : ''}
                                ${dayDiaryEntries.length > 0 ? '<div class="day-indicator diary-indicator" title="' + dayDiaryEntries.length + ' diary entry(ies)">📖</div>' : ''}
                            </div>
                        ` : ''}
                    </div>
                `;
            }
            
            calendarHTML += '</div>';
        }

        calendarGrid.innerHTML = calendarHTML;
        
        // Add click events to calendar days
        calendarGrid.querySelectorAll('.calendar-day').forEach(dayElement => {
            dayElement.addEventListener('click', () => {
                const dateString = dayElement.dataset.date;
                const date = new Date(dateString);
                this.showDayItems(date);
            });
        });
        
        // Add calendar navigation event listeners
        this.setupCalendarNavigation();
    }

    setupCalendarNavigation() {
        const prevMonthBtn = document.getElementById('prev-month');
        const nextMonthBtn = document.getElementById('next-month');
        
        if (prevMonthBtn) {
            prevMonthBtn.onclick = () => this.changeMonth(-1);
        }
        
        if (nextMonthBtn) {
            nextMonthBtn.onclick = () => this.changeMonth(1);
        }
    }

    showDayItems(date) {
        const dayTasks = this.tasks.filter(task => {
            const taskDate = task.datetime.toDate ? task.datetime.toDate() : new Date(task.datetime);
            return this.isSameDay(taskDate, date);
        });
        
        const dayEvents = this.events.filter(event => {
            const eventDate = event.date.toDate ? event.date.toDate() : new Date(event.date);
            return this.isSameDay(eventDate, date);
        });
        
        const dayDiaryEntries = this.diaryEntries.filter(entry => {
            const entryDate = entry.date.toDate ? entry.date.toDate() : new Date(entry.date);
            return this.isSameDay(entryDate, date);
        });
        
        const totalItems = dayTasks.length + dayEvents.length + dayDiaryEntries.length;
        
        if (totalItems === 0) {
            this.showModal(`No items scheduled for ${this.formatDate(date)}`, 'No tasks, events, or diary entries for this date.');
            return;
        }
        
        let modalContent = `
            <div class="day-items-modal">
                <div class="modal-header">
                    <h3>${this.formatDate(date)}</h3>
                    <button class="close-modal" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body">
        `;
        
        // Tasks Section
        if (dayTasks.length > 0) {
            modalContent += `
                <div class="items-section">
                    <h4><i class="fas fa-tasks"></i> Tasks (${dayTasks.length})</h4>
                    <div class="items-list">
            `;
            
            dayTasks.forEach(task => {
                const taskDate = task.datetime.toDate ? task.datetime.toDate() : new Date(task.datetime);
                const isCompleted = task.completed ? 'completed' : '';
                const priorityClass = `priority-${task.priority}`;
                
                modalContent += `
                    <div class="item-card task-item ${isCompleted} ${priorityClass}">
                        <div class="item-header">
                            <div class="item-title">${task.title}</div>
                            <div class="item-time">${taskDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
                        </div>
                        ${task.description ? `<div class="item-description">${task.description}</div>` : ''}
                        <div class="item-meta">
                            <span class="priority-badge ${priorityClass}">${task.priority}</span>
                            <span class="category-badge">${task.category}</span>
                        </div>
                    </div>
                `;
            });
            
            modalContent += `
                    </div>
                </div>
            `;
        }
        
        // Events Section
        if (dayEvents.length > 0) {
            modalContent += `
                <div class="items-section">
                    <h4><i class="fas fa-star"></i> Events (${dayEvents.length})</h4>
                    <div class="items-list">
            `;
            
            dayEvents.forEach(event => {
                const eventDate = event.date.toDate ? event.date.toDate() : new Date(event.date);
                
                modalContent += `
                    <div class="item-card event-item">
                        <div class="item-header">
                            <div class="item-title">${event.title}</div>
                            ${event.time ? `<div class="item-time">${event.time}</div>` : ''}
                        </div>
                        ${event.description ? `<div class="item-description">${event.description}</div>` : ''}
                        <div class="item-meta">
                            <span class="event-type-badge">${event.type}</span>
                        </div>
                    </div>
                `;
            });
            
            modalContent += `
                    </div>
                </div>
            `;
        }
        
        // Diary Entries Section
        if (dayDiaryEntries.length > 0) {
            modalContent += `
                <div class="items-section">
                    <h4><i class="fas fa-book"></i> Diary Entries (${dayDiaryEntries.length})</h4>
                    <div class="items-list">
            `;
            
            dayDiaryEntries.forEach(entry => {
                modalContent += `
                    <div class="item-card diary-item">
                        <div class="item-header">
                            <div class="item-title">${entry.title}</div>
                        </div>
                        <div class="item-description">${entry.content.substring(0, 100)}${entry.content.length > 100 ? '...' : ''}</div>
                    </div>
                `;
            });
            
            modalContent += `
                    </div>
                </div>
            `;
        }
        
        modalContent += `
                </div>
            </div>
        `;
        
        this.showModal(`Items for ${this.formatDate(date)}`, modalContent);
    }

    showModal(title, content) {
        // Remove any existing modals
        const existingModal = document.querySelector('.modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }
        
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="close-modal" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    // Notifications
    setupNotificationCheck() {
        if ('Notification' in window) {
            if (Notification.permission === 'default') {
                setTimeout(() => {
                    document.getElementById('notification-modal').classList.remove('hidden');
                }, 2000);
            }
        }
    }

    async enableNotifications() {
        try {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                this.showSuccess('Notifications enabled! You\'ll receive alerts for your tasks.');
                this.startNotificationCheck();
                this.playNotificationSound();
            } else {
                this.showError('Notification permission denied. You can enable it later in your browser settings.');
            }
        } catch (error) {
            this.showError('Failed to enable notifications: ' + error.message);
        }
    }

    hideNotificationModal() {
        document.getElementById('notification-modal').classList.add('hidden');
    }

    startNotificationCheck() {
        if (Notification.permission === 'granted') {
            this.notificationCheckInterval = setInterval(() => {
                this.checkForNotifications();
            }, 60000); // Check every minute
        }
    }

    stopNotificationCheck() {
        if (this.notificationCheckInterval) {
            clearInterval(this.notificationCheckInterval);
            this.notificationCheckInterval = null;
        }
    }

    checkForNotifications() {
        if (!this.currentUser || !this.tasks.length) return;

        const now = new Date();
        const upcomingTasks = this.tasks.filter(task => {
            if (task.completed) return false;
            
            const taskTime = task.datetime.toDate ? task.datetime.toDate() : new Date(task.datetime);
            const timeDiff = taskTime.getTime() - now.getTime();
            const minutesDiff = timeDiff / (1000 * 60);
            
            // Notify for tasks due in the next 15 minutes
            return minutesDiff >= 0 && minutesDiff <= 15;
        });

        upcomingTasks.forEach(task => {
            const taskTime = task.datetime.toDate ? task.datetime.toDate() : new Date(task.datetime);
            const timeDiff = taskTime.getTime() - now.getTime();
            const minutesDiff = Math.floor(timeDiff / (1000 * 60));
            
            if (minutesDiff >= 0 && minutesDiff <= 15) {
                this.showNotification(
                    `Task Reminder: ${task.title}`,
                    `Your task "${task.title}" is due in ${minutesDiff} minutes!`
                );
                this.playNotificationSound();
            }
        });
    }

    playNotificationSound() {
        try {
            this.notificationSound.currentTime = 0;
            this.notificationSound.play().catch(e => console.log('Audio play failed:', e));
        } catch (error) {
            console.log('Notification sound error:', error);
        }
    }

    showNotification(title, body) {
        if (Notification.permission === 'granted') {
            const notification = new Notification(title, {
                body: body,
                icon: '/favicon.ico',
                badge: '/favicon.ico',
                tag: 'task-reminder',
                requireInteraction: true
            });
            
            notification.onclick = () => {
                window.focus();
                notification.close();
            };
        }
    }

    // Data Loading
    async loadUserData() {
        if (!this.currentUser) return;
        
        this.loadTasks();
        this.loadDiaryEntries();
        this.loadEvents();
        this.loadWellnessGoals();
        this.loadUserProfile();
        this.updateHomeStats();
        this.updateRecentActivity();
        this.updateTaskInsights();
        this.loadDailyQuote();
        this.updateWelcomeMessage();
        this.loadWellnessTip();
        this.updateTodayOverview();
        this.setupWellnessGoalListeners();
        
        // Initialize calendar
        this.renderCalendar();
        
        // Set up real-time listeners
        this.setupRealtimeListeners();
    }

    setupRealtimeListeners() {
        if (!this.currentUser) return;

        // Tasks real-time listener
        db.collection('tasks')
            .where('userId', '==', this.currentUser.uid)
            .onSnapshot((snapshot) => {
                this.tasks = [];
                snapshot.forEach(doc => {
                    this.tasks.push({ id: doc.id, ...doc.data() });
                });
                this.renderTasks();
                this.updateHomeStats();
                this.updateTaskInsights();
                this.updateTodayOverview();
            });

        // Diary entries real-time listener
        db.collection('diaryEntries')
            .where('userId', '==', this.currentUser.uid)
            .onSnapshot((snapshot) => {
                this.diaryEntries = [];
                snapshot.forEach(doc => {
                    this.diaryEntries.push({ id: doc.id, ...doc.data() });
                });
                this.renderDiaryEntries();
                this.updateHomeStats();
                this.updateRecentActivity();
            });

        // Events real-time listener
        db.collection('events')
            .where('userId', '==', this.currentUser.uid)
            .onSnapshot((snapshot) => {
                this.events = [];
                snapshot.forEach(doc => {
                    this.events.push({ id: doc.id, ...doc.data() });
                });
                this.renderEvents();
                this.updateHomeStats();
                this.updateTodayOverview();
            });

        // Wellness goals real-time listener
        const today = new Date().toISOString().split('T')[0];
        db.collection('wellnessGoals')
            .where('userId', '==', this.currentUser.uid)
            .where('date', '==', today)
            .onSnapshot((snapshot) => {
                if (!snapshot.empty) {
                    const goalData = snapshot.docs[0].data();
                    this.wellnessGoals = goalData.goals || {};
                } else {
                    this.wellnessGoals = {};
                }
                this.updateWellnessGoalsUI();
                this.updateTodayOverview();
            });
    }

    // Utility Functions
    formatDateTime(date) {
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatDate(date) {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    isSameDay(date1, date2) {
        return date1.getFullYear() === date2.getFullYear() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getDate() === date2.getDate();
    }

    showSuccess(message) {
        // Simple success notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    showError(message) {
        // Simple error notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Event Management
    toggleEventForm() {
        const form = document.getElementById('add-event-form');
        form.classList.toggle('hidden');
        
        if (!form.classList.contains('hidden')) {
            document.getElementById('event-title').value = '';
            document.getElementById('event-description').value = '';
            document.getElementById('event-type').value = '';
            document.getElementById('event-reminder').value = 'none';
            document.getElementById('event-date').value = new Date().toISOString().split('T')[0];
            document.getElementById('event-time').value = '';
        }
    }

    async saveEvent() {
        const title = document.getElementById('event-title').value.trim();
        const type = document.getElementById('event-type').value;
        const date = document.getElementById('event-date').value;
        const time = document.getElementById('event-time').value;
        const description = document.getElementById('event-description').value.trim();
        const reminder = document.getElementById('event-reminder').value;

        if (!title || !type || !date) {
            this.showError('Please fill in all required fields');
            return;
        }

        try {
            const eventData = {
                title,
                type,
                date: new Date(date),
                time: time || null,
                description,
                reminder,
                userId: this.currentUser.uid,
                createdAt: new Date()
            };

            await db.collection('events').add(eventData);
            this.toggleEventForm();
            this.showSuccess('Event saved successfully!');
        } catch (error) {
            this.showError('Failed to save event: ' + error.message);
        }
    }

    async loadEvents() {
        try {
            const snapshot = await db.collection('events')
                .where('userId', '==', this.currentUser.uid)
                .orderBy('date', 'asc')
                .get();

            this.events = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            this.renderEvents();
        } catch (error) {
            console.error('Error loading events:', error);
        }
    }

    renderEvents() {
        const eventsList = document.getElementById('events-list');
        
        if (this.events.length === 0) {
            eventsList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-star"></i>
                    <h3>No events yet</h3>
                    <p>Add your first event to start organizing your special occasions!</p>
                </div>
            `;
            return;
        }

        eventsList.innerHTML = this.events.map(event => {
            const eventDate = event.date.toDate ? event.date.toDate() : new Date(event.date);
            const isToday = this.isSameDay(eventDate, new Date());
            const isUpcoming = eventDate > new Date();
            
            return `
                <div class="event-item" data-event-id="${event.id}">
                    <div class="event-header">
                        <div>
                            <div class="event-title">${event.title}</div>
                            <div class="event-date">
                                <i class="fas fa-calendar"></i>
                                ${this.formatDate(eventDate)} ${event.time ? `at ${event.time}` : ''} ${isToday ? '(Today)' : ''} ${isUpcoming ? '(Upcoming)' : ''}
                            </div>
                        </div>
                        <div class="event-type">${event.type}</div>
                    </div>
                    ${event.description ? `<div class="event-description">${event.description}</div>` : ''}
                    <div class="event-actions">
                        <button class="delete-event-btn" data-event-id="${event.id}" data-action="delete">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    async deleteEvent(eventId) {
        if (confirm('Are you sure you want to delete this event?')) {
            try {
                await db.collection('events').doc(eventId).delete();
                await this.loadEvents();
                this.showSuccess('Event deleted successfully!');
            } catch (error) {
                this.showError('Failed to delete event: ' + error.message);
            }
        }
    }

    // Wellness Goals
    async loadWellnessGoals() {
        console.log('Loading wellness goals...');
        try {
            const today = new Date().toISOString().split('T')[0];
            console.log('Today\'s date:', today);
            
            // Always reset wellness goals for a new day
            this.wellnessGoals = {};
            
            // Check if we have goals for today
            const snapshot = await db.collection('wellnessGoals')
                .where('userId', '==', this.currentUser.uid)
                .where('date', '==', today)
                .get();

            console.log('Wellness goals snapshot:', snapshot.empty ? 'empty' : 'has data');

            if (!snapshot.empty) {
                const goalData = snapshot.docs[0].data();
                this.wellnessGoals = goalData.goals || {};
                console.log('Loaded wellness goals:', this.wellnessGoals);
            }
            
            this.updateWellnessGoalsUI();
            console.log('Wellness goals UI updated');
        } catch (error) {
            console.error('Error loading wellness goals:', error);
            // Reset to empty state on error
            this.wellnessGoals = {};
            this.updateWellnessGoalsUI();
        }
    }

    async toggleWellnessGoal(goalType) {
        console.log('Toggling wellness goal:', goalType);
        const today = new Date().toISOString().split('T')[0];
        const goalId = `wellness-${today}`;
        
        try {
            const wasCompleted = this.wellnessGoals[goalType];
            console.log('Goal was completed:', wasCompleted);
            
            if (!wasCompleted) {
                // Mark as completed
                this.wellnessGoals[goalType] = true;
                await db.collection('wellnessGoals').doc(goalId).set({
                    userId: this.currentUser.uid,
                    date: today,
                    goals: this.wellnessGoals
                }, { merge: true });
                this.showSuccess(`Great! You completed your ${goalType} goal for today! 🌟`);
                console.log('Goal marked as completed');
            } else {
                // Unmark as completed
                delete this.wellnessGoals[goalType];
                await db.collection('wellnessGoals').doc(goalId).set({
                    userId: this.currentUser.uid,
                    date: today,
                    goals: this.wellnessGoals
                }, { merge: true });
                this.showSuccess(`Reset ${goalType} goal. You can mark it complete again! 🔄`);
                console.log('Goal reset');
            }
            
            this.updateWellnessGoalsUI();
        } catch (error) {
            console.error('Error toggling wellness goal:', error);
            this.showError('Failed to update wellness goal: ' + error.message);
        }
    }

    setupWellnessGoalListeners() {
        console.log('Setting up wellness goal listeners...');
        // Remove all existing listeners first
        document.querySelectorAll('.goal-btn').forEach(btn => {
            btn.removeEventListener('click', this.handleWellnessGoalClick.bind(this));
        });
        
        // Add new listeners with proper binding
        const goalButtons = document.querySelectorAll('.goal-btn');
        console.log('Found goal buttons:', goalButtons.length);
        
        goalButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const goalType = e.target.dataset.goal;
                console.log('Goal button clicked:', goalType);
                if (goalType) {
                    this.toggleWellnessGoal(goalType);
                }
            });
        });
        console.log('Wellness goal listeners setup complete');
    }

    handleWellnessGoalClick(e) {
        e.preventDefault();
        e.stopPropagation();
        const goalType = e.target.dataset.goal;
        if (goalType) {
            this.toggleWellnessGoal(goalType);
        }
    }

    updateWellnessGoalsUI() {
        console.log('Updating wellness goals UI...');
        const goalCards = document.querySelectorAll('.goal-card');
        console.log('Found goal cards:', goalCards.length);
        
        goalCards.forEach(card => {
            const goalType = card.id.replace('-goal', '');
            const btn = card.querySelector('.goal-btn');
            
            if (this.wellnessGoals[goalType]) {
                card.classList.add('completed');
                btn.textContent = 'Completed ✓';
                btn.classList.add('completed');
                console.log(`Goal ${goalType} marked as completed`);
            } else {
                card.classList.remove('completed');
                btn.textContent = 'Mark Complete';
                btn.classList.remove('completed');
                console.log(`Goal ${goalType} marked as incomplete`);
            }
        });
        
        // Re-setup listeners after UI update
        this.setupWellnessGoalListeners();
        
        // Update home stats
        this.updateTodayOverview();
        console.log('Wellness goals UI update complete');
    }

    // Daily Quote
    async loadDailyQuote() {
        const quotes = [
            { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
            { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
            { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
            { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
            { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
            { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
            { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
            { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" }
        ];

        const today = new Date().getDate();
        const quote = quotes[today % quotes.length];
        
        document.getElementById('daily-quote').textContent = quote.text;
        document.getElementById('quote-author').textContent = `- ${quote.author}`;

        // Update welcome message based on time of day
        this.updateWelcomeMessage();
    }

    updateWelcomeMessage() {
        const hour = new Date().getHours();
        let greeting = '';
        
        if (hour < 12) {
            greeting = 'Good Morning';
        } else if (hour < 17) {
            greeting = 'Good Afternoon';
        } else {
            greeting = 'Good Evening';
        }
        
        const welcomeElement = document.querySelector('.home-header h2');
        if (welcomeElement) {
            welcomeElement.textContent = `${greeting} to DailyMate`;
        }
    }

    // Wellness Tips
    async loadWellnessTip() {
        const tips = [
            "Take a 5-minute break every hour to stretch and move around.",
            "Practice deep breathing exercises for 2-3 minutes to reduce stress.",
            "Stay hydrated by drinking water throughout the day.",
            "Take a short walk outside to get some fresh air and vitamin D.",
            "Practice gratitude by writing down 3 things you're thankful for today.",
            "Limit screen time before bed for better sleep quality.",
            "Try a new healthy recipe or meal prep for the week.",
            "Connect with a friend or family member today.",
            "Do some light stretching or yoga to improve flexibility.",
            "Take time to read a book or listen to calming music."
        ];

        const today = new Date().getDate();
        const tip = tips[today % tips.length];
        
        document.getElementById('tip-text').textContent = tip;
    }

    // Update Today's Overview
    updateTodayOverview() {
        const today = new Date().toISOString().split('T')[0];
        
        // Today's tasks
        const todayTasks = this.tasks.filter(task => {
            const taskDate = task.datetime.toDate ? task.datetime.toDate() : new Date(task.datetime);
            return this.isSameDay(taskDate, new Date());
        });
        document.getElementById('today-tasks-count').textContent = `${todayTasks.length} tasks`;

        // Today's wellness goals completed
        const completedGoals = Object.values(this.wellnessGoals).filter(completed => completed).length;
        const totalGoals = 5; // We have 5 wellness goals
        document.getElementById('today-mood').textContent = `${completedGoals}/${totalGoals} wellness goals completed`;

        // Upcoming events
        const upcomingEvents = this.events.filter(event => {
            const eventDate = event.date.toDate ? event.date.toDate() : new Date(event.date);
            return eventDate >= new Date();
        });
        document.getElementById('upcoming-events').textContent = `${upcomingEvents.length} events`;
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        this.showSuccess(`Switched to ${this.currentTheme} theme! 🌙`);
    }

    showSwitchAccountModal() {
        const modalContent = `
            <div class="switch-account-modal">
                <h3>Switch Account</h3>
                <div class="account-list">
                    <div class="account-item">
                        <div class="account-avatar">
                            ${this.currentUser.email.charAt(0).toUpperCase()}
                        </div>
                        <div class="account-info">
                            <div class="account-email">${this.currentUser.email}</div>
                            <div class="account-status">Current Account</div>
                        </div>
                        <div class="current-account">Active</div>
                    </div>
                </div>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">
                    To switch to a different account, you'll need to logout first.
                </p>
                <div class="switch-account-actions">
                    <button class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">
                        Cancel
                    </button>
                    <button class="btn-primary" onclick="app.handleLogout()">
                        Logout & Switch
                    </button>
                </div>
            </div>
        `;
        this.showModal('Switch Account', modalContent);
    }

    setupTaskActionListeners() {
        // Setup task action buttons (complete, delete, edit)
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('complete-btn')) {
                const taskId = e.target.dataset.taskId;
                const action = e.target.dataset.action;
                if (taskId && action) {
                    if (action === 'complete') {
                        this.completeTask(taskId);
                    } else if (action === 'uncomplete') {
                        this.uncompleteTask(taskId);
                    }
                }
            } else if (e.target.classList.contains('delete-btn')) {
                const taskId = e.target.dataset.taskId;
                if (taskId) {
                    this.deleteTask(taskId);
                }
            } else if (e.target.classList.contains('edit-btn')) {
                const taskId = e.target.dataset.taskId;
                if (taskId) {
                    // Edit functionality can be added here
                    this.showSuccess('Edit feature coming soon!');
                }
            }
        });
    }

    setupEventActionListeners() {
        // Setup event action buttons (delete)
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-event-btn')) {
                const eventId = e.target.dataset.eventId;
                if (eventId) {
                    this.deleteEvent(eventId);
                }
            }
        });
    }

    setupDiaryActionListeners() {
        // Setup diary action buttons (delete)
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('edit-entry-btn')) {
                const entryId = e.target.dataset.entryId;
                if (entryId) {
                    this.editDiaryEntry(entryId);
                }
            } else if (e.target.classList.contains('delete-entry-btn')) {
                const entryId = e.target.dataset.entryId;
                if (entryId) {
                    this.deleteDiaryEntry(entryId);
                }
            }
        });
    }

}

// Add slideIn animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app
const app = new DailyMateApp();
app.init(); 