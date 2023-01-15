import { theme } from "@/styles/theme";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import { Link } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";

/**
 * Breach object
 * taken from https://haveibeenpwned.com/API/v3#BreachesForAccount
 */
export interface Breach {
  Name: string; // A Pascal-cased name representing the breach which is unique across all other breaches. This value never changes and may be used to name dependent assets (such as images) but should not be shown directly to end users (see the "Title" attribute instead).
  Title: string; // A descriptive title for the breach suitable for displaying to end users. It's unique across all breaches but individual values may change in the future (i.e. if another breach occurs against an organisation already in the system). If a stable value is required to reference the breach, refer to the "Name" attribute instead.
  Domain: string; // The domain of the primary website the breach occurred on. This may be used for identifying other assets external systems may have for the site.
  BreachDate: string; // The date (with no time) the breach originally occurred on in ISO 8601 format. This is not always accurate — frequently breaches are discovered and reported long after the original incident. Use this attribute as a guide only.
  AddedDate: string; // The date (with no time) the breach was added to the system in ISO 8601 format.
  ModifiedDate: string; // The date (with no time) the breach was last modified in ISO 8601 format.
  PwnCount: number; // The number of accounts that were compromised in the breach. This value is only present if the breach is "verified".
  Description: string; // Contains an overview of the breach represented in HTML markup. The description may include markup such as emphasis and strong tags as well as hyperlinks.
  DataClasses: string[]; // An array of strings representing the data classes that were compromised in the breach. This is only present if the breach is "verified".
  IsVerified: boolean; // Indicates that the breach is considered unverified. An unverified breach may not have been hacked from the indicated website. An unverified breach is still loaded into HIBP when there's sufficient confidence that a significant portion of the data is legitimate.
  IsFabricated: boolean; // Indicates that the breach is considered fabricated. A fabricated breach is unlikely to have been hacked from the indicated website and usually contains a large amount of manufactured data. However, it still contains legitimate email addresses and asserts that the account owners were compromised in the alleged breach.
  IsSensitive: boolean; // Indicates if the breach is considered sensitive. The public API will not return any accounts for a breach flagged as sensitive.
  IsRetired: boolean; // Indicates if the breach has been retired. This data has been permanently removed and will not be returned by the API.
  IsSpamList: boolean; // Indicates if the breach is considered a spam list. This flag has no impact on any other attributes but it means that the data has not come as a result of a security compromise.
  IsMalware: boolean; // Indicates if the breach is sourced from malware. This flag has no impact on any other attributes, it merely flags that the data was sourced from a malware campaign rather than a security compromise of an online service.
  LogoPath: string; // A URI that specifies where a logo for the breached service can be found. Logos are always in PNG format
}

const columns: GridColDef[] = [
  {
    field: "id",
    headerName: "ID",
  },
  {
    field: "logo",
    headerName: "Logo",
    renderCell: (params) => (
      <Avatar
        sx={{ bgcolor: theme.palette.primary.main, width: 50, height: 50 }}
        src={params.value}
        alt=""
      />
    ),
    width: 100,
  },
  {
    field: "title",
    headerName: "Company",
    width: 150,
  },
  {
    field: "website",
    headerName: "Website",
    renderCell: (params) => (
      <Link
        href={`https:${params.value}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {params.value}
      </Link>
    ),
    width: 200,
  },
  {
    field: "date",
    headerName: "Date",
    renderCell: (params) =>
      new Date(params.value).toLocaleDateString("en", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    width: 250,
  },
  {
    field: "pwnCount",
    headerName: "# of Accounts Impacted",
    renderCell: (params) => params.value.toLocaleString("en-US"),
    width: 200,
  },
  {
    field: "isVerified",
    headerName: "Verified Breach",
    renderCell: (params) =>
      params.value ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />,
    width: 150,
  },
];

interface Props {
  data: Breach[];
}

const Table = (props: Props) => {
  const data = props.data;

  // more fields can be added to the table
  const rows = data.map((breach, id) => ({
    id: id,
    logo: breach.LogoPath,
    title: breach.Title,
    website: breach.Domain,
    date: breach.BreachDate,
    isVerified: breach.IsVerified,
    pwnCount: breach.PwnCount,
  }));

  return (
    <>
      <Box sx={{ height: 400, mt: 2 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{
            columns: {
              columnVisibilityModel: {
                id: false,
              },
            },
            sorting: {
              sortModel: [{ field: "date", sort: "desc" }],
            },
          }}
          pageSize={10}
          disableSelectionOnClick
          rowsPerPageOptions={[10]}
          density="comfortable"
          components={{ Toolbar: GridToolbar }}
          componentsProps={{
            toolbar: {
              showQuickFilter: true,
              quickFilterProps: { debounceMs: 500 },
            },
          }}
          sx={{
            ".MuiDataGrid-columnSeparator": {
              display: "none",
            },
            ".MuiIconButton-root": {
              color: theme.palette.primary.main,
            },
          }}
        />
      </Box>
    </>
  );
};

export default Table;
