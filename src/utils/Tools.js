import { FaGithub, FaWindows } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

import {
    SiJupyter,
    SiGit,
    SiKaggle,
    SiAnaconda,
    SiGooglecolab
} from "react-icons/si";

const toolsData = [
    { id: 1, name: "Visual Studio Code", icon: VscVscode },
    { id: 2, name: "Jupyter Notebook", icon: SiJupyter },
    { id: 3, name: "Google Colab", icon: SiGooglecolab },
    { id: 4, name: "Git", icon: SiGit },
    { id: 5, name: "GitHub", icon: FaGithub },
    { id: 6, name: "Kaggle", icon: SiKaggle },
    { id: 7, name: "Anaconda", icon: SiAnaconda },
    { id: 8, name: "Windows", icon: FaWindows },
];

export default toolsData;