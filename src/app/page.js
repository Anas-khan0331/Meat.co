"use client";
import Slider from "@/components/Slider/Slider";
import TabsComp from "@/components/TabsComp/Tabs";
import TopHeader from "@/components/TopHeader/TopHeader";
import { Box } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { tabsData } from "../../public/assets/staticData";
import { createCustomTheme } from "./styles/theming/theme";
import ReactTable from "@/components/ReactTable/ReactTable";
import GlobalFilterComp from "@/components/GlobalFilterComp/GlobalFilterComp";
import UseStateHook from "@/components/Hooks/useStateHook/useStateHook";

const Page = () => {
  const theme = createCustomTheme();

  return (
    <>
      <ThemeProvider theme={theme}>
        <TopHeader />
        {/* <Navbar /> */}
        <Box>
          <Slider />
        </Box>
        <Box sx={{ my: 3 }}>
          <TabsComp tabs={tabsData} defaultValue={0} />
        </Box>
        <Box sx={{ mt: 5, mx: 10 }}>
          {/* <GlobalFilterComp /> */}
          <UseStateHook />
        </Box>
      </ThemeProvider>
    </>
  );
};

export default Page;
