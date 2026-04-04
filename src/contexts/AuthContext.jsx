import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock users list for fake login
  const mockUsers = {
    "authority@health.gov": { email: "authority@health.gov",password: "123", role: "authority", name: "Health Authority" },
    "worker@health.gov": { email: "worker@health.gov", password: "123",role: "healthworker", name: "Health Worker" },
    "citizen@example.com": { email: "citizen@example.com",password: "123", role: "citizen", name: "John Citizen" },
    "aranyamal32@gmail.com": { email: "aranyamal32@gmail.com",password: "123", role: "citizen", name: "Aranya Mal" },
  };

  // On mount, restore user from localStorage and mark loading false
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

 const login = (email, password) => {
  setError(null);
  setLoading(true);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const foundUser = mockUsers[email];
      if (foundUser && password === foundUser.password) {
        setUser(foundUser);
        localStorage.setItem("user", JSON.stringify(foundUser));
        setLoading(false);
        console.log("Login success:", foundUser);
        resolve(foundUser);
      } else {
        setLoading(false);
        setError("Invalid credentials");
        reject(new Error("Invalid credentials"));
      }
    }, 1000);
  });
};


  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // Only render children when loading finishes!
  if (loading) {
    return <p className="text-center mt-5">Loading authentication status...</p>;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, error, isAuthenticated: !!user, userRole: user?.role }}>
      {children}
    </AuthContext.Provider>
  );
};
