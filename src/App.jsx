import { useEffect, useState } from "react";
import VisitorApp from "./visitor/VisitorApp";
import ClientApp from "./client/ClientApp";
import AdminApp from "./admin/AdminApp";
import { translations } from "./i18n/translations";

const getInitialTheme = () => {
  const stored = localStorage.getItem("hotel-theme");
  return stored || "light";
};

const getInitialLanguage = () => {
  const stored = localStorage.getItem("hotel-language");
  return stored || "fr";
};

function App() {
  const [selectedInterface, setSelectedInterface] = useState("visitor");
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState(getInitialLanguage);

  const dictionary = translations[language] || translations.fr;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("hotel-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("hotel-language", language);
  }, [language]);

  const interfaceOptions = [
    { key: "visitor", label: dictionary.visitor },
    { key: "client", label: dictionary.client },
    { key: "admin", label: dictionary.admin },
  ];

  const renderInterface = () => {
    switch (selectedInterface) {
      case "client":
        return <ClientApp />;
      case "admin":
        return <AdminApp />;
      case "visitor":
      default:
        return <VisitorApp />;
    }
  };

  return (
    <div className="app-shell">
      <div className="interface-switcher" aria-label="Sélecteur d’interface">
        <div className="interface-group">
          {interfaceOptions.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => setSelectedInterface(option.key)}
              className={selectedInterface === option.key ? "is-active" : ""}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="global-controls">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
            aria-label={theme === "light" ? dictionary.themeDark : dictionary.themeLight}
            title={theme === "light" ? dictionary.themeDark : dictionary.themeLight}
          >
            <i className={theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun"}></i>
          </button>

          <div className="language-switcher" aria-label="Sélecteur de langue">
            <button
              type="button"
              className={language === "fr" ? "is-active" : ""}
              onClick={() => setLanguage("fr")}
            >
              {dictionary.languageFr}
            </button>
            <button
              type="button"
              className={language === "en" ? "is-active" : ""}
              onClick={() => setLanguage("en")}
            >
              {dictionary.languageEn}
            </button>
          </div>
        </div>
      </div>

      <div className="interface-content">{renderInterface()}</div>
    </div>
  );
}

export default App;