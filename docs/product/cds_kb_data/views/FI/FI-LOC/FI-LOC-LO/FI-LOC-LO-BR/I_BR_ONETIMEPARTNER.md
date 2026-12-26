---
name: I_BR_ONETIMEPARTNER
description: "BR Onetimepartner"
semantic_vi: "CDS view BR Onetimepartner hiển thị dữ liệu đối tác kinh doanh Brazil, bao gồm số nhận dạng thuế và địa chỉ, cho việc sử dụng trong giao dịch và báo cáo tài chính."
keywords:
  - "business partner"
  - "đối tác kinh doanh"
  - "brazil"
  - "brazilian"
  - "tax identification"
  - "số nhận dạng thuế"
  - "financial transactions"
  - "giao dịch tài chính"
  - "cds view"
  - "view"
  - "fi"
  - "fi-loc"
semantic_en: "The BR Onetimepartner CDS view exposes Brazilian business partner data, including tax identification numbers and addresses, for use in financial transactions and reporting."
app_component: FI-LOC-LO-BR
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
  - partner
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_ONETIMEPARTNER

**BR Onetimepartner**

| Property | Value |
|---|---|
| App Component | `FI-LOC-LO-BR` |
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
| `BR_NotaFiscal` | ✓ | |  | `docnum` | `NUMC(10)` | Document Number |
| `BR_PartnerFunction` | ✓ | |  | `parvw` | `CHAR(2)` | Nota Fiscal Partner Function |
| `BusinessPartnerName1` |  | |  | `name1` | `CHAR(35)` | Name |
| `BusinessPartnerName2` |  | |  | `name2` | `CHAR(35)` | Name 2 |
| `BR_PartnerCNPJ` |  | |  | `stcd1` | `CHAR(16)` | Tax Number 1 |
| `BR_PartnerCPF` |  | |  | `stcd2` | `CHAR(11)` | Tax Number 2 |
| `BR_PartnerStateTaxNumberST` |  | |  | `j_1bstains` | `CHAR(18)` | State Tax Number |
| `BusinessPartnerTaxJurisdiction` |  | |  | `taxjurcode` | `CHAR(15)` | Tax Jurisdiction |
| `BusinessPartnerStreetNameOnly` |  | |  | `street` | `CHAR(60)` | Street |
| `BusinessPartnerStreetName` |  | |  | `stras` | `CHAR(35)` | Street and House Number |
| `BusinessPartnerHouseNumber` |  | |  | `house_num1` | `CHAR(10)` | House Number |
| `BPHsNmbrSuplmntTxt` |  | |  | `house_num2` | `CHAR(10)` | House number supplement |
| `BusinessPartnerDistrict` |  | |  | `city2` | `CHAR(40)` | District |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRONETIMEPART'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Brazil Nota Fiscal One Time Partner'
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@ObjectModel.usageType.dataClass: #MIXED
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #XXL
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.personalData.blocking: #NOT_REQUIRED
@AbapCatalog.preserveKey:true 
@Metadata.ignorePropagatedAnnotations: true

define view I_BR_OneTimePartner as select from j_1bnfcpd as OneTimePartner {
  key OneTimePartner.docnum     as BR_NotaFiscal,
  key OneTimePartner.parvw      as BR_PartnerFunction,
      OneTimePartner.name1      as BusinessPartnerName1,
      OneTimePartner.name2      as BusinessPartnerName2,
      OneTimePartner.stcd1      as BR_PartnerCNPJ,
      OneTimePartner.stcd2      as BR_PartnerCPF,
      OneTimePartner.j_1bstains as BR_PartnerStateTaxNumberST,
      OneTimePartner.taxjurcode as BusinessPartnerTaxJurisdiction,
      OneTimePartner.street     as BusinessPartnerStreetNameOnly,
      OneTimePartner.stras      as BusinessPartnerStreetName,
      OneTimePartner.house_num1 as BusinessPartnerHouseNumber,
      OneTimePartner.house_num2 as BPHsNmbrSuplmntTxt,
      OneTimePartner.city2      as BusinessPartnerDistrict
}
```
