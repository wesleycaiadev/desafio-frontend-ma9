import { useState } from "react";
import { ProductList } from "./components/ProductList/ProductList";
import { LoadingSplash } from "./components/LoadingSplash/LoadingSplash";
import ma9Logo from "./assets/ma9-logo.png";
import "./App.css";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <LoadingSplash onComplete={() => setShowSplash(false)} />}
      <div className="app-layout">
        <header className="app-header">
          <div className="header-left">
            <div className="header-logo">
              <img src={ma9Logo} alt="MA9 Logo" className="logo-img" />
              <div className="logo-divider"></div>
              <span className="logo-text">Gerenciador de Produtos</span>
            </div>
          </div>
          <div className="header-right">
            <div className="header-avatar" title="João Dias">
              JD
            </div>
          </div>
        </header>

        <main className="app-main">
          <ProductList />
        </main>

        <footer className="app-footer">
          <span className="footer-left">MA9 · Gerenciador de Produtos v1.0.0</span>
        </footer>
      </div>
    </>
  );
}

export default App;