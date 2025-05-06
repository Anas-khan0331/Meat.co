/* eslint-disable react/display-name */
'use client'
import React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Grid, InputAdornment, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles((theme) => ({
    search_box_class: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        "& .MuiInputBase-root.MuiOutlinedInput-root, & .MuiFormControl-root.MuiTextField-root": {
            borderRadius: "22px !important",
            height: "45px",
            "&:hover": {
                borderColor: " !important",
            },
        },
        "& .css-1h2vztr-MuiInputBase-root-MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline": {
            border: `2px solid ${theme.palette.error.main}`,
        }
    },
}));
const InputField = React.forwardRef(
    (
        {
            type,
            value,
            label,
            required = false,
            placeholder,
            displaySearchIcon = false,
            onChange,
            width = "100%",
            bgColor = "#fff",
            sx,
        },
        ref
    ) => {
        const classes = useStyles();

        return (
            <Grid container>
                <Box sx={{ display: 'flex', flexDirection: 'column', width: "100%" }}>
                    <Typography
                        component="label"
                        sx={{
                            ...(label ? { mb: 1, mt: "5px" } : { my: 0 }),
                            fontSize: '14px',
                            ...sx
                        }}
                    >
                        {label} {required && <span style={{ color: 'red' }}>*</span>}
                    </Typography>
                    <Box className={classes.search_box_class} sx={{ ...(label ? { mb: 1 } : { my: 0 }), }}>
                        <TextField
                            value={value}
                            inputRef={ref}
                            onChange={onChange}
                            placeholder={placeholder}
                            type={type}
                            required={required}
                            sx={{
                                width: width,
                                backgroundColor: bgColor,
                                ...sx
                            }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end" sx={{ paddingRight: "10px" }}>
                                        {displaySearchIcon && <SearchIcon sx={{ cursor: 'pointer', color: "red" }} />}
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>
                </Box>
            </Grid >
        );
    }
);

export default InputField;
