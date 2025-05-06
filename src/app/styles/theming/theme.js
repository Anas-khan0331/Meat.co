"use client";
import { createTheme, responsiveFontSizes } from '@mui/material/styles';
export const createCustomTheme = (options = {}) => {
    const {
        palette = {
            type: 'light',
            primary: {
                main: "#131921",
                dark: "#000",
                light: "#888",
                dim: "#7a7a7a"
            },
            secondary: {
                main: "#f1556a",
                light: "#f4813f",
            },
            error: {
                main: "#d32f2f",
                light: "#ef5350",
                dark: "#c62828",
            },
            warning: {
                main: "#ff9800",
                light: "rgb(255, 200, 117)",
                dark: "#fba70b",
            },
            info: {
                main: "#2196f3",
                light: "rgb(71, 145, 219)",
                dark: "rgb(17, 82, 147)",
            },
            success: {
                main: "#4caf50",
                light: "rgb(111, 207, 151)",
                dark: "rgb(53, 122, 63)",
            },

        },
        typography = {
            fontFamily: "Quicksand, sans-serif",
            h1: {
                fontWeight: 800,
                fontSize: "2.5rem",
                lineHeight: 1,
                color: palette.primary.main,
            },
            h2: {
                fontWeight: 700,
                fontSize: "2rem",
                lineHeight: 1,
                color: palette.primary.main,
            },
            h3: {
                fontWeight: 700,
                fontSize: "1.2rem",
                lineHeight: 1,
            },
            h4: {
                fontWeight: 700,
                fontSize: "1.1rem",
                lineHeight: 1,
                color: palette.primary.main,
            },
            h5: {
                fontWeight: 800,
                fontSize: "1.1rem",
                lineHeight: 1.2,
                color: palette.primary.main,
            },
            h6: {
                fontWeight: 500,
                fontSize: "1rem",
                lineHeight: 1.2,
            },
            body1: {
                fontWeight: 500,
                fontSize: "1rem",
                lineHeight: 1,
            },
            body2: {
                fontWeight: 500,
                fontSize: "0.875rem",
                lineHeight: 1.5,
            },
            button: {
                fontWeight: 500,
                fontSize: "1rem",
                lineHeight: 1,
            },
        },
        ...other
    } = options;

    let theme = createTheme({
        palette,
        typography,
        ...other,
    });
    theme = responsiveFontSizes(theme);

    return theme;
};