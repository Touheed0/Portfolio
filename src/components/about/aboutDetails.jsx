import { Box, styled, Typography } from "@mui/material";
import AboutPicture from "../../assets/about.png";

//Styling
const MainContainer = styled(Box)`
    width: 100%;
    padding: 50px 0;
`

const Conatainer = styled(Box)(({ theme }) => ({
    width: "80%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    margin: "auto",
    gap: "40px",

    [theme.breakpoints.down("md")]: {
        flexDirection: "column",
        textAlign: "center",
        gap: "30px",
    }
}))

const AboutContent = styled(Box)(({ theme }) => ({
    "&>p": {
        fontSize: "15px",
        padding: "10px 0",
        textAlign: "justify",

        [theme.breakpoints.down("md")]: {
            fontSize: "13px",
        }
    }
}))

const AboutImageStyling = styled("img")(({ theme }) => ({
    width: 400,
    objectFit: "cover",

    [theme.breakpoints.down("md")]: {
        width: 300
    }
}))


const AboutDetails = () => {
    return (
        <>
            <MainContainer>
                <Conatainer>
                    <AboutContent>
                        <Typography variant="h4" textAlign={"center"} marginBottom={4}>Know Who <Typography variant="span" color="#c95bf5">I'M</Typography></Typography>

                        <Typography>Hi, I’m <Typography variant="span" color="#c95bf5">Touheed Ahmad</Typography> from <Typography variant="span" color="#c95bf5">Bahawalpur, Pakistan</Typography> — an aspiring <Typography variant="span" color="#c95bf5">Data Science Engineer</Typography> passionate about exploring data, discovering meaningful insights, and building intelligent solutions.</Typography>

                        <Typography>I completed my <Typography variant="span" color="#c95bf5">BS in Software Engineering</Typography> from The <Typography variant="span" color="#c95bf5">Islamia University of Bahawalpur (IUB)</Typography>. My interest in programming and analytical problem-solving led me towards <Typography variant="span" color="#c95bf5">Data Science and Machine Learning</Typography>, where I enjoy transforming raw data into useful information and actionable insights.</Typography>

                        <Typography>I work with <Typography variant="span" color="#c95bf5">Python, NumPy, pandas, Matplotlib, and Seaborn</Typography> for data analysis and visualization. I also explore Machine Learning algorithms, including <Typography variant="span" color="#c95bf5">Linear Regression, Logistic Regression, Decision Trees, Random Forest, XGBoost, and LightGBM</Typography>, while developing practical projects involving data preprocessing, feature engineering, model training, and evaluation.</Typography>
                    </AboutContent>

                    <Box>
                        <AboutImageStyling src={AboutPicture} alt="About Picture" />
                    </Box>
                </Conatainer>
            </MainContainer>
        </>
    )
}

export default AboutDetails;