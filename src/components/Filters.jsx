import { ToggleButton, ToggleButtonGroup } from "@mui/material";

function Filters({ filter, onFilterChange }) {
  function handleChange(event, newFilter) {
    // null means she pressed the already selected button, so ignore it
    if (newFilter !== null) {
      onFilterChange(newFilter);
    }
  }

  return (
    <ToggleButtonGroup
      value={filter}
      exclusive
      onChange={handleChange}
      sx={{ display: "flex", justifyContent: "center", marginTop: 2 }}
    >
      <ToggleButton value="all">الكل</ToggleButton>
      <ToggleButton value="done">منجز</ToggleButton>
      <ToggleButton value="notDone">غير منجز</ToggleButton>
    </ToggleButtonGroup>
  );
}

export default Filters;