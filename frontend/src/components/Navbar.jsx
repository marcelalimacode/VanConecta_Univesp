// frontend/src/components/Navbar.jsx

import React from "react";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2>VanConecta</h2>
    </nav>
  );
};

const styles = {
  nav: {
    padding: "12px 20px",
    backgroundColor: "#1e1e1e",
    color: "#fff",
  },
};

export default Navbar;