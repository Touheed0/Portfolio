import { Link } from "react-router-dom";
import { Box, styled, Typography } from "@mui/material";
import DPImage from "../../assets/avatar.svg";

//Material Icons
import GitHubIcon from '@mui/icons-material/GitHub';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

//Styling
const Container = styled(Box)(({ theme }) => ({
    width: "80%",
    margin: "auto",
    minHeight: "100vh",
    // background: "aqua",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-evenly",
    gap: "40px",

    [theme.breakpoints.down("md")]: {
        width: "90%",
        minHeight: "140vh",
        gap: "30px",
        // background: "aqua",
    }
}))

const FirstContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    gap: "40px",

    [theme.breakpoints.down("md")]: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        gap: "20px",
    }
}))

const Details = styled(Box)(({ theme }) => ({
    "& > p": {
        fontSize: "18px",
        padding: "10px 0",
        textAlign: "justify",

        [theme.breakpoints.down("md")]: {
            fontSize: "15px",
            padding: "8px 0"
        }
    }
}));

const AvatarImg = styled("img")(({ theme }) => ({
    width: "320px",
    maxWidth: "100%",
    height: "auto",

    [theme.breakpoints.down("md")]: {
        width: "260px"
    }
}));

const SecondContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 10px;
`

const SocialIconsBox = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: space-between;

    & svg{
        color: #b827f2;
        background-color: white;
        font-size: 35px;
        padding: 8px;
        border-radius: 50%;
        transition: all .3s ease-in-out;

        &:hover{
            box-shadow: rgb(201, 91, 245) 0px 7px 29px 0px;
        }
    }
`

const SecondSection = () => {
    return (
        <>
            <Container>
                <FirstContainer>
                    <Box style={{ width: "70%" }}>
                        <Typography variant="h4" style={{ textAlign: "center" }}>LET ME <Typography variant="span" color="#c95bf5">INTRODUCE</Typography> MYSELF</Typography>
                        <Details>
                            <Typography>I am passionate about <Typography variant="span" color="#c95bf5">Data Science</Typography> and turning raw data into meaningful insights and solutions.</Typography>

                            <Typography>I primarily work with <Typography variant="span" color="#c95bf5">Python</Typography> and libraries like NumPy, pandas, Matplotlib, and Seaborn for data analysis and visualization.</Typography>

                            <Typography>I have developed skills in <Typography variant="span" color="#c95bf5">Data Cleaning, Exploratory Data Analysis (EDA), Feature Engineering, and Data Preprocessing.</Typography></Typography>

                            <Typography>I also explore <Typography variant="span" color="#c95bf5">Machine Learning</Typography> algorithms such as Linear Regression, Logistic Regression, Decision Trees, Random Forest, and XGBoost to build practical predictive models.</Typography>
                        </Details>
                    </Box>

                    <Box>
                        <AvatarImg src={DPImage} alt="Avatar Image" />
                    </Box>
                </FirstContainer>

                <SecondContainer>
                    <Typography variant="h4">FIND ME ON</Typography>
                    <Typography style={{ textAlign: "center", fontSize: "14px", marginBottom: "10px" }}>Feel free to <Typography variant="span" color="rgb(201, 91, 245)">connect</Typography> with me</Typography>

                    <SocialIconsBox>
                        <Link to="https://github.com/Touheed0" target="blank"><GitHubIcon /></Link>
                        <Link to="https://www.facebook.com/tuheed.ahmad.9421450" target="blank"><FacebookIcon /></Link>
                        <Link to="https://www.linkedin.com/in/TouheedAhmad/" target="blank"><LinkedInIcon /></Link>
                        <Link to="https://www.instagram.com/touheed____ahmad/" target="blank"><InstagramIcon /></Link>
                    </SocialIconsBox>
                </SecondContainer>
            </Container>
        </>
    )
}

export default SecondSection;