import SubteamHomepageCard from "@/src/components/SubteamHomepageCard";
import { subteamsDescription } from "@/src/data/homePageData";
import styles from "@/src/styles/Homepage.module.css";
import Logo from "@/src/images/logo_images/colourful_logo_text.png";
import Image from "next/image";
import Biofluorescent_Beer from "../src/images/project_images/biofluorescent_beer.jpg";
import Link from "next/link";
import CurrentProjectCard from "@/src/components/CurrentProjectCard";
import ChemE_Cube from "../src/images/minneapolis2026/cube-pose.jpg";
import RightArrows from "../src/images/logo_images/right_arrows.png";
import LeftArrows from "../src/images/logo_images/left_arrows.png";
import Leaf from "../src/images/logo_images/half_leaf.png";

export default function Page() {
  const RnDteams = subteamsDescription.slice(0, 2);
  const chemECubeTeams = subteamsDescription.slice(2, 5);

  subteamsDescription
  return (
  <main className={styles.container}>
    {/*Main Section*/}
    <div className={styles.titlebackground} >
      
      <div className={styles.home_title}>
        <Image
        src={RightArrows}
        alt="right arrows"
        className={styles.arrows}
        />
        <Image
        src={Logo}
        alt="UBC BIoT"
        className={styles.home_logo}
        />
        <Image
        src={LeftArrows}
        alt="left arrows"
        className={styles.arrows}
        />
      </div>
      <div className = {styles.rectangle_text}>
          <p>Also known as the UBC ChemE Cube team, Biological Internet of Things (BIoT) designs and builds a miniature chemical plant prototype each year for the ChemE Cube competition, hosted by the American Institute of Chemical Engineers (AIChE). The team also works on bioengineering and instrumentation R&D projects.</p>
        </div>
    </div>
    {/*Current Project Section*/}
    <div className = {styles.projectContainer}>
      <Image
        src={Leaf}
        alt="leaf"
        className={styles.leaf}
        />
      <h1>Current Projects</h1>
      <div className = {styles.projectsButtonContainer}>
        <div className = {styles.projects}>
          <CurrentProjectCard
          title="ChemE Cube 2026"
          description="Miniature direct air capture plant prototype for the 6th Annual ChemE Cube Competition."
          image={ChemE_Cube} link = "/chemeCube"/>
          <CurrentProjectCard
          title="Biofluorescent Beer"
          description="Engineering yeast to produce glow-in-the-dark beer using green fluorescent protein."
          image={Biofluorescent_Beer} link = "/biofluorescentBeer"/> 

        </div>
        <Link className={styles.exploreButton} href="/projects">
          Explore More
        </Link>                           
      </div>
    </div>
    {/*Meet the Subteams, R&D claims first three subteams in subteamsDescription list while ChemE Cube claims the rest*/}
    <h1>Meet the Subteams</h1>
    
    <h2 style={{ marginTop: '80px' }}>ChemE Cube Competition Teams</h2>
    {chemECubeTeams.map((item,index) => (
      <SubteamHomepageCard key={index} image={item.image} description={item.description} title={item.title} color = {item.color}/>
    ))}
    <h2>R&D Teams</h2>
    {RnDteams.map((item,index) => (
      <SubteamHomepageCard key={index} image={item.image} description={item.description} title={item.title} color = {item.color}/>
    ))}
  </main>
  );
}