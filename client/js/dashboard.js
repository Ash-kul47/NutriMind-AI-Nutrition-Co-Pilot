checkAuth();

document.getElementById('logout-btn').addEventListener('click', logout);

const user = JSON.parse(localStorage.getItem('user'));
document.getElementById('user-name').innerText = user.name.split(' ')[0];

const loadDashboardData = async () => {
  try {
    // 1. Fetch Health Score
    const scoreRes = await apiFetch('/health-score');
    if (scoreRes && scoreRes.score !== undefined) {
      document.getElementById('score-value').innerText = scoreRes.score;
      
      const circle = document.getElementById('score-circle-display');
      let color = 'var(--success)';
      if(scoreRes.score < 50) color = 'var(--danger)';
      else if(scoreRes.score < 75) color = 'var(--warning)';
      
      circle.style.background = `conic-gradient(${color} ${scoreRes.score}%, rgba(255,255,255,0.1) 0%)`;
      document.getElementById('score-message').innerText = `Diet: ${scoreRes.breakdown.diet}/50 | Consistency: ${scoreRes.breakdown.consistency}/30`;
    }

    // 2. Fetch Interventions/Notifications
    const notifs = await apiFetch('/notifications');
    const notifsContainer = document.getElementById('notifications-container');
    notifsContainer.innerHTML = '';
    
    if (notifs.length === 0) {
      notifsContainer.innerHTML = `<p class="text-muted text-center py-2">No active interventions right now.</p>`;
    } else {
      notifs.slice(0, 4).forEach(notif => {
        notifsContainer.innerHTML += `
          <div class="notification-item ${notif.type}">
            <div>
              <strong style="text-transform: capitalize; color: var(--${notif.type === 'alert' ? 'danger' : notif.type === 'suggestion' ? 'warning' : 'success'})">${notif.type}</strong>
              <p style="font-size: 0.9rem; margin-top: 0.3rem;">${notif.message}</p>
            </div>
            ${!notif.isRead ? `<button onclick="markRead('${notif._id}')" style="background: none; border: none; color: white; cursor: pointer; opacity: 0.6;">✕</button>` : ''}
          </div>
        `;
      });
    }

    // 3. Fetch Recent Food Logs
    const history = await apiFetch('/food-log');
    const historyContainer = document.getElementById('history-container');
    historyContainer.innerHTML = '';

    if (history.length === 0) {
      historyContainer.innerHTML = `<p class="text-muted text-center py-2">No food logged yet.</p>`;
    } else {
      history.slice(0, 5).forEach(log => {
        const date = new Date(log.loggedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const typeColor = log.foodType === 'healthy' ? 'var(--success)' : log.foodType === 'junk' ? 'var(--danger)' : 'var(--text-muted)';
        
        historyContainer.innerHTML += `
          <li>
            <div>
              <strong>${log.foodName}</strong> <span style="font-size: 0.8rem; background: rgba(255,255,255,0.1); padding: 0.2rem 0.5rem; border-radius: 4px; margin-left: 0.5rem;">${log.mealType}</span>
            </div>
            <div style="text-align: right;">
              <span style="color: ${typeColor}; font-weight: 600;">${log.foodType}</span><br>
              <span style="font-size: 0.8rem; color: var(--text-muted);">${date}</span>
            </div>
          </li>
        `;
      });
    }

  } catch (error) {
    console.error("Dashboard Load Error:", error);
  }
};

window.markRead = async (id) => {
  try {
    await apiFetch(`/notifications/${id}/read`, { method: 'PATCH' });
    loadDashboardData();
  } catch(e) {}
};

// Start
loadDashboardData();
