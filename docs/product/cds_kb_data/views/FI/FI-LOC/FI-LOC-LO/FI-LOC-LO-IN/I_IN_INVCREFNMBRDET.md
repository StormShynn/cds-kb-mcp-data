---
name: I_IN_INVCREFNMBRDET
description: "IN Invcrefnmbrdet"
app_component: FI-LOC-LO-IN
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - FI-LOC
  - FI-LOC-LO
  - interface-view
  - component:FI-LOC-LO-IN
  - lob:Finance
---
# I_IN_INVCREFNMBRDET

**IN Invcrefnmbrdet**

| Property | Value |
|---|---|
| App Component | `FI-LOC-LO-IN` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `CompanyCode` | ✓ | |  | `bukrs` | `CHAR(4)` | Company Code |
| `IN_DocumentNumber` | ✓ | |  | `docno` | `CHAR(10)` | Document Number |
| `FiscalYear` | ✓ | |  | `doc_year` | `NUMC(4)` | Document Fiscal Year |
| `IN_DocumentType` | ✓ | |  | `doc_type` | `CHAR(4)` | Document Type |
| `IN_OfficialDocumentNumber` | ✓ | |  | `ltrim( odn, '0')` | `CHAR(26)` |  |
| `IN_InvoiceReferenceNumber` | ✓ | |  | `irn` | `CHAR(64)` | Invoice Reference Number |
| `IN_Version` | ✓ | |  | `version` | `NUMC(3)` | Version |
| `BusinessPlace` |  | |  | `bupla` | `CHAR(4)` | Business Place |
| `IN_OfficialDocumentNumberDate` |  | |  | `odn_date` | `DATS(8)` | ODN Date |
| `IN_AcknowledgmentNumber` |  | |  | `ack_no` | `CHAR(20)` | Acknowledgement Number |
| `IN_AcknowledgmentDateTimeValue` |  | |  | `ack_date` | `CHAR(21)` | Acknowledgement Date |
| `IN_InvcRefNmbrStatus` |  | |  | `irn_status` | `CHAR(3)` | IRN Status |
| `IN_CancellationDateTimeValue` |  | |  | `cancel_date` | `CHAR(21)` | Cancelled Date |
| `CreatedByUser` |  | |  | `ernam` | `CHAR(12)` | Name of Person Responsible for Creating the Object |
| `CreatedAtDate` |  | |  | `erdat` | `DATS(8)` | Record Creation Date |
| `TimeEntry` |  | |  | `erzet` | `TIMS(6)` | Entry time |
| `IN_SignedInvoiceValue` |  | |  | `signed_inv` |  |  |
| `IN_SignedQRCodeValue` |  | |  | `signed_qrcode` |  |  |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'I_IRNDETAILS'
@EndUserText.label: 'Invoice Reference Number for GST India'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #MANDATORY
@ObjectModel.usageType: {
    sizeCategory: #L,
    serviceQuality: #C,
    dataClass: #MIXED }
@VDM.viewType: #BASIC
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.supportedCapabilities: [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]
@ObjectModel.modelingPattern: #NONE
@Metadata.ignorePropagatedAnnotations:true
define view I_IN_InvcRefNmbrDet as select from j_1ig_invrefnum
{
    key bukrs as CompanyCode,
    key docno as IN_DocumentNumber,
    key doc_year as FiscalYear,
    key doc_type as IN_DocumentType,
    @EndUserText.label: 'Official Document Number'    
    key ltrim( odn, '0') as IN_OfficialDocumentNumber,
    key irn as IN_InvoiceReferenceNumber,
    key version as IN_Version,
    bupla as BusinessPlace,
    odn_date as IN_OfficialDocumentNumberDate,
    ack_no as IN_AcknowledgmentNumber,
    ack_date as IN_AcknowledgmentDateTimeValue,
    irn_status as IN_InvcRefNmbrStatus,
    cancel_date as IN_CancellationDateTimeValue,
    ernam as CreatedByUser,
    erdat as CreatedAtDate,
    erzet as TimeEntry,
    signed_inv as IN_SignedInvoiceValue,
    signed_qrcode as IN_SignedQRCodeValue
}
```
