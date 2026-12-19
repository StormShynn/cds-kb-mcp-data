---
name: I_IN_EWBILLDOCDET
description: "IN Ewbilldocdet"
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
# I_IN_EWBILLDOCDET

**IN Ewbilldocdet**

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
| `IN_DocumentType` | ✓ | |  | `doctyp` | `CHAR(4)` | Document Type |
| `IN_DocumentNumber` | ✓ | |  | `docno` | `CHAR(10)` | Document Number |
| `FiscalYear` | ✓ | |  | `gjahr` | `NUMC(4)` | Fiscal Year |
| `IN_ElectronicWaybillNumber` | ✓ | |  | `ebillno` | `NUMC(12)` | E-way Bill Number |
| `IN_EWbillGnrtdDate` |  | |  | `egen_dat` | `DATS(8)` | E-way Bill Generation Date |
| `IN_EWbillGnrtdTime` |  | |  | `egen_time` | `TIMS(6)` | E-Way Bill Generation Time |
| `IN_ValidFromDate` |  | |  | `vdfmdate` | `DATS(8)` | Valid From Date |
| `IN_ValidFromTime` |  | |  | `vdfmtime` | `TIMS(6)` | Valid From Time |
| `IN_ValidToDate` |  | |  | `vdtodate` | `DATS(8)` | Valid To Date |
| `IN_ValidToTime` |  | |  | `vdtotime` | `TIMS(6)` | Valid To Time |
| `IN_EWbillDocStatus` |  | |  | `status` | `CHAR(1)` | E-Way Bill Status |
| `CreatedByUser` |  | |  | `ernam` | `CHAR(12)` | Name of Person Responsible for Creating the Object |
| `CreatedAtDate` |  | |  | `erdat` | `DATS(8)` | Record Creation Date |
| `LastChangeByUser` |  | |  | `aenam` | `CHAR(12)` | Name of Person Who Changed Object |
| `LastChangedDate` |  | |  | `aedat` | `DATS(8)` | Last Changed On |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'I_EWAYBILLDETL'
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
@EndUserText.label: 'Link EWbill to Document for GST India'
@Metadata.ignorePropagatedAnnotations:true
define view I_IN_EWbillDocDet 
  as select from j_1ig_ewaybill
{
      key bukrs as CompanyCode,
      key doctyp as IN_DocumentType,
      key docno as IN_DocumentNumber,
      key gjahr as FiscalYear,
      key ebillno as IN_ElectronicWaybillNumber,
      egen_dat as IN_EWbillGnrtdDate,
      egen_time as IN_EWbillGnrtdTime,
      vdfmdate as IN_ValidFromDate,
      vdfmtime as IN_ValidFromTime,
      vdtodate as IN_ValidToDate,
      vdtotime as IN_ValidToTime,
      status as IN_EWbillDocStatus,
      ernam as CreatedByUser,
      erdat as CreatedAtDate,
      aenam as LastChangeByUser,
      aedat as LastChangedDate
}
```
