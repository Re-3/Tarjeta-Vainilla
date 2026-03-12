export const metadata = {
  title: "CV | Rebeca Carrillo",
  description: "Currículum profesional",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        {/* Iconos Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </head>

      <body>
        {children}
      </body>
    </html>
  );
}
