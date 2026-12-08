---
name: I_CN_PAYTREQNSTRATEGYSTATUST
description: "CN Paytreqnstrategystatust"
app_component: FI-LOC-CM-CN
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
  - FI-LOC-CM
  - interface-view
  - status
  - component:FI-LOC-CM-CN
  - lob:Finance
---
# I_CN_PAYTREQNSTRATEGYSTATUST

**CN Paytreqnstrategystatust**

| Property | Value |
|---|---|
| App Component | `FI-LOC-CM-CN` |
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
| `PaymentReqnStrategyStatus` | ✓ | |  | `cast( substring( domvalue_l, 1, 2 ) as payreqn_stgy_status preserving type)` | `CHAR(2)` | Status of Payment Requisition Strategy |
| `Language` | ✓ | |  | `cast ( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `DomainValue` |  | |  | `domvalue_l` | `CHAR(10)` | Values for Domains: Single Value/Lower Limit |
| `PaymentReqnStrategyStatusName` |  | |  | `cast( ddtext as payreqn_stgy_status_name preserving type )` | `CHAR(60)` | Payment Requisition Strategy Status Name |
| `_Language` | | ✓ | | | | |
| `_StrategyStatus` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ICNREQNSTGYSTST'
@ObjectModel.dataCategory:#TEXT
@Metadata.ignorePropagatedAnnotations: true
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@VDM.viewType:#BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@ObjectModel.representativeKey: 'PaymentReqnStrategyStatus'
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass:  #META
@ClientHandling.algorithm: #SESSION_VARIABLE
@Search.searchable: true
@EndUserText.label: 'PaymentRequisitionStrategy Status - Text'
@ObjectModel.modelingPattern: #LANGUAGE_DEPENDENT_TEXT
@ObjectModel.supportedCapabilities: [#LANGUAGE_DEPENDENT_TEXT,
                                     #CDS_MODELING_DATA_SOURCE, 
                                     #EXTRACTION_DATA_SOURCE, 
                                     #SQL_DATA_SOURCE,
                                     #SEARCHABLE_ENTITY]
/*+[hideWarning] { "IDS" : [ "KEY_CHECK", "CALCULATED_FIELD_CHECK" ] }*/
define view I_CN_PaytReqnStrategyStatusT as select from dd07t
  association to parent I_CN_PaytReqnStrategyStatusVH as _StrategyStatus
    on $projection.PaymentReqnStrategyStatus = _StrategyStatus.PaymentReqnStrategyStatus
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  //dd07t
  @ObjectModel.foreignKey.association: '_StrategyStatus'
  @ObjectModel.text.element: ['PaymentReqnStrategyStatusName']
  @Consumption.valueHelpDefinition: [{ entity: {name: 'I_CN_PaytReqnStrategyStatusVH',
                                           element: 'PaymentReqnStrategyStatus'}, useAsTemplate: true }]
  key cast( substring( domvalue_l, 1, 2 ) as payreqn_stgy_status preserving type)   as PaymentReqnStrategyStatus,
  @ObjectModel.foreignKey.association: '_Language'
  @Semantics.language: true  
  key cast ( ddlanguage as spras preserving type )    as Language,
  @Analytics.hidden: true
  @Consumption.hidden: true
  dd07t.domvalue_l as DomainValue,  
  @Semantics.text: true
  @Search.defaultSearchElement: true
  cast( ddtext as payreqn_stgy_status_name preserving type  )     as PaymentReqnStrategyStatusName,
  
  _Language,
  _StrategyStatus
}
where domname = 'PAYREQN_STGY_STATUS'
and as4local = 'A'
and dd07t.as4vers  = '0000';
```
