import { Archivo, JetBrains_Mono } from 'next/font/google';
// import { LangProvider } from '@/context/LangContext';
import "./globals.scss";

const archivo = Archivo({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-archivo' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-jetbrains' });

export const metadata = {
  title: "Erick Carrillo · Front-End Developer",
  description: "Front-End Developer con más de 8 años creando sitios corporativos, e-commerce y aplicaciones web con React y Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={archivo.variable + ' ' + mono.variable}>
      <body>{children}</body>
    </html>
  );
}
