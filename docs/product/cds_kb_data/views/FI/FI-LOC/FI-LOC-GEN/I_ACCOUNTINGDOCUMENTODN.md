---
name: I_ACCOUNTINGDOCUMENTODN
description: "Accounting DocumentUMENTODN"
semantic_vi: "View Accounting DocumentUMENTODN hiển thị thông tin về tài liệu kế toán, bao gồm số và ngày của tài liệu chính thức, có thể được sử dụng để truy xuất và phân tích dữ liệu tài liệu kế toán."
keywords:
  - "accounting document"
  - "tài liệu kế toán"
  - "official document number"
  - "số tài liệu chính thức"
  - "fi"
  - "fi-loc-gen"
  - "finance"
  - "finance industry"
  - "sap"
  - "cds view"
semantic_en: "The Accounting DocumentUMENTODN view exposes accounting document information, including official document numbers and dates, which can be used to retrieve and analyze accounting document data."
app_component: FI-LOC-GEN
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
  - FI-LOC-GEN
  - interface-view
  - accounting-document
  - document
  - component:FI-LOC-GEN
  - lob:Finance
---
# I_ACCOUNTINGDOCUMENTODN

**Accounting DocumentUMENTODN**

| Property | Value |
|---|---|
| App Component | `FI-LOC-GEN` |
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
| `CompanyCode` | ✓ | |  | `cast(AFDFDocumentKey1 as bukrs )` | `CHAR(4)` | Company Code |
| `AccountingDocument` | ✓ | |  | `cast(AFDFDocumentKey2 as farp_belnr_d )` | `CHAR(10)` | Journal Entry |
| `FiscalYear` | ✓ | |  | `cast(AFDFDocumentKey3 as gjahr )` | `NUMC(4)` | Fiscal Year |
| `OfficialDocumentNumberType` | ✓ | |  |  | `CHAR(6)` | Official Document Number Type |
| `AFDFUniqueKeyUUID` |  | |  |  | `RAW(16)` | Globally Unique Identifier |
| `AFDFDocumentType` |  | |  |  | `CHAR(3)` | AFD Document Type |
| `AFDFRecordType` |  | |  |  | `CHAR(20)` | AFD Record Type |
| `OfficialDocumentNumberCountry` |  | |  |  | `CHAR(3)` | Official Document Number Country/Region |
| `OfficialDocumentNumber` |  | |  |  | `CHAR(200)` | DEPRECATED: ODN Value (200 Characters) |
| `ODNLegalDateTimeText` |  | |  |  | `CHAR(30)` | ODN Legal Timestamp |
| `OfficialDocumentNumberIntType` |  | |  |  | `CHAR(6)` | Official Document Number Internal Type |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#NONE]
@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Accounting Document ODN'
@Metadata.ignorePropagatedAnnotations: true
@VDM.viewType: #BASIC
@ObjectModel.usageType:{
    serviceQuality: #B,
    sizeCategory: #XL,
    dataClass: #TRANSACTIONAL
    }
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE,
                                      #SQL_DATA_SOURCE ]
@ObjectModel.modelingPattern: #ANALYTICAL_CUBE

define view entity I_AccountingDocumentODN
  as select from I_AdditionalFiscalDataODN
{
  key cast(AFDFDocumentKey1 as bukrs )        as CompanyCode,
  key cast(AFDFDocumentKey2 as farp_belnr_d ) as AccountingDocument,
  key cast(AFDFDocumentKey3 as gjahr )        as FiscalYear,
  key OfficialDocumentNumberType,
      AFDFUniqueKeyUUID,
      AFDFDocumentType,
      AFDFRecordType,
      OfficialDocumentNumberCountry,
      OfficialDocumentNumber,
      ODNLegalDateTimeText,
      OfficialDocumentNumberIntType
}
where AFDFDocumentType = 'ADH'
```
