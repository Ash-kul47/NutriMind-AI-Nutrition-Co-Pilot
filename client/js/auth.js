let isLogin = true;

document.getElementById('toggle-auth').addEventListener('click', () => {
  isLogin = !isLogin;
  
  const title = document.getElementById('auth-title');
  const btn = document.getElementById('submit-btn');
  const nameGroup = document.getElementById('name-group');
  const nameInput = document.getElementById('name');
  const toggleText = document.getElementById('toggle-text');
  
  if(isLogin) {
    title.innerText = 'Welcome Back';
    btn.innerText = 'Login';
    nameGroup.style.display = 'none';
    nameInput.required = false;
    toggleText.innerHTML = `Don't have an account? <span class="pointer" id="toggle-auth">Sign up</span>`;
  } else {
    title.innerText = 'Create Account';
    btn.innerText = 'Sign Up';
    nameGroup.style.display = 'block';
    nameInput.required = true;
    toggleText.innerHTML = `Already have an account? <span class="pointer" id="toggle-auth">Login</span>`;
  }
  
  // Reattach listener since innerHTML replaced the element
  document.getElementById('toggle-auth').addEventListener('click', arguments.callee);
});

document.getElementById('auth-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const name = document.getElementById('name').value;
  
  const endpoint = isLogin ? '/auth/login' : '/auth/register';
  const body = isLogin ? { email, password } : { name, email, password };
  
  try {
    const data = await apiFetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(body)
    });
    
    // Store credentials
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    
    // Redirect
    window.location.href = 'dashboard.html';
  } catch(err) {
    alert(err.message);
  }
});

// redirect if already logged in
if (localStorage.getItem('token')) {
  window.location.href = 'dashboard.html';
}
