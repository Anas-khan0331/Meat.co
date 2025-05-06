import { TextField, Typography } from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'

const GlobalSearch = ({ filter, setFilter }) => {
    return (
        <Box sx={{ mb: 1 }}>
            <Typography>
                Search
            </Typography>
            <TextField value={filter || ''} onChange={(e) => setFilter(e.target.value)} />
        </Box>
    )
}

export default GlobalSearch