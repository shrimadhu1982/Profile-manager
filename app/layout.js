import "./globals.css";
import { ProfileProvider } from "./context/profile";

export const metadata = {
  title: "Profile Manager",
  description: "3-page Context API demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ProfileProvider>
          {children}
        </ProfileProvider>
      </body>
    </html>
  );
}
