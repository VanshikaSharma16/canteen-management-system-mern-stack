import Footer from "./footer/footer";
import Header from "./header/header";

// Header, a centred main column, and the footer.
const Page = ({ children, width = "max-w-4xl" }) => (
  <div className="bg-midnight min-h-screen text-white flex flex-col">
    <Header />
    <main className={`flex-1 px-4 sm:px-6 py-10 ${width} mx-auto w-full`}>{children}</main>
    <Footer />
  </div>
);

export default Page;
