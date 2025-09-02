import type { ReactNode } from "react";
import Footer from "./footer/Footer";

import MainNavigationBar from "./mainNav/NavigationBar";

interface IProp {
  children: ReactNode;
}

export default function CommonLayout({ children }: IProp) {
  return (
    <div className='min-h-screen flex flex-col'>
      <MainNavigationBar />
      <section className='grow-1'>{children}</section>
      <Footer />
    </div>
  );
}
