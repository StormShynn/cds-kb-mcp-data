---
name: C_MAINTENANCEREVISIONDEX
description: "Maintenance Revision Data Extractor"
app_component: PM-WOC-MO-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('C_MAINTENANCEREVISIONDEX')/$value
semantic_en: "Maintenance Revision Data Extractor"
tags:
  - PM
  - component:PM-WOC-MO-2CL
  - consumption-view
  - lob:plant maintenance
  - PM-WOC
  - PM-WOC-MO
  - PM-WOC-MO-2CL
  - metadata-only
---
# C_MAINTENANCEREVISIONDEX

**Maintenance Revision Data Extractor**

| Property | Value |
|---|---|
| App Component | `PM-WOC-MO-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-mcp-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('C_MAINTENANCEREVISIONDEX')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `MaintenancePlanningPlant` |  | |  |  | `CHAR(4)` | Maintenance Planning Plant |
| `MaintenanceRevision` |  | |  |  | `CHAR(8)` | Revision for Plant Maintenance and Customer Service |
| `RevisionStartDate` |  | |  |  | `DATS(8)` | Date of revision start |
| `RevisionStartTime` |  | |  |  | `TIMS(6)` | Time of revision start |
| `RevisionEndDate` |  | |  |  | `DATS(8)` | Date of revision end |
| `RevisionEndTime` |  | |  |  | `TIMS(6)` | Time of revision end |
| `MaintenanceRevisionDesc` |  | |  |  | `CHAR(40)` | Revision description |
| `RevisionIsCompleted` |  | |  |  | `CHAR(1)` | Indicator: Revision completed |
| `MainWorkCenterTypeCode` |  | |  |  | `CHAR(2)` | Object Type of CIM Resources for Work Center |
| `MainWorkCenter` |  | |  |  | `CHAR(8)` | Main work center for maintenance tasks |
| `LastChangedByUser` |  | |  |  | `CHAR(12)` | Name of Person Who Changed Object |
| `LastChangeDate` |  | |  |  | `DATS(8)` | Last Changed On |
| `CreatedByUser` |  | |  |  | `CHAR(12)` | Name of Person Responsible for Creating the Object |
| `CreationDate` |  | |  |  | `DATS(8)` | Record Creation Date |
| `MaintenanceEventType` |  | |  |  | `CHAR(2)` | Revision Type |
