import { Breach } from "@/pages/api/breaches";
import { Link } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import React from "react";

const columns: GridColDef[] = [
  {
    field: "id",
    headerName: "ID",
  },
  {
    field: "logo",
    headerName: "Company Logo",
    width: 150,
    renderCell: (params) => <Avatar src={params.value} />,
  },
  {
    field: "name",
    headerName: "Company Name",
    width: 150,
  },
  {
    field: "website",
    headerName: "Company Website",
    width: 200,
    renderCell: (params) => (
      <Link href={params.value} target="_blank">
        {params.value}
      </Link>
    ),
  },
  {
    field: "date",
    headerName: "Breach Date",
    width: 150,
  },
];

const rows = [
  {
    id: "1",
    logo: "https://haveibeenpwned.com/Content/Images/PwnedLogos/Adobe.png",
    name: "Adobe",
    website: "https://www.adobe.com",
    date: "2021-03-04",
  },
  {
    id: "2",
    logo: "https://haveibeenpwned.com/Content/Images/PwnedLogos/BattlefieldHeroes.png",
    name: "BattlefieldHeroes",
    website: "https://battlefieldheroes.com",
    date: "2022-03-04",
  },
];

interface Props {
  data: Breach[];
}

const Table = (props: Props) => {
  console.log(props.data);
  return (
    <Box sx={{ height: 400, width: "100%", mt: 2 }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        disableSelectionOnClick
        components={{ Toolbar: GridToolbar }}
        componentsProps={{
          toolbar: {
            showQuickFilter: true,
            quickFilterProps: { debounceMs: 500 },
          },
        }}
      />
    </Box>
  );
};

export default Table;
