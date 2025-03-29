import { Box } from "@mui/material";
import { useState } from "react";

/**
 * This page is going to be for the stats of the user
 * @returns {React.JSX.Element} - Temp page
 */
export default function StatsTab() {
  const [data] = useState("Some default data to display");

  return <Box>{data}</Box>;
}
