const API_BASE = 'http://localhost:5000/api';

// --- API FETCH UTILITY ---
const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json();
  
  if (!res.ok) {
    throw new Error(data.message || 'API Error');
  }
  return data;
};

// --- AUTHENTICATION LOGIC (index.html) ---
if (document.getElementById('auth-form')) {
  let isLogin = true;
  const authForm = document.getElementById('auth-form');
  const toggleAuth = document.getElementById('toggle-auth');
  const nameGroup = document.getElementById('name-group');
  const nameInput = document.getElementById('name');
  const title = document.getElementById('auth-title');
  const authBtn = document.getElementById('auth-btn');

  // Redirect if already logged in
  if (localStorage.getItem('token')) {
    window.location.href = 'dashboard.html';
  }

  toggleAuth.addEventListener('click', () => {
    isLogin = !isLogin;
    if (isLogin) {
      title.innerText = 'Login to NutriMind';
      authBtn.innerText = 'Login';
      nameGroup.style.display = 'none';
      nameInput.required = false;
      toggleAuth.innerText = "Don't have an account? Register";
    } else {
      title.innerText = 'Create Account';
      authBtn.innerText = 'Register';
      nameGroup.style.display = 'flex';
      nameInput.required = true;
      toggleAuth.innerText = "Already have an account? Login";
    }
  });

  authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('name').value;

    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const body = isLogin ? { email, password } : { name, email, password };
      
      const res = await apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(body)
      });

      // Persist to local storage
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res));
      
      window.location.href = 'dashboard.html';
    } catch (err) {
      alert("Error: " + err.message);
    }
  });
}

// --- DASHBOARD LOGIC (dashboard.html) ---
if (document.getElementById('dashboard-page')) {
  
  // Protect Route
  if (!localStorage.getItem('token')) {
    window.location.href = 'index.html';
  }

  const user = JSON.parse(localStorage.getItem('user'));
  document.getElementById('user-info').innerText = `Hello, ${user.name.split(' ')[0]}`;

  document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
  });

  // Core Data Fetching Loop
  const loadDashboard = async () => {
    try {
      // 1. Fetch & Render Health Score
      const scoreRes = await apiFetch('/health-score');
      const scoreVal = document.getElementById('health-score-val');
      
      if (scoreRes && scoreRes.score !== undefined) {
        scoreVal.innerText = scoreRes.score;
        
        // Colorize score
        if (scoreRes.score >= 70) scoreVal.style.color = 'var(--good)';
        else if (scoreRes.score >= 40) scoreVal.style.color = 'var(--warning)';
        else scoreVal.style.color = 'var(--bad)';
        
        document.getElementById('health-breakdown').innerText = 
          `Diet: ${scoreRes.breakdown.diet}/50 • Consistency: ${scoreRes.breakdown.consistency}/30 • Junk Penalty: -${scoreRes.breakdown.junkPenalty}`;
      }

      // 2. Fetch & Render Real-Time Notifications
      const notifs = await apiFetch('/notifications');
      const notifBox = document.getElementById('notifications-box');
      notifBox.innerHTML = '';
      
      if (notifs.length === 0) {
        notifBox.innerHTML = '<p class="text-muted text-sm">Everything looking good. No interventions fired.</p>';
      } else {
        notifs.slice(0, 4).forEach(n => {
          notifBox.innerHTML += `<div class="notification ${n.type}">${n.message}</div>`;
        });
      }

      // 3. Fetch & Render History
      const history = await apiFetch('/food-log');
      const histBox = document.getElementById('history-box');
      histBox.innerHTML = '';
      
      if (history.length === 0) {
        histBox.innerHTML = '<p class="text-muted text-sm">No meals logged yet today.</p>';
      } else {
        history.slice(0, 5).forEach(log => {
          const cls = log.foodType === 'healthy' ? 'healthy' : log.foodType === 'junk' ? 'junk' : 'neutral';
          const time = new Date(log.loggedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
          
          histBox.innerHTML += `
            <div class="history-item ${cls}">
              <div>
                <strong>${log.foodName}</strong>
                <div class="text-sm text-muted">${log.mealType} • ${time}</div>
              </div>
              <span class="text-sm type-badge">${log.foodType.toUpperCase()}</span>
            </div>
          `;
        });
      }
    } catch (e) {
      console.error(e);
      if (e.message.includes('Not authorized') || e.message.includes('token failed')) {
        localStorage.clear();
        window.location.href = 'index.html';
      }
    }
  };

  // Initial Data Load
  loadDashboard();

  // Log Form Submission Handler
  document.getElementById('log-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const btn = document.getElementById('log-btn');
    btn.innerText = 'Analyzing...';
    btn.disabled = true;

    try {
      const payload = {
        foodName: document.getElementById('foodName').value,
        foodType: document.getElementById('foodType').value,
        mealType: document.getElementById('mealType').value,
      };

      // Call Backend to predict & store
      await apiFetch('/food-log', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      // Clear the Form
      document.getElementById('foodName').value = '';
      
      // Auto-reload dashboard data for immediate real-time feedback!
      await loadDashboard();
      
    } catch (err) {
      alert("Error logging food: " + err.message);
    } finally {
      btn.innerText = 'Log & Analyze';
      btn.disabled = false;
    }
  });
}
