// import { Button, Typography } from '@mui/material'
// import React, { useState } from 'react'

// const UseStateHook = () => {
//     const [value, setValue] = useState(false)
//     const handleClick = () => {
//         setValue(!value)
//     }
//     console.log(value)
//     return (
//         <>
//             <Typography>
//                 {
//                     value ? "Anas" : "Khan"
//                 }
//             </Typography>
//             <Button onClick={handleClick} variant='contained'>
//                 Click ME
//             </Button>
//         </>
//     )
// }
// export default UseStateHook




import { Button, Card, Typography } from '@mui/material';
import React, { useState } from 'react';

const myBioData = [

    {
        name: 'Hamza Irfan ',
        age: '23',
        Job_Designation: 'Senior Front End Developer',
        id: 1,
    },
    {
        name: 'Hafiz Waleed',
        age: '34',
        Job_Designation: 'Senior Front End Developer',
        id: 2,
    },
    {
        name: 'Anas Khan',
        age: '23',
        Job_Designation: 'Junior Front End Developer',
        id: 3
    },
];

const UseStateHook = () => {
    const [myArray, setMyArray] = useState(myBioData);
    const handleClear = () => {
        setMyArray([])
    }
    const removeElement = (id) => {
        alert(`id: ${id}`);
    };
    return (
        <>
            {myArray?.map(({ name, age, Job_Designation, id }, index) => (
                <Card sx={{ background: "#183b73", color: "#fff", borderRadius: "30px", display: "flex", justifyContent: "space-around", padding: "20px 0px", mb: 1.6 }} key={index}>
                    <Typography>Name: {name}</Typography>
                    <Typography>Age: {age}</Typography>
                    <Typography>Post: {Job_Designation}</Typography>
                    <Button size='small' variant="contained" color="error" onClick={() => removeElement(id)}>
                        Remove
                    </Button>
                </Card>
            ))}
            {
                myArray.length > 0 && (
                    <Button onClick={handleClear} variant='contained' sx={{ borderRadius: "30px", width: "100%", padding: "10px 0px", mb: 1 }}>
                        Clear
                    </Button>
                )}
            {myArray.length <= 0 && <strong>Please Reload Page</strong>}
        </>
    );
};

export default UseStateHook;


// import { Button, Card, Typography } from '@mui/material';
// import React, { useState } from 'react';

// const myBioData =
// {
//     myName: 'Hamza Irfan ',
//     age: '23',
//     Job_Designation: 'Senior Front End Developer',
//     school: "Fazaia School System",
//     college: "Fazaia Inter College",
//     university: "Lahore Garrison University",
// }


// const UseStateHook = () => {
//     const [myArray, setMyArray] = useState(myBioData);
//     const handleClear = () => {
//         setMyArray({ ...myArray, myName: "Anas Mehboob Khan", school: "Fg Boys High School No 1 " })
//     }
//     return (
//         <>
//             <Card sx={{ background: "#eee", padding: "20px 0px", textAlign: "center" }}>
//                 Name: {myArray.myName} <br />
//                 Age: {myArray.age}<br />
//                 Job_Designation: {myArray.Job_Designation}<br />
//                 school: {myArray.school}<br />
//                 college: {myArray.college}<br />
//                 university: {myArray.university}
//             </Card>
//             <Button onClick={handleClear} variant='contained'>
//                 Update
//             </Button>
//         </>
//     );
// };

// export default UseStateHook;
