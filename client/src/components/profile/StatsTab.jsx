import { Box } from "@mui/material";
import { useState } from "react";

export default function StatsTab() {
  const [data] = useState("Some default data to display");

  return <Box>{data}</Box>;
}
