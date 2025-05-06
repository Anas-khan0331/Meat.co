import Box from '@mui/material/Box';
import * as React from 'react';
import Tab from '@mui/material/Tab';
import PropTypes from 'prop-types';
import { Tabs } from '@mui/material';
import { makeStyles } from "@mui/styles";
import Image from 'next/image';

const useStyles = makeStyles((theme) => ({
    tabs_Class: {
        '& .MuiTabs-flexContainer': {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",

        },
        '& .Mui-selected': {
            color: "#900001",
            fontFamily: "lato",
        },

    },
}));


const TabsComp = ({ tabs, defaultValue }) => {
    const classes = useStyles();
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Box sx={{ width: '100%' }} className={classes.tabs_Class}>
            <Tabs
                centered
                variant="scrollable"
                allowScrollButtonsMobile
                scrollButtons={true}
                TabIndicatorProps={{
                    style: {
                        background: '#900001', color: "#900001",
                        transition: "all 0.3s ease-in-out"
                    }
                }}
                value={value}
                onChange={handleChange}
                defaultValue={defaultValue}
                aria-label="scrollable auto tabs example"
            >
                {tabs?.map(({ label, icon }, index) => (
                    <Tab key={index} icon={<Image src={icon} style={{ width: "60px", height: "50px", }} alt="/" />} label={label} />
                ))}
            </Tabs>
            <Box
                sx={{
                    margin: "10px 0px",
                }}
                role="tabpanel"
            >
                {tabs?.map(({ component }, index) => (
                    <Box key={index} hidden={value !== index} sx={{ width: "100%" }}>
                        {component}
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

TabsComp.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

export default TabsComp;
