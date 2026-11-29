import { subteamImages } from "../images/home_images/subteam_images";
import elec from "../images/minneapolis2026/chemecube-working.jpg";
import process from "../images/minneapolis2026/competition.jpg";

export const subteamsDescription = [
    {title: "Instrumentation Team", image: subteamImages.instrumentation, description: "The instrumentation team creates sensor-based electronic devices to help the other sub-teams with data collection, automation, and process monitoring.", color: "beige"},
    //{title: "Brew Team", image: subteamImages.brew, description: "The brew team is responsible for the brewing process itself, including recipe development, brewing, and quality control. They work closely with the lab and instrumentation teams to ensure that the brewing process is optimized for the best possible beer.", color: "beige"},
    {title: "Lab Team", image: subteamImages.lab, description: "The lab team develops and runs experimental bioengineering processes, such as assay development and genetic modification of microorganisms. They present their projects at various conferences, such as MURC and AIChE PNW.", color: "beige"},
    {title: "Reactor", image: subteamImages.chemEcubeCad, description: "Builds the functional miniature-plant prototype that carries out the chemical process created by the process team for the ChemE Cube competition.", color: "green"},
    {title: "Process", image: process, description: "Designs the chemical process outlined in the problem statement for the ChemE Cube competition, and tests it in a lab setting before integrating into the prototype.", color: "green"},
    {title: "Electrical", image: elec, description: "Designs the electrical systems for the ChemE Cube prototype, including power electronics, sensors, and control systems.", color: "green"}
];