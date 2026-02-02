import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import LiveChat from "./LiveChat";
import MagicCursor from "./MagicCursor";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col cursor-none">
      <MagicCursor />
      <Header />
      <main className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
      <LiveChat />
    </div>
  );
};

export default Layout;