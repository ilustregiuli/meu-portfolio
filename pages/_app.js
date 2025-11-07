import "@fontsource-variable/inter";
import "@/styles/globals.css";
import { ThemeProvider } from "next-themes";
import ThemeStyles from "@/components/ThemeStyles";

export default function App({ Component, pageProps }) {
  // Carrega o tema do pageProps ou diretamente
  const theme = pageProps?.settings?.theme || require('../content/settings/theme.json');
  
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
      <ThemeStyles theme={theme} />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
