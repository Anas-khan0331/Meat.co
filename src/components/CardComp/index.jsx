import { Box, Grid } from '@mui/material'
import React from 'react'
import CardComp from './CardComp'
import { Container } from '@mui/system'
import { cardData } from '../../../public/assets/staticData'

const CardIndex = () => {
    return (
        <Box sx={{ mt: 5 }}>
            <Container>
                <Grid container spacing={2}>
                    {cardData?.map(({ price, type, sale, meatDescription, Cardimg }, index) => (
                        <CardComp key={index}
                            price={price}
                            sale={sale}
                            meatDescription={meatDescription}
                            Cardimg={Cardimg}
                            type={type}
                        />
                    ))}
                </Grid>
            </Container>
        </Box>
    )
}

export default CardIndex
