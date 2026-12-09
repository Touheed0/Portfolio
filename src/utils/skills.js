import {
    FaBrain,
    FaChartArea,
    FaDatabase,
    FaChartLine,
    FaProjectDiagram,
    FaCogs,
    FaTable,
    FaSearch,
    FaTree
} from "react-icons/fa";

import {
    SiPython,
    SiNumpy,
    SiPandas,
    SiScikitlearn,
    SiJupyter,
    SiGit
} from "react-icons/si";

const skillsData = [
    { id: 1, name: "Python", icon: SiPython },
    { id: 2, name: "NumPy", icon: SiNumpy },
    { id: 3, name: "Pandas", icon: SiPandas },
    { id: 4, name: "Matplotlib", icon: FaChartArea },
    { id: 5, name: "Seaborn", icon: FaChartLine },
    { id: 6, name: "Scikit-learn", icon: SiScikitlearn },
    { id: 7, name: "Machine Learning", icon: FaBrain },
    { id: 8, name: "Decision Trees & Random Forest", icon: FaTree },
    { id: 9, name: "Dataset Handling", icon: FaDatabase },
    { id: 10, name: "Data Cleaning & Wrangling", icon: FaTable },
    { id: 11, name: "Exploratory Data Analysis", icon: FaSearch },
    { id: 12, name: "Statistical Analysis", icon: FaChartLine },
    { id: 13, name: "Feature Engineering", icon: FaCogs },
    { id: 14, name: "Machine Learning Pipelines", icon: FaProjectDiagram },
    { id: 15, name: "Jupyter Notebook", icon: SiJupyter },
    { id: 16, name: "Git", icon: SiGit },
];

export default skillsData;