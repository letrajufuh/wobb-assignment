import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { ExplorePage } from "@/pages/ExplorePage";
import { ProfileDetailPage } from "@/pages/ProfileDetailPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { SecretPage } from "@/pages/SecretPage";
import { Cursor } from "@/components/Cursor";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

function App() {
  useSmoothScroll();

  return (
    <BrowserRouter>
      <Cursor />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            fontFamily: "var(--font-sans)",
            fontSize: "13px",
            borderRadius: "40px",
            border: "1px solid var(--border)",
            background: "var(--card-bg)",
            color: "var(--text-h)",
          },
        }}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/profile/:username" element={<ProfileDetailPage />} />
        <Route path="/secret" element={<SecretPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
