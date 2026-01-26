import './globals.css';
import { CartProvider } from './context/cartContext';
import { title } from 'process';
import React from 'react';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'E-Commerce App',
  description: 'A simple e-commerce application built with Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}