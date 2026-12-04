---
name: I_RO_ELECTRONICDOCTRANSPTREGN
description: "eDocument Romania Transport Registration"
app_component: CA-GTF-CSC-EDO-RO
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_RO_ELECTRONICDOCTRANSPTREGN')/$value
semantic_en: "eDocument Romania Transport Registration"
tags:
  - CA
  - bo:purchaseorder
  - CA-GTF
  - CA-GTF-CSC
  - CA-GTF-CSC-EDO
  - CA-GTF-CSC-EDO-RO
  - component:CA-GTF-CSC-EDO-RO
  - document
  - interface-view
  - lob:cross_application components
  - metadata-only
---
# I_RO_ELECTRONICDOCTRANSPTREGN

**eDocument Romania Transport Registration**

| Property | Value |
|---|---|
| App Component | `CA-GTF-CSC-EDO-RO` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-mcp-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_RO_ELECTRONICDOCTRANSPTREGN')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `RO_ElectronicDocTranspRegnUUID` |  | |  |  | `CHAR(32)` | eDocument: GUID |
| `RO_ElectronicDocSenderTaxId` |  | |  |  | `CHAR(20)` | eDocument Romania: Unique Identifier for Romanian Company |
| `RO_EDocTranspRegnIndexID` |  | |  |  | `CHAR(64)` | eDocument Romania: Index ID |
| `RO_EDocTranspRegnUniqueID` |  | |  |  | `CHAR(16)` | eDocument Romania: Unique Identification Number |
| `RO_EDocTranspRegnModifDateTime` |  | |  |  | `DEC(15)` | eDocument Romania: Modification Date and Time CDS View |
| `RO_EDocTranspRegnVehRegnNumber` |  | |  |  | `CHAR(20)` | eDocument Romania: Vehicle Registration Number |
| `RO_EDocTranspRegnTrailerRegn1` |  | |  |  | `CHAR(20)` | eDocument Romania: Tow Registration Number 1 |
| `RO_EDocTranspRegnTrailerRegn2` |  | |  |  | `CHAR(20)` | eDocument Romania: Tow Registration Number 2 |
| `RO_EDocTranspRegnRemarksDesc` |  | |  |  | `CHAR(200)` | eDocument Romania: Remarks |
| `RO_EDocTranspRegnCarrCtry` |  | |  |  | `CHAR(3)` | eDocument Romania: Carrier Country |
| `RO_EDocTranspRegnCarrCode` |  | |  |  | `CHAR(30)` | eDocument Romania: Carrier Code |
| `RO_EDocTranspRegnCarrName` |  | |  |  | `CHAR(200)` | eDocument Romania: Carrier Name |
| `RO_EDocTranspRegnRespDate` |  | |  |  | `DATS(8)` | eDocument Romania: Response Date CDS View |
| `RO_EDocTranspRegnConfCode` |  | |  |  | `INT4(10)` | eDocument Romania: Confirmation Code |
| `RO_EDocTranspRegnConfDetText` |  | |  |  | `CHAR(200)` | eDocument Romania: Confirmation Detail |
| `RO_EDocTranspRegnTranspDate` |  | |  |  | `DATS(8)` | eDocument Romania: Transportation Date |
| `RO_EDocTranspRegnTraceID` |  | |  |  | `CHAR(50)` | eDocument Romania: Trace ID |
| `ElectronicDocCompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `ElectronicDocCountry` |  | |  |  | `CHAR(3)` | Company Country/Region |
| `ElectronicDocSourceType` |  | |  |  | `CHAR(10)` | eDocument Source Type |
| `ElectronicDocSourceKey` |  | |  |  | `CHAR(32)` | eDocument Source Key |
| `ElectronicDocType` |  | |  |  | `CHAR(10)` | eDocument Type |
| `ElectronicDocProcessStatus` |  | |  |  | `CHAR(10)` | eDocument Process Status |
| `ElectronicDocLastChangedByUser` |  | |  |  | `CHAR(12)` | Changed by (User) |
| `ElectronicDocLastChangeDate` |  | |  |  | `DATS(8)` | Changed on (Date) |
| `ElectronicDocLastChangeTime` |  | |  |  | `TIMS(6)` | Changed On (Time) |
| `ElectronicDocCreatedByUser` |  | |  |  | `CHAR(12)` | Created By (User) |
| `ElectronicDocCreationDate` |  | |  |  | `DATS(8)` | Creation Date |
| `ElectronicDocCreationTime` |  | |  |  | `TIMS(6)` | Created on (Time) |
| `ElectronicDocSrceCreatedByUser` |  | |  |  | `CHAR(12)` | Source Document Created By (User) |
| `ElectronicDocProcess` |  | |  |  | `CHAR(10)` | eDocument Process |
| `ElectronicDocLastProcStep` |  | |  |  | `CHAR(10)` | eDocument Last Process Step |
| `ElectronicDocLastProcStepVar` |  | |  |  | `CHAR(10)` | eDocument: Variant of the Last Process Step |
| `ElectronicDocProcessVersion` |  | |  |  | `NUMC(4)` | eDocument Process Version |
| `ElectronicDocStatus` |  | |  |  | `CHAR(40)` | eDocument Status Overview |
| `ElectronicDocPostingDate` |  | |  |  | `DATS(8)` | Posting Date of the Source Document |
| `ElectronicDocReferenceProcess` |  | |  |  | `CHAR(10)` | eDocument Reference Process |
| `ElectronicDocInterfaceType` |  | |  |  | `CHAR(10)` | Interface Type |
| `ElectronicDocInterfaceUUID` |  | |  |  | `CHAR(32)` | Interface Message ID |
| `ElectronicDocFileUUID` |  | |  |  | `CHAR(32)` | File GUID |
| `ElectronicDocInterfaceID` |  | |  |  | `CHAR(30)` | Interface |
| `ElectronicDocInterfaceVersion` |  | |  |  | `NUMC(4)` | eDocument Interface Version |
| `ElectronicDocMetaStatus` |  | |  |  | `CHAR(4)` | eDocument Status |
