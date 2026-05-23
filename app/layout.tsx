import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "Smart School",
  description: "Электрондук мектеп системасы",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ky">
      <body className="bg-black text-white">
        <Sidebar />
        {children}
      </body>
    </html>
  );
}