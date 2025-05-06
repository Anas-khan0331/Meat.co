import CardIndex from "@/components/CardComp";
import Slider from "@/components/Slider/Slider";
import Data from "@/components/data/Data";
import beef from "../assets/images/beef.png";
import chicken from "../assets/images/chicken.png";
import fish from "../assets/images/fish.png";
import mutton from "../assets/images/mutton.png";

export const cardData = [
    {
        Cardimg: beef,
        price: 'RS 930',
        meatDescription: "Mutton Fresh Raan (Leg) Boti – 500g",
        sale: '-7%',
        type: "Hot"
    },
    {
        Cardimg: mutton,
        price: 'RS 930',
        meatDescription: "Mutton Fresh Raan (Leg) Boti – 500g",
        sale: '-7%',
        type: "Hot"
    },
    {
        Cardimg: chicken,
        price: 'RS 930',
        meatDescription: "Mutton Fresh Raan (Leg) Boti – 500g",
        sale: '-7%',
        type: "Hot"
    },
    {
        Cardimg: fish,
        price: 'RS 930',
        meatDescription: "Mutton Fresh Raan (Leg) Boti – 500g",
        sale: '-7%',
        type: "Hot"
    },
]
export const tabsData = [
    {
        label: "Mutton",
        component: <CardIndex />,
        icon: mutton
    },
    {
        label: "Beef",
        component: <Slider />,
        icon: beef
    },
    {
        label: "Chicken",
        component: <Data />,
        icon: chicken
    },
    {
        label: "Fish",
        component: <Data />,
        icon: fish
    },

]
// React Table Data
export const tableDataColumn = [
    {
        Header: "Id",
        accessor: "id"
    },
    {
        Header: "First Name",
        accessor: "first_name"
    },
    {
        Header: "Last Name",
        accessor: "last_name"
    },
    {
        Header: "Email",
        accessor: "email"
    },
    {
        Header: "date_of_birth",
        accessor: "date_of_birth"
    },
    {
        Header: "Age",
        accessor: "age"
    },
    {
        Header: "Country",
        accessor: "country"
    },
    {
        Header: "Phone",
        accessor: "phone"
    },
]













