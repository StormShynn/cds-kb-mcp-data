---
name: I_BANKACCTREVEMAILTEMPLATE
description: "Bankacctrevemailtemplate"
semantic_vi: "View Bank Account Revenue Email Template hiển thị dữ liệu thu nhập tài khoản ngân hàng được sử dụng cho thông báo email trong thành phần FIN-FSCM-CLM-BAM-2CL. Nó cung cấp các trường khóa chính để xác định tài khoản ngân hàng và thông tin thu nhập liên quan."
keywords:
  - "bank account"
  - "revenue"
  - "email template"
  - "fin-fscm-clm-bam-2cl"
  - "tài khoản ngân hàng"
  - "thu nhập"
  - "thông báo email"
  - "thiết lập email"
semantic_en: "The Bank Account Revenue Email Template view exposes bank account revenue data used for email notifications in the FIN-FSCM-CLM-BAM-2CL component. It provides key fields for identifying bank accounts and their associated revenue information."
app_component: FIN-FSCM-CLM-BAM-2CL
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
  - FIN
  - FIN-FSCM
  - FIN-FSCM-CLM
  - interface-view
  - workflow
  - bank
  - email
  - component:FIN-FSCM-CLM-BAM-2CL
  - lob:Other
  - bo:Bank
---
# I_BANKACCTREVEMAILTEMPLATE

**Bankacctrevemailtemplate**

| Property | Value |
|---|---|
| App Component | `FIN-FSCM-CLM-BAM-2CL` |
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
| `BankAccountInternalID` | ✓ | |  |  | `NUMC(10)` | Bank Account Technical ID |
| `BankAccountRevision` | ✓ | |  |  | `NUMC(4)` | Revision Number |
| `BankCountry` |  | |  |  | `CHAR(3)` | Bank Country/Region Key |
| `Bank` |  | |  |  | `CHAR(15)` | Bank Key |
| `BankAccountNumber` |  | |  |  | `CHAR(40)` | Bank Account Number |
| `BankAccountCurrency` |  | |  |  | `CUKY(5)` | Currency Key |
| `CompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `ProfitCenter` |  | |  |  | `CHAR(10)` | Profit Center |
| `BusinessArea` |  | |  |  | `CHAR(4)` | Business Area |
| `Segment` |  | |  |  | `CHAR(10)` | Segment for Segmental Reporting |
| `BankAccountType` |  | |  |  | `CHAR(10)` | Bank Account Type ID |
| `LastChangeDate` |  | |  | `case when LastChangeDate is not null and BankAccountRevision <> '0000' then LastChangeDate else CreationDate end` | `DATS(8)` | Bank Account Created On |
| `LastChangedByUser` |  | |  | `case when LastChangedByUser is not null and BankAccountRevision <> '0001' and BankAccountRevision <> '0000' then LastChangedByUser else CreatedByUser end` | `CHAR(12)` | Created By |
| `BankAccountRevActivatedByUser` |  | |  |  | `CHAR(12)` | Bank Account: Activated By |
| `BankAccountURL` |  | |  | `cast( ' ' as fclm_bam_acc_url)` | `CHAR(1333)` | Bank Account URL |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBANKACCREVEMAIL'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Email Template for Bank Account Revision'
@ObjectModel.usageType.dataClass: #MASTER
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.serviceQuality: #C
@AccessControl.personalData.blocking:#REQUIRED
@Metadata.ignorePropagatedAnnotations:true
@VDM.viewType: #COMPOSITE
@ClientHandling: {
    algorithm: #SESSION_VARIABLE,
    type: #INHERITED
}
@ObjectModel.supportedCapabilities: [ #SQL_DATA_SOURCE,
                                      #CDS_MODELING_DATA_SOURCE,
                                      #CDS_MODELING_ASSOCIATION_TARGET ]
define view I_BankAcctRevEmailTemplate
  as select from I_BankAccountWithRevision
{
  key BankAccountInternalID,
  key BankAccountRevision,
  BankCountry,
  Bank,
  BankAccountNumber,
  BankAccountCurrency,
  CompanyCode,
  ProfitCenter,
  BusinessArea,
  Segment,
  BankAccountType,
  case
      when LastChangeDate is not null and BankAccountRevision <> '0000' then LastChangeDate
      else  CreationDate end     as LastChangeDate,
  case when  LastChangedByUser is not null and BankAccountRevision <> '0001' and  BankAccountRevision <> '0000' then LastChangedByUser
       else  CreatedByUser end   as LastChangedByUser,
  BankAccountRevActivatedByUser,

  cast( ' ' as fclm_bam_acc_url) as BankAccountURL
}
```
