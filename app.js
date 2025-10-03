// Minimal behavior for toggling, form handling and optional Web3 wallet connect.
// Replace console.log() calls with real API calls as needed.

document.addEventListener('DOMContentLoaded', () => {
  // UI elements
  const loginBtn = document.getElementById('show-login');
  const signupBtn = document.getElementById('show-signup');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');

  const connectLogin = document.getElementById('connect-wallet-login');
  const connectSignup = document.getElementById('connect-wallet-signup');
  const walletStatus = document.getElementById('wallet-status');
  const yearEl = document.getElementById('year');

  yearEl.textContent = new Date().getFullYear();

  function showForm(which){
    if(which === 'login'){
      loginForm.classList.add('active');
      signupForm.classList.remove('active');
      loginBtn.classList.add('active');
      signupBtn.classList.remove('active');
    } else {
      signupForm.classList.add('active');
      loginForm.classList.remove('active');
      signupBtn.classList.add('active');
      loginBtn.classList.remove('active');
    }
  }

  loginBtn.addEventListener('click', () => showForm('login'));
  signupBtn.addEventListener('click', () => showForm('signup'));

  // Simple client-side validation + placeholder submit handler
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.email.value.trim();
    const password = loginForm.password.value;
    if(!email || !password){
      alert('Please fill in both email and password.');
      return;
    }
    // TODO: Replace with real login API call
    console.log('Login attempt', { email, password, remember: loginForm.remember.checked });
    walletStatus.textContent = 'Login submitted (see console).';
  });

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = signupForm.name.value.trim();
    const email = signupForm.email.value.trim();
    const password = signupForm.password.value;
    const confirm = signupForm.confirm.value;
    if(!name || !email || !password || !confirm){
      alert('Please complete all fields.');
      return;
    }
    if(password !== confirm){
      alert('Passwords do not match.');
      return;
    }
    // TODO: Replace with real signup API call
    console.log('Signup attempt', { name, email, password });
    walletStatus.textContent = 'Signup submitted (see console).';
  });

  // Web3 wallet connect (MetaMask / ethereum provider)
  async function connectWallet(){
    if(window.ethereum){
      try{
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const account = accounts[0];
        walletStatus.textContent = 'Connected: ' + account;
        console.log('Wallet connected', account);
        return account;
      }catch(err){
        console.error('User rejected connection or error', err);
        walletStatus.textContent = 'Wallet connection canceled or failed.';
      }
    } else {
      walletStatus.textContent = 'No Ethereum provider detected. Install MetaMask to connect.';
    }
  }

  connectLogin.addEventListener('click', () => connectWallet());
  connectSignup.addEventListener('click', () => connectWallet());
});
