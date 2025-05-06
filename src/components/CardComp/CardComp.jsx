import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Box, Chip, Grid } from '@mui/material';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { makeStyles } from "@mui/styles";
import Image from 'next/image';
const useStyles = makeStyles(() => ({
    card: {
        "&:hover": {
            opacity: 0.8,
            cursor: "pointer",
            transition: "all 0.3s ease-in-out",
        },
        AddtoCartBtn: {
            "& .css-1wbiz3w-MuiButtonBase-root-MuiButton-root": {
                minWidth: "200px !important"
            }
        }
    },
}));
export default function CardComp({
    Cardimg,
    col = 4,
    price,
    meatDescription,
    type = 'Hot',
    bgColor,
    sale = '-7',
    ...sx
}) {
    const classes = useStyles();
    return (
        <Grid item lg={col - 1} md={col} sm={col + 2} xs={col + 8}>
            <Card className={classes.card} sx={{
                borderRadius: "12px",
                minHeight: "150px",
                boxShadow: "0px 3px 6px #00000029",
                backgroundColor: bgColor,
                position: "relative",
                paddingBottom: "10px",
                ...sx
            }}>
                <Box sx={{ background: "#FE7E05", minHeight: "140px" }}>
                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 5 }}>
                        <Image style={{ width: "120px", height: "100px" }} src={Cardimg} alt='/' />
                    </Box>
                </Box>
                <CardContent>
                    <Box sx={{ position: "absolute", top: "20px", left: "10px" }}>
                        <Chip label={sale} sx={{ background: "#E22A32", height: "25px", minWidth: "55px", color: "#fff" }} />
                    </Box>
                    <Box sx={{ position: "absolute", top: "20px", right: "10px" }}>
                        <Chip label={type} sx={{ background: "#FFAF00", height: "25px", minWidth: "55px", color: "#fff" }} />
                    </Box>
                    <Typography gutterBottom variant="paragraph" component="div">
                        {meatDescription}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {price}
                    </Typography>
                </CardContent>
                <CardActions>
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Box sx={{ minWidth: "100px", mb: 1 }} className={classes.AddtoCartBtn}>
                            <Box sx={{
                                display: "flex"
                            }}>
                                <Button variant='small'>
                                    +
                                </Button>
                                {`Hello`}
                                <Button>
                                    -
                                </Button>
                            </Box>
                        </Box>
                        <Button variant='contained' size='small' startIcon={<ShoppingCartOutlinedIcon />}>
                            Add to Cart
                        </Button>
                    </Box>
                </CardActions>
            </Card>
        </Grid >
    );
}