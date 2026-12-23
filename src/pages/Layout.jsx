import { useEffect } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Navbar from "../components/Navbar";
import AskProvider from "../components/ask/AskProvider";

// The router gives every freshly opened page the same history key, "default".
// Without this, opening the site again in the same tab would jump to the old
// scroll position and ignore a link such as /#work.
const PAGE_LOAD = String(Date.now());

const scrollKey = (location) =>
  location.key === "default" ? `${PAGE_LOAD}${location.hash}` : location.key;

const Layout = () => {
  // A page opened on a #section link: fonts arriving can move the section after
  // the router has started scrolling, so jump to it again once they are in.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    document.fonts.ready.then(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    });
  }, []);

  return (
    // reducedMotion="user": no movement animations for people who turn motion off.
    <MotionConfig reducedMotion='user'>
      <div className='relative z-0 bg-primary'>
        <AskProvider>
          <Navbar />
          <Outlet />
        </AskProvider>
        {/* Scrolls to #section links, to the top on a new page, and back to where
            you were when using the Back button. */}
        <ScrollRestoration getKey={scrollKey} />
      </div>
    </MotionConfig>
  );
};

export default Layout;
