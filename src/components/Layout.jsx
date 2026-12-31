import { Outlet } from "react-router";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import { Suspense } from "react";
import { Loading } from "./Status.jsx";
import ReloadPrompt from "./ReloadPrompt.jsx"; // with the other imports

function Layout() {
  return (
    <>
      <Header />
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
