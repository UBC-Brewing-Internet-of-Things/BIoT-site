import SubteamHomepageCard from "@/src/components/SubteamHomepageCard";
import HomepageImage from "@/src/images/home_images/home1.jpg";
import { subteamsDescription } from "@/src/data/homePageData";
import styles from "@/src/styles/Homepage.module.css";
import Logo from "@/src/images/logo_images/white_logo_text.png";
import Image from "next/image";

export default function Page() {
  return (
  <main className={styles.container}>
    <div className={styles.parallax} style={{backgroundImage: `url(${HomepageImage.src})`}}>
      
      <div className={styles.home_title}>
        <Image
        src={Logo}
        alt="UBC BIoT"
        className={styles.home_logo}
        />
        <p>Known as UBC's ChemE Cube team, Biological Internet of Things (BIoT) designs and builds a chemical plant within a cubic foot for the annual ChemE Cube competition hosted by the American Institute of Chemical Engineers (AIChE). The team also works on R&D projects in biological processes and instrumentation.</p>
      </div>
    </div>
    <h1>Meet the Subteams</h1>
    {subteamsDescription.map((item,index) => (
      <SubteamHomepageCard key={index} image={item.image} description={item.description} title={item.title}/>
    ))}
  </main>
  );
}