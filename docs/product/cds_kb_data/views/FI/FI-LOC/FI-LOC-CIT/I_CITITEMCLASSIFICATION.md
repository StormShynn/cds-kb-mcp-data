---
name: I_CITITEMCLASSIFICATION
description: "Cititemclassification"
app_component: FI-LOC-CIT
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: yes
extensible_dev_ext: no
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - FI-LOC
  - FI-LOC-CIT
  - interface-view
  - classification
  - item-level
  - component:FI-LOC-CIT
  - lob:Finance
---
# I_CITITEMCLASSIFICATION

**Cititemclassification**

| Property | Value |
|---|---|
| App Component | `FI-LOC-CIT` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | Yes — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `CITClassificationUUID` | ✓ | |  | `uuid` | `RAW(16)` | Global Unique ID for table |
| `SourceLedger` |  | |  | `sourceledger` | `CHAR(2)` | Ledger in General Ledger Accounting |
| `CompanyCode` |  | |  | `bukrs` | `CHAR(4)` | Company Code |
| `FiscalYear` |  | |  | `gjahr` | `NUMC(4)` | Fiscal Year |
| `AccountingDocument` |  | |  | `belnr` | `CHAR(10)` | Document Number of an Accounting Document |
| `LedgerGLLineItem` |  | |  | `docln` | `CHAR(6)` | Six-Character General Ledger Line Item |
| `Ledger` |  | |  | `ledger` | `CHAR(2)` | Ledger in General Ledger Accounting |
| `CITReportingDate` |  | |  | `repdate` | `DATS(8)` | Reporting Date |
| `CorporateIncomeTaxHierarchy` |  | |  | `hryid` | `CHAR(42)` | Corporate Income Tax Hierarchy |
| `CITClassificationCode` |  | |  | `clsfcode` | `CHAR(40)` | CIT Classification Code |
| `CITItemAmountInDisplayCurrency` |  | |  | `amount` | `CURR(23)` | CIT Amount |
| `Currency` |  | |  | `currency` | `CUKY(5)` | CIT Currency |
| `ReferenceDocument` |  | |  | `awref` | `CHAR(10)` | Reference Doc. Number |
| `BalanceCarryforwardStatus` |  | |  | `bcf` | `CHAR(1)` | Corporate Incom Tax Balance Carry Forward Item |
| `CreationDateTime` |  | |  | `cast(created_at as creation_date_time preserving type )` | `DEC(21)` | Date and Time of Creation |
| `CreatedByUserName` |  | |  | `cast (created_by as cruser preserving type )` | `CHAR(12)` | Created By |
| `ChangedDateTime` |  | |  | `cast (changed_at as last_changed_date_time preserving type )` | `DEC(21)` | Date and Time of Last Change |
| `LastChangedByUserName` |  | |  | `cast (changed_by as last_changed_by_user preserving type )` | `CHAR(12)` | User Who Last Changed the Business Document |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Extension` | `E_CITItemClassification` | [1..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ICITITEMCLFN'
@VDM.viewType: #BASIC
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'CIT Item Classification'
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType.dataClass: #TRANSACTIONAL
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #XL
@ObjectModel.sapObjectNodeType.name: 'CITItemClassification'
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,
                                     #CDS_MODELING_DATA_SOURCE,
                                     #CDS_MODELING_ASSOCIATION_TARGET]

define view I_CITItemClassification
  as select from ficitd_classify
  
  association [1..1] to E_CITItemClassification as _Extension //do not expose this association in the projection list of the view
         on $projection.CITClassificationUUID = _Extension.CITClassificationUUID

{

  key uuid                                                         as CITClassificationUUID,
      sourceledger                                                 as SourceLedger,
      bukrs                                                        as CompanyCode,
      gjahr                                                        as FiscalYear,
      belnr                                                        as AccountingDocument,
      docln                                                        as LedgerGLLineItem,
      ledger                                                       as Ledger,
      repdate                                                      as CITReportingDate,
      hryid                                                        as CorporateIncomeTaxHierarchy,
      clsfcode                                                     as CITClassificationCode,
      @Semantics.amount.currencyCode: 'Currency'
      amount                                                       as CITItemAmountInDisplayCurrency,
      @Semantics.currencyCode: true
      currency                                                     as Currency,
      awref                                                        as ReferenceDocument,
      bcf                                                          as BalanceCarryforwardStatus,
      @Semantics.systemDateTime.createdAt: true
      cast(created_at as creation_date_time preserving type )      as CreationDateTime,
      @Semantics.user.createdBy: true
      cast (created_by as cruser preserving type )                 as CreatedByUserName,
      @Semantics.systemDateTime.lastChangedAt: true
      cast (changed_at as last_changed_date_time preserving type ) as ChangedDateTime,
      @Semantics.user.lastChangedBy: true
      cast (changed_by as last_changed_by_user preserving type )   as LastChangedByUserName
}
```
