function handleSubmit() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const messageBox = document.getElementById("messageBox");
  
    if (!email || !password) {
      messageBox.textContent = "⚠️ Please fill all fields!";
      return;
    }
  
    if (isLogin) {
      // Allow admin/124 bypass
      if (email === "admin" && password === "124") {
        messageBox.textContent = `✅ Welcome, admin! Redirecting...`;
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1000);
        return;
      }
  
      const stored = JSON.parse(localStorage.getItem(email));
      if (!stored) {
        messageBox.textContent = "❌ No account found!";
      } else if (stored.password !== password) {
        messageBox.textContent = "❌ Wrong password!";
      } else {
        messageBox.textContent = `✅ Welcome back, ${stored.email}`;
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1000);
      }
    } else {
      if (localStorage.getItem(email)) {
        messageBox.textContent = "⚠️ Account already exists!";
      } else {
        localStorage.setItem(email, JSON.stringify({ email, password }));
        messageBox.textContent = "✅ Account created!";
      }
    }
  }
  