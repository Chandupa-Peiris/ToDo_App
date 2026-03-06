import Navibar from "../components/Navbar";
// make sure bootstrap styles are included globally
import 'bootstrap/dist/css/bootstrap.min.css';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navibar />
        {children}
      </body>
    </html>
  );
}



