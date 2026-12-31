---
name: I_BR_NFEITEMRULE
description: "BR Nfeitemrule"
semantic_vi: "View I_BR_NFEITEMRULE hiển thị các quy tắc kinh doanh cho loại mặt hàng NFe, được sử dụng để xác định hành vi mặt hàng tại mức độ chi tiết trong tuân thủ thuế Brazil."
keywords:
  - "brasil"
  - "nfe"
  - "tax compliance"
  - "item type"
  - "brazilian tax"
  - "đối tượng thuế brazil"
  - "quy tắc kinh doanh"
  - "mặt hàng nfe"
  - "hành vi mặt hàng"
  - "tuân thủ thuế"
semantic_en: "The BR Nfeitemrule view exposes business rules for NFe item types, used to determine item-level behavior in Brazilian tax compliance."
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
  - item-level
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFEITEMRULE

**BR Nfeitemrule**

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
| `BR_NFItemType` | ✓ | |  | `itmtyp` | `CHAR(2)` | Nota Fiscal Item Type |
| `BR_NFeIsDefaultItemType` |  | |  | `defaulttyp` | `CHAR(1)` | Default Item Type for Nota Fiscal |
| `BR_NFeICMSStatisticCode` |  | |  | `icmsstat` | `CHAR(1)` | ICMS Statistic Flag for Nota Fiscal Tax Items |
| `BR_NFeIPIStatisticCode` |  | |  | `ipistat` | `CHAR(1)` | IPI Statistic Flag for Nota Fiscal Tax Items |
| `BR_NFeIsCheckGoodIssue` |  | |  | `checkgrgi` | `CHAR(1)` | Check Goods Issue/Goods Receipt |
| `BR_NFeIsUniqueItemType` |  | |  | `uniqueiv` | `CHAR(1)` | Unique Item Types for All Nota Fiscal Items |
| `BR_NFeIsCheckPerformReference` |  | |  | `norefiv` | `CHAR(1)` | Perform Reference Check for Unique Items |
| `BR_NfeIsIgnoredRefInInvtryMgmt` |  | |  | `ignoreim` | `CHAR(1)` | Ignore Reference in Inventory Management |
| `BR_NFeChkRefBsdOnDirectionCode` |  | |  | `checkdir` | `CHAR(1)` | Check Reference Based on Direction |
| `BR_NFeIsUnqItmForInvtryMgmt` |  | |  | `uniqueim` | `CHAR(1)` | Unique Item for Inventory Management |
| `BR_NFeIsRefMaterialRequired` |  | |  | `refmd` | `CHAR(1)` | Reference Material Document Required |
| `BR_NFeIsObsvnFieldRequired` |  | |  | `observat` | `CHAR(1)` | Check for Observations |
| `BR_NFeIsICMSBaseStoredOthBase` |  | |  | `excothbasicms` | `CHAR(1)` | ICMS Base Stored in Excluded or Other Base |
| `BR_NFeIsIPIBaseStoredOthBase` |  | |  | `excothbasipi` | `CHAR(1)` | IPI Base Stored in Excluded or Other Base |
| `BR_NFeIsAllTxStoredOthBase` |  | |  | `othbas` | `CHAR(1)` | ICMS Base Stored in Excluded or Other Base |
| `BR_NFeIsTaxBaseAmountIgnored` |  | |  | `ignoretotal` | `CHAR(1)` | Ignore Total |
| `BR_NFeIsSkipItemInReporting` |  | |  | `skip` | `CHAR(1)` | Skip Item |
| `BR_NFeIsTxCodeFrmPrecdgDocUsed` |  | |  | `redmwskz` | `CHAR(1)` | Redetermination of Tax Code in SD |
| `BR_NFeMainItemInvtryMgmtCode` |  | |  | `mainitem1` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt2Code` |  | |  | `mainitem2` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt3Code` |  | |  | `mainitem3` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt4Code` |  | |  | `mainitem4` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt5Code` |  | |  | `mainitem5` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt6Code` |  | |  | `mainitem6` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt7Code` |  | |  | `mainitem7` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt8Code` |  | |  | `mainitem8` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt9Code` |  | |  | `mainitem9` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeMainItemInvtryMgmt10Code` |  | |  | `mainitem10` | `CHAR(2)` | Main record type for mixed case in inventory management |
| `BR_NFeIsItmTypeUsdForTransfers` |  | |  | `transfer` | `CHAR(1)` | Item Type for Transfers |
| `BR_NFeIsThirdPtyShipmentItems` |  | |  | `trdparty` | `CHAR(1)` | Third-Party Shipment Item from Supplier |
| `BR_NFeTextNumber` |  | |  | `textmod1` | `NUMC(3)` | Number of the Report Text |
| `BR_NFeText2Number` |  | |  | `textmod2` | `NUMC(3)` | Number of the Report Text |
| `BR_NFeHasToClearReference` |  | |  | `clearref1` | `CHAR(1)` | Clear Reference in Modelos 1 and 2 |
| `BR_NFeHasToClearReference2` |  | |  | `clearref2` | `CHAR(1)` | Clear Reference in Modelos 1 and 2 |
| `_BR_NFeTextNumber` | | ✓ | | | | |
| `_BR_NFeTextNumber2` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_NFeTextNumber` | `I_BR_NFeModText` | [0..*] |
| `_BR_NFeTextNumber2` | `I_BR_NFeModText` | [0..*] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRNFEITEMRULE'
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Brazil Nota Fiscal Item Type Rules'
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #ORGANIZATIONAL
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]

define view I_BR_NFeItemRule
  as select from j_1bnfitmrule
  association[0..*] to I_BR_NFeModText as _BR_NFeTextNumber on _BR_NFeTextNumber.BR_NFeTextNumber = $projection.BR_NFeTextNumber
  association[0..*] to I_BR_NFeModText as _BR_NFeTextNumber2 on _BR_NFeTextNumber2.BR_NFeTextNumber = $projection.BR_NFeText2Number
{
  key   itmtyp        as BR_NFItemType,
        defaulttyp    as BR_NFeIsDefaultItemType,
        icmsstat      as BR_NFeICMSStatisticCode,
        ipistat       as BR_NFeIPIStatisticCode,
        checkgrgi     as BR_NFeIsCheckGoodIssue,
        uniqueiv      as BR_NFeIsUniqueItemType,
        norefiv       as BR_NFeIsCheckPerformReference,
        ignoreim      as BR_NfeIsIgnoredRefInInvtryMgmt,
        checkdir      as BR_NFeChkRefBsdOnDirectionCode,
        uniqueim      as BR_NFeIsUnqItmForInvtryMgmt,
        refmd         as BR_NFeIsRefMaterialRequired,
        observat      as BR_NFeIsObsvnFieldRequired,
        excothbasicms as BR_NFeIsICMSBaseStoredOthBase,
        excothbasipi  as BR_NFeIsIPIBaseStoredOthBase,
        othbas        as BR_NFeIsAllTxStoredOthBase,
        ignoretotal   as BR_NFeIsTaxBaseAmountIgnored,
        skip          as BR_NFeIsSkipItemInReporting,
        redmwskz      as BR_NFeIsTxCodeFrmPrecdgDocUsed,
        mainitem1     as BR_NFeMainItemInvtryMgmtCode,
        mainitem2     as BR_NFeMainItemInvtryMgmt2Code,
        mainitem3     as BR_NFeMainItemInvtryMgmt3Code,
        mainitem4     as BR_NFeMainItemInvtryMgmt4Code,
        mainitem5     as BR_NFeMainItemInvtryMgmt5Code,
        mainitem6     as BR_NFeMainItemInvtryMgmt6Code,
        mainitem7     as BR_NFeMainItemInvtryMgmt7Code,
        mainitem8     as BR_NFeMainItemInvtryMgmt8Code,
        mainitem9     as BR_NFeMainItemInvtryMgmt9Code,
        mainitem10    as BR_NFeMainItemInvtryMgmt10Code,
        transfer      as BR_NFeIsItmTypeUsdForTransfers,
        trdparty      as BR_NFeIsThirdPtyShipmentItems,
        textmod1      as BR_NFeTextNumber,
        textmod2      as BR_NFeText2Number,
        clearref1     as BR_NFeHasToClearReference,
        clearref2     as BR_NFeHasToClearReference2,
        _BR_NFeTextNumber,
        _BR_NFeTextNumber2
}
```
