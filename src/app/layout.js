import "./globals.css";
import { Providers } from "@/component/Provider";  // ✅ TERI Provider file ka exact name use kar
export const metadata = {
  title: "AuthPractice",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

