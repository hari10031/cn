import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'DSCC Lab Portal - 10 Sets & Solutions',
    description: 'Distributed Systems & Cloud Computing Lab External Sets (Set 1 to Set 10) with complete source code, execution steps, and expected outputs',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
