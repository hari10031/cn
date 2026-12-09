import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'Deep Learning Lab Portal - 12 External Questions & Solutions',
    description: 'Deep Learning External Questions (Q1 to Q12) with Python implementations, expected outputs, architecture diagrams, formulas, and Matplotlib plots',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
