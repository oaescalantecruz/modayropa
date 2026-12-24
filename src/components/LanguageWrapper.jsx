import { useEffect } from "react";
import { useParams, Navigate, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SUPPORTED_LANGS = ["es", "en"];

export function LanguageWrapper() {
  const { lang } = useParams();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (SUPPORTED_LANGS.includes(lang) && i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);

  // Si alguien entra a una ruta inválida como /fr/about, redirige a español
  if (!SUPPORTED_LANGS.includes(lang)) {
    return <Navigate to="/es" replace />;
  }

  // Renderiza las rutas hijas (Home, About, etc.)
  return <Outlet />;
}
