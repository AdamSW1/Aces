import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import fetchInfo from "../utils/request_utils";

export default function StatsTab() {
  const [data] = useState("Some default data to display");
  const { losses, username } = useAuth();
  useEffect(()=> {
    (async () => {
      const data = await fetchInfo("/api/winnings/");
      if (data != null) {
        setGames(data.games);
      }
    })();
  }, [username]);
  return <Box>{data}</Box>;
}
