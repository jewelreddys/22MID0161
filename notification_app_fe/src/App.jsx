import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
} from "@mui/material";

function App() {
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJqZXdlbHJlZGR5LnMyMDIyQHZpdHN0dWRlbnQuYWMuaW4iLCJleHAiOjE3Nzg5MzA2NzAsImlhdCI6MTc3ODkyOTc3MCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjY4YTY1NzY5LWYzNzItNDA1MC1hOWFkLTE3MzIzYzg3OTFkZSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Impld2VsIHJlZGR5IHMiLCJzdWIiOiIwZTEwMWE1Ny0wMWE3LTQ5NmYtYTI4Ny1lZjQ5Y2M0MjcxOTYifSwiZW1haWwiOiJqZXdlbHJlZGR5LnMyMDIyQHZpdHN0dWRlbnQuYWMuaW4iLCJuYW1lIjoiamV3ZWwgcmVkZHkgcyIsInJvbGxObyI6IjIybWlkMDE2MSIsImFjY2Vzc0NvZGUiOiJTZkZ1V2ciLCJjbGllbnRJRCI6IjBlMTAxYTU3LTAxYTctNDk2Zi1hMjg3LWVmNDljYzQyNzE5NiIsImNsaWVudFNlY3JldCI6IkhBY1NjVnlRbmdVdnZGd2gifQ.mlNY5Xqdf1WaeCGksKp-mGrBWr-sUlP4RgrIqyQ2ttc";

  const [notifications, setNotifications] = useState([]);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [viewed, setViewed] = useState([]);

  const fetchNotifications = async () => {
    try {
      let url = `http://4.224.186.213/evaluation-service/notifications?page=${page}&limit=5`;

      if (type !== "") {
        url += `&notification_type=${type}`;
      }

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      

      setNotifications(data.notifications || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [type, page]);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography
        variant="h3"
        align="center"
        gutterBottom
      >
        Notifications
      </Typography>

      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Filter Type</InputLabel>

        <Select
          value={type}
          label="Filter Type"
          onChange={(e) => setType(e.target.value)}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
        </Select>
      </FormControl>

      <Grid container spacing={2}>
        {notifications.map((item) => (
          <Grid xs={12} md={6} key={item.ID}>
            <Card
              onClick={() =>
                setViewed([...viewed, item.ID])
              }
              sx={{
                backgroundColor: viewed.includes(item.ID)
                  ? "#d3d3d3"
                  : "#ffffff",
                cursor: "pointer",
              }}
            >
              <CardContent>
                <Typography variant="h6">
                  {item.Type}
                </Typography>

                <Typography>
                  {item.Message}
                </Typography>

                <Typography variant="body2">
                  {item.Timestamp}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Button
        variant="contained"
        sx={{ mt: 3, mr: 2 }}
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
      >
        Previous
      </Button>

      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={() => setPage(page + 1)}
      >
        Next
      </Button>
    </Container>
  );
}

export default App;