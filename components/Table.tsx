import { Breach } from "@/pages/api/breaches";
import { Link, Typography } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import React from "react";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";

const columns: GridColDef[] = [
  {
    field: "id",
    headerName: "ID",
  },
  {
    field: "logo",
    headerName: "Logo",
    width: 150,
    renderCell: (params) => <Avatar src={params.value} />,
  },
  {
    field: "name",
    headerName: "Name",
    width: 150,
  },
  {
    field: "website",
    headerName: "Website",
    width: 200,
    renderCell: (params) => (
      <Link href={params.value} target="_blank">
        {params.value}
      </Link>
    ),
  },
  {
    field: "date",
    headerName: "Date",
    width: 150,
  },
];

interface Props {
  data: Breach[];
}

const Table = (props: Props) => {
  const rows = props.data.map((breach, id) => ({
    id: id + 1,
    logo: breach.LogoPath,
    name: breach.Name,
    website: breach.Domain,
    date: breach.BreachDate,
  }));

  return (
    <>
      <Box>
        <SentimentVeryDissatisfiedIcon />
        <Typography>
          You have been pwned{" "}
          <strong>
            {rows.length} {rows.length === 1 ? "time" : "times"}
          </strong>
          .
        </Typography>
      </Box>
      <Box sx={{ height: 400, mt: 2 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={10}
          disableSelectionOnClick
          density="comfortable"
          components={{ Toolbar: GridToolbar }}
          componentsProps={{
            toolbar: {
              showQuickFilter: true,
              quickFilterProps: { debounceMs: 500 },
            },
          }}
        />
      </Box>
    </>
  );
};

export default Table;
