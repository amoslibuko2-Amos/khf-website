/*import { API_URL } from '../config.js';

export default function adminLogin() {
  return `
  <div class="min-h-screen bg-khf-black text-white flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-khf-red to-khf-green text-white font-head font-extrabold text-xl grid place-items-center mx-auto mb-4 border-2 border-white">KHF</div>
        <h1 class="font-head text-3xl uppercase">Admin Login</h1>
        <p class="text-slate-400 text-sm mt-1">Kenya Handball Federation Dashboard</p>
        <p class="text-slate-500 text-xs mt-1">API: ${API_URL}</p>
      </div>
      <form id="adminLoginForm" class="bg-khf-dark rounded-xl p-6 space-y-4">
        <div>
          <label class="block text-xs uppercase text-slate-400 mb-1">Email</label>
          <input name="email" type="email" required class="w-full bg-khf-black border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-khf-red"/>
        </div>
        <div>
          <label class="block text-xs uppercase text-slate-400 mb-1">Password</label>
          <input name="password" type="password" required class="w-full bg-khf-black border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-khf-red"/>
        </div>
        <button type="submit" class="bg-khf-red hover:bg-red-700 w-full py-2.5 rounded-lg font-bold text-sm">Sign In</button>
        <p id="loginError" class="hidden text-red-400 text-xs text-center"></p>
        <a href="#/" class="block text-center text-xs text-slate-400 hover:text-white mt-2">← Back to website</a>
      </form>
    </div>
  </div>

  <script>
    document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target;
      const errEl = document.getElementById('loginError');
      errEl.classList.add('hidden');

      try {
        const res = await fetch('${API_URL}/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: form.email.value,
            password: form.password.value,
          }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || 'Invalid credentials');
        }

        const { token, user } = await res.json();
        localStorage.setItem('khf_token', token);
        localStorage.setItem('khf_user', JSON.stringify(user));
        window.location.hash = '#/admin';
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      }
    });
  </script>`;
} */
import { API_URL } from '../config.js';

/**
 * #/admin-login — the KHF admin sign-in screen.
 *
 * Sign In now posts to  api/auth-login.php  on your own hosting.
 * On success the PHP session is started and the browser is taken to the
 * admin panel at  /admin/index.php  (the editors live in the admin folder).
 */
export default function adminLogin() {
  return `
  <div class="min-h-screen bg-khf-black text-white flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-khf-red to-khf-green text-white font-head font-extrabold text-xl grid place-items-center mx-auto mb-4 border-2 border-white">KHF</div>
        <h1 class="font-head text-3xl uppercase">Admin Login</h1>
        <p class="text-slate-400 text-sm mt-1">Kenya Handball Federation Dashboard</p>
      </div>
      <form id="adminLoginForm" class="bg-khf-dark rounded-xl p-6 space-y-4">
        <div>
          <label class="block text-xs uppercase text-slate-400 mb-1">Username</label>
          <input name="username" type="text" required autocomplete="username" class="w-full bg-khf-black border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-khf-red"/>
        </div>
        <div>
          <label class="block text-xs uppercase text-slate-400 mb-1">Password</label>
          <input name="password" type="password" required autocomplete="current-password" class="w-full bg-khf-black border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-khf-red"/>
        </div>
        <button type="submit" class="bg-khf-red hover:bg-red-700 w-full py-2.5 rounded-lg font-bold text-sm">Sign In</button>
        <p id="loginError" class="hidden text-red-400 text-xs text-center"></p>
        <a href="#/" class="block text-center text-xs text-slate-400 hover:text-white mt-2">← Back to website</a>
      </form>
    </div>
  </div>`;
}

/* ----------------------------------------------------------------------------
 * One listener for the whole page (attached once, when this module loads), so
 * it still works when the page is re-rendered by the router.
 * -------------------------------------------------------------------------- */
if (typeof document !== 'undefined') {
  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (!form || form.id !== 'adminLoginForm') return;

    e.preventDefault();

    const errEl = document.getElementById('loginError');
    if (errEl) errEl.classList.add('hidden');

    const button = form.querySelector('button[type="submit"]');
    if (button) { button.disabled = true; button.textContent = 'Signing in…'; }

    const showError = (msg) => {
      if (errEl) { errEl.textContent = msg; errEl.classList.remove('hidden'); }
    };

    try {
      /* api/auth-login.php sits next to index.html — the same place as api/data.php */
      const url = new URL('api/auth-login.php', document.baseURI).href;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          username: form.username.value.trim(),
          password: form.password.value,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Wrong username or password.');

      /* Session cookie is set. Open the admin panel. */
      window.location.href = new URL('admin/index.php', document.baseURI).href;
    } catch (err) {
      showError(err.message || 'Could not reach the server.');
      if (button) { button.disabled = false; button.textContent = 'Sign In'; }
    }
  });
}
