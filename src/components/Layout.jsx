import { Outlet } from "react-router";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import { Suspense } from "react";
import { Loading } from "./Status.jsx";
import ReloadPrompt from "./ReloadPrompt.jsx";
import OfflineBanner from "./OfflineBanner.jsx";

function Layout() {
  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="container">
        <Suspense fallback={<Loading />}>
          {" "}
          {/* shown while a lazy page downloads */}
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ReloadPrompt />
    </>
  );
}

export default Layout;
