---
name: I_CN_BANKRECNCLNMATCHTYPE
description: "CN Bankrecnclnmatchtype"
app_component: FI-LOC-EPI-CN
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
  - FI-LOC-EPI
  - interface-view
  - bank
  - component:FI-LOC-EPI-CN
  - lob:Finance
  - bo:Bank
---
# I_CN_BANKRECNCLNMATCHTYPE

**CN Bankrecnclnmatchtype**

| Property | Value |
|---|---|
| App Component | `FI-LOC-EPI-CN` |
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
| `BankReconciliationMatchType` | ✓ | |  | `cast(left(domvalue_l,1) as epic_brs_matched_indicator preserving type )` | `CHAR(1)` | Matched Indicator |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CN_BankRecnclnMatchTypeText` | [0..*] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ICNRECNCLNMTCH'
@AbapCatalog.compiler.compareFilter:true
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #NOT_REQUIRED
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.representativeKey: 'BankReconciliationMatchType'
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #META
@ObjectModel.supportedCapabilities: [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, #UI_PROVIDER_PROJECTION_SOURCE ]
@EndUserText.label: 'CN Bank Reconciliation Match Type'
@Metadata.ignorePropagatedAnnotations:true
/*+[hideWarning] { "IDS" : [ "KEY_CHECK" ]  } */
define view I_CN_BankRecnclnMatchType
  as select from dd07l
  association [0..*] to I_CN_BankRecnclnMatchTypeText as _Text on $projection.BankReconciliationMatchType = _Text.BankReconciliationMatchType
{
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CN_BankRecnclnMatchTypeText',
                     element: 'BankReconciliationMatchType' },
          useAsTemplate: true
        }]
      @ObjectModel.text.association: '_Text'
  key cast(left(domvalue_l,1) as epic_brs_matched_indicator preserving type ) as BankReconciliationMatchType,
      _Text
}
where
      dd07l.domname  = 'EPIC_BRS_MATCHED_INDICATOR'
  and dd07l.as4local = 'A';
```
