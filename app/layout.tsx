import "@fontsource-variable/newsreader/index.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./globals.css";

export const metadata = {
  title: "Interview Monk — Real-time AI interview assistant for Windows",
  description:
    "Transcribe technical and HR interviews, keep follow-ups organized and get suggestions grounded in your résumé and the job description.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
