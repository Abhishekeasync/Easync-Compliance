# Excel setup

The worker appends each lead to an Excel table through Microsoft Graph when `EXCEL_TRANSPORT=graph`. Until then, `EXCEL_SYNC` jobs stay pending. MySQL stays the source of truth. The sheet is a one-way copy.

Use a Microsoft 365 work account in your own tenant. A personal OneDrive (outlook.com or hotmail.com) cannot be reached with the app login this worker uses.

## 1. Register the app

1. Open [Entra app registrations](https://entra.microsoft.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade) and choose **New registration**.
2. Name it `Easync leads`. Choose **Accounts in this organizational directory only**. Leave the redirect URI empty. Register.
3. On **Overview**, copy **Application (client) ID** and **Directory (tenant) ID**.
4. Open **Certificates & secrets**, create a client secret, and copy the **Value** immediately. It is shown only once.
5. Open **API permissions** → **Add a permission** → **Microsoft Graph** → **Application permissions**. Add `Files.ReadWrite.All`.
6. Choose **Grant admin consent**. The status must say granted. A tenant admin has to do this.

## 2. Create the workbook

1. In SharePoint or OneDrive for Business, create `Leads.xlsx`.
2. Put this header row in row 1, one label per cell, in this order:

```
Lead ID	Submitted at	Name	Work email	Designation	Company	Country	Phone	Need	Industry	Industry other	Status
```

3. Select that header row, choose **Insert → Table**, and tick **My table has headers**.
4. Name the table `Compliance_Leads` (Table Design → Table Name). The first column must stay `Lead ID`.

Status is `new` on every row the worker adds. A status you type later in the sheet is left as it is. Country is the ISO code. Submitted at is UTC. Phone is E.164 or blank. A cell that starts with `=`, `+`, `-`, `@`, a tab, or a carriage return is stored as text.

## 3. Copy the drive id and item id

Sign in to [Graph Explorer](https://developer.microsoft.com/graph/graph-explorer) as a user who can open the file.

Find the site, then the file. Replace the host, site path, and file path with yours:

```
GET https://graph.microsoft.com/v1.0/sites/contoso.sharepoint.com:/sites/Easync
GET https://graph.microsoft.com/v1.0/sites/{site-id}/drive/root:/Leads.xlsx
```

For OneDrive for Business, this is enough:

```
GET https://graph.microsoft.com/v1.0/me/drive/root:/Leads.xlsx
```

From the file response, copy:

- `id` → item id
- `parentReference.driveId` → drive id

## 4. Turn it on

Add these to `apps/api/.env`. Keep the client secret in that file only.

```
EXCEL_TRANSPORT=graph
GRAPH_TENANT_ID=
GRAPH_CLIENT_ID=
GRAPH_CLIENT_SECRET=
GRAPH_DRIVE_ID=
GRAPH_ITEM_ID=
GRAPH_TABLE_NAME=Compliance_Leads
```

Restart the API with `npm run dev -w @easync/api`. The worker appends one row at a time. A retry looks for the lead id and does not add a second row. The lead already stored will be written on that restart because its Excel job is still pending.

A wrong secret, a missing file, or a table whose first column is not `Lead ID` fails that job permanently. A rate limit or a Graph outage leaves it pending and retries.
