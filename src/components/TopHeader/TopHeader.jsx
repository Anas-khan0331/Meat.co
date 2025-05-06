"use client";
// TopHeader component
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Badge, Box, Grid, IconButton } from '@mui/material';
import { makeStyles } from "@mui/styles";
import Image from 'next/image';
import logo from '../../../public/assets/images/logo.webp';
import InputField from '../InputFieldComp/InputField';
import SelectComp from '../SelectUser/SelectUser';
const useStyles = makeStyles((theme) => ({
    box_class: {
        minHeight: "70px",
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%"
    },
    logo_box_class: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    },
    flex_box_class: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%"
    }
}));
const TopHeader = () => {
    const classes = useStyles();
    return (
        <Box className={classes.box_class}>
            <Grid container spacing={2}>
                <Grid item lg={3} md={3} sm={4} xs={6}>
                    <Box className={classes.logo_box_class}>
                        <Image src={logo} alt='logo-img' style={{ width: "200px", height: "80px", padding: "15px" }} />
                    </Box>
                </Grid>
                <Grid item lg={7} md={6} sm={5} sx={{
                    display: {
                        lg: "block", xs: "none",
                        md: "block",
                        sm: "block"
                    }
                }}>
                    <Box className={classes.flex_box_class}>
                        <InputField type="search" displaySearchIcon={true} />
                    </Box>
                </Grid>
                <Grid item lg={2} md={3} sm={3} xs={6}>
                    <Box className={classes.flex_box_class}>
                        <Box sx={{ mt: 1 }}>
                            <IconButton>
                                <Badge badgeContent={4} color="primary" >
                                    <ShoppingCartOutlinedIcon color="action" />
                                </Badge>
                            </IconButton>
                        </Box>
                        <Box sx={{ mx: 2 }}>
                            <SelectComp />
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

export default TopHeader;
