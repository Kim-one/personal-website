
import "./globals.css";
import {NavBar} from "@/app/NavBar";
import {Footer} from "@/app/Footer";
import {Metadata} from "next";


export const metadata: Metadata = {
    icons: {
        icon: "/favicon.ico?v=2",
        apple: "/apple-icon.png?v=2",
    },
};

// @ts-ignore
export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body>
        <NavBar />
        <main className="pt-16">
            {children}
        </main>
        <Footer />
        </body>
        </html>
    );
}
