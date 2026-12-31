---
name: I_SI_EDOCBUSINESSPREMISE
description: "DRC Slovenia Business Premise Data"
app_component: CA-GTF-CSC-EDO-SI
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_SI_EDOCBUSINESSPREMISE')/$value
semantic_en: "DRC Slovenia Business Premise Data"
tags:
  - CA
  - CA-GTF
  - CA-GTF-CSC
  - CA-GTF-CSC-EDO
  - CA-GTF-CSC-EDO-SI
  - component:CA-GTF-CSC-EDO-SI
  - interface-view
  - lob:cross_application components
  - metadata-only
---
# I_SI_EDOCBUSINESSPREMISE

**DRC Slovenia Business Premise Data**

| Property | Value |
|---|---|
| App Component | `CA-GTF-CSC-EDO-SI` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-mcp-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_SI_EDOCBUSINESSPREMISE')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `SI_EDocInstanceUUID` |  | |  |  | `RAW(16)` | Process Instance GUID |
| `SI_EDocBusPremsCode` |  | |  |  | `CHAR(3)` | Business Premise Code |
| `SI_EDocBusPremsName` |  | |  |  | `CHAR(100)` | Business Premise Name |
| `CompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `SI_EDocBusPremsCadastralNumber` |  | |  |  | `NUMC(4)` | Cadastral Number |
| `SI_EDocBusPremsBuildingNumber` |  | |  |  | `NUMC(5)` | Building Number |
| `SI_EDocBusPremsBldngSecNmbr` |  | |  |  | `NUMC(4)` | Building Section Number |
| `SI_EDocBusPremsStreet` |  | |  |  | `CHAR(100)` | Street |
| `SI_EDocBusPremsHouseNumber` |  | |  |  | `CHAR(10)` | House Number |
| `SI_EDocBusPremsHouseNumberAddl` |  | |  |  | `CHAR(10)` | House Number Addition |
| `SI_EDocBusPremsCommunity` |  | |  |  | `CHAR(100)` | Community |
| `SI_EDocBusPremsCity` |  | |  |  | `CHAR(40)` | City |
| `SI_EDocBusPremsPostalCode` |  | |  |  | `CHAR(4)` | Postal Code |
| `SI_EDocBusPremsType` |  | |  |  | `CHAR(1)` | Business Premise Type |
| `SI_EDocBusPremsValidDate` |  | |  |  | `DATS(8)` | Effective date of Business Premise |
| `SI_EDocBusPremsIsActive` |  | |  |  | `CHAR(1)` | Business Premise Active Indicator |
| `SI_EDocBusPremsIsClosed` |  | |  |  | `CHAR(1)` | Business Premise Closed Indicator |
| `SI_EDocBusPremsApplDate` |  | |  |  | `DATS(8)` | Application Date of Business Premise |
| `SI_EDocBusPremsTrcblyMark` |  | |  |  | `CHAR(1)` | Traceability Mark |
| `SI_EDocExternalBusPrems` |  | |  |  | `CHAR(1)` | External Business Premise |
| `SI_EDocBusPremsCloseDate` |  | |  |  | `DATS(8)` | Business Premise Closing Date |
| `SI_EDocBusPremsForeignName` |  | |  |  | `CHAR(100)` | Contact Details of Manufacturer |
| `SI_EDocBusPremsTaxId` |  | |  |  | `CHAR(8)` | Tax ID of Manufacturer |
| `SI_EDocBusPremsStatus` |  | |  |  | `CHAR(16)` | Status of business premise |
| `CreatedByUser` |  | |  |  | `CHAR(12)` | User Name |
| `CreationDateTime` |  | |  |  | `DEC(21)` | UTC Time Stamp in Long Form (YYYYMMDDhhmmssmmmuuun) |
| `LastChangedByUser` |  | |  |  | `CHAR(12)` | User Name |
| `LastChangeDateTime` |  | |  |  | `DEC(21)` | UTC Time Stamp in Long Form (YYYYMMDDhhmmssmmmuuun) |
| `LocalLastChangedAtDateTime` |  | |  |  | `DEC(21)` | UTC Time Stamp in Long Form (YYYYMMDDhhmmssmmmuuun) |
