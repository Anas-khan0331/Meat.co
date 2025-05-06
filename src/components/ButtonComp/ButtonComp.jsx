import { Box, Button } from '@mui/material'
import React from 'react'

const ButtonComp = ({
    text,
    color,
    padding = "12px 20px",
    sx
}) => {
    return (
        <Box>
            <Button variant='contained' sx={{ padding: padding, color: color, ...sx }}>{text}</Button>
        </Box >
    )
}

export default ButtonComp