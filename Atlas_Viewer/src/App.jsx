// src/App.jsx

import { useState } from "react";
import LoginModal from "./components/LoginModal"; // import the component you just made
import MainContent from "./components/MainContent";
function App() {
  // This controls whether the modal is visible or not
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  /* = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true"
    })
  */

  const handleLogInSuccess = () => {
    setIsLoggedIn(true)
    setShowLogin(false)
    //localStorage.setItem("isLoggedIn", "true")
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    //localStorage.removeItem("isLoggedIn")
  }

  return (
    <div>
      {isLoggedIn ? (
        <MainContent onLogout={handleLogout}/>
      ): (
        <div>
          <h1>Atlas</h1>
          <p>Log in to continue</p>
          {/* Clicking this sets showLogin to true, which opens the modal */}
          <button onClick={() => setShowLogin(true)}>
            Log in
          </button>

          {/* The modal receives two props:
              - isOpen: tells it whether to show or hide
              - onClose: a function it can call to close itself */}
          <LoginModal
            isOpen={showLogin}
            onClose={() => setShowLogin(false)}
            onLoginSuccess={handleLogInSuccess}
          />
          </div>
        )
      }
    </div>
  );
}

export default App;