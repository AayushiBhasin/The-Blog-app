import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "./Navbar/page";
import Hero from "./Hero/page";
import BlogGrid from "./components/BlogGrid/page";
import Footer from "./Footer/page";
import Newsletter from "./Newsletter/page";

export default function Home() {
  return (
    <div >
      <Navbar/>
      <Hero/>
      <BlogGrid/>
      <Newsletter/>
      <Footer/>
    </div>
  );
}
