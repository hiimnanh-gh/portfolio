import LanguageProvider from "./LanguageProvider";
import ThemeProvider from "./ThemeProvider";
import AudioProvider from "./AudioProvider";
import ToastProvider from "./ToastProvider";

export default function AppProviders({ children }) {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AudioProvider>
          <ToastProvider>{children}</ToastProvider>
        </AudioProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
