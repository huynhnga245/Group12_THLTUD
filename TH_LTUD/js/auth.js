// auth.js - demo only
document.addEventListener('DOMContentLoaded',()=>{
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', e=>{
      e.preventDefault();
      // demo: just go to home
      window.location.href = 'home.html';
    });
  }
  const registerForm = document.getElementById('registerForm');
  if(registerForm){
    registerForm.addEventListener('submit', e=>{
      e.preventDefault();
      alert('Đăng ký thành công (demo)');
      window.location.href = 'home.html';
    });
  }
});