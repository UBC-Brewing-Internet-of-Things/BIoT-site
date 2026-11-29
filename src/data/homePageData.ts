import { subteamImages } from "../images/home_images/subteam_images";
import elec from "../images/minneapolis2026/chemecube-working.jpg";

export const subteamsDescription = [
    {title: "Instrumentation Team", image: subteamImages.instrumentation, description: "The instrumentation team is responsible for creating equipment to sense brew data and automate tasks associated with the brewing process, and culminate it into a central web app. Common parameters to control are temperature, pH, dissolved oxygen, and specific gravity.", color: "beige"},
    {title: "Brew Team", image: subteamImages.brew, description: "The brew team is responsible for the brewing process itself, including recipe development, brewing, and quality control. They work closely with the lab and instrumentation teams to ensure that the brewing process is optimized for the best possible beer.", color: "beige"},
    {title: "Lab Team", image: subteamImages.lab, description: "The lab team is responsible for developing and running assays to analyze the beer at various stages of the brewing process. This includes measuring parameters like yeast viability, sugar content, and alcohol content, as well as developing new assays to better understand the brewing process.", color: "beige"},
    {title: "Reactor", image: subteamImages.chemEcubeCad, description: "Builds the functional miniature-plant prototype that carries out the chemical process created by the process design team for the ChemE Cube competition.", color: "green"},
    {title: "Process Design", image: subteamImages.chemEcube, description: "Designs the chemical process that captures CO2 from ambient air and test it in a lab setting for the ChemE Cube competition.", color: "green"},
    {title: "Electrical", image: elec, description: "Designs the electrical systems for the ChemE Cube prototype, including power electronics, sensors, and control systems.", color: "green"}
];