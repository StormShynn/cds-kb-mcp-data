---
name: I_CN_PAYTREQUISITIONSTATUSTEXT
description: "CN Paytrequisitionstatustext"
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
  - text-view
  - text
  - status
  - component:FI-LOC-CM-CN
  - lob:Finance
---
# I_CN_PAYTREQUISITIONSTATUSTEXT

**CN Paytrequisitionstatustext**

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
| `PaymentRequisitionStatus` | ✓ | |  | `cast ( substring( domvalue_l, 1, 2 ) as payreqn_reqn_status preserving type)` | `CHAR(2)` | Payment Requisition Status |
| `Language` | ✓ | |  | `cast ( ddlanguage as spras preserving type)` | `LANG(1)` | Language Key |
| `DomainValue` |  | |  | `domvalue_l` | `CHAR(10)` | Values for Domains: Single Value/Lower Limit |
| `PaymentRequisitionStatusName` |  | |  | `cast( ddtext as payreqn_reqn_status_name preserving type)` | `CHAR(60)` | Payment Requisition Status Name |
| `_Language` | | ✓ | | | | |
| `_RequisitionStatus` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ICNREQNSTST'
@ObjectModel.dataCategory:#TEXT
@Metadata.ignorePropagatedAnnotations: true
@AccessControl.authorizationCheck: #NOT_REQUIRED
@ClientHandling.algorithm: #SESSION_VARIABLE
@VDM.viewType:#BASIC
@Analytics.dataExtraction.enabled: true
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@ObjectModel.representativeKey: 'PaymentRequisitionStatus'
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@Search.searchable: true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@EndUserText.label: 'Payment Requisition Status - Text'
@ObjectModel.modelingPattern: #LANGUAGE_DEPENDENT_TEXT
@ObjectModel.supportedCapabilities: [#LANGUAGE_DEPENDENT_TEXT,
                                     #CDS_MODELING_DATA_SOURCE, 
                                     #EXTRACTION_DATA_SOURCE, 
                                     #SQL_DATA_SOURCE, 
                                     #SEARCHABLE_ENTITY]
/*+[hideWarning] { "IDS" : [ "KEY_CHECK", "CALCULATED_FIELD_CHECK" ] }*/
define view I_CN_PaytRequisitionStatusText 
  as select from dd07t
  association to parent I_CN_PaytRequisitionStatusVH as _RequisitionStatus
    on $projection.PaymentRequisitionStatus = _RequisitionStatus.PaymentRequisitionStatus
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  //dd07t
  @ObjectModel.foreignKey.association: '_RequisitionStatus'
  @ObjectModel.text.element: ['PaymentRequisitionStatusName']  
  key cast ( substring( domvalue_l, 1, 2 ) as payreqn_reqn_status preserving type)  as PaymentRequisitionStatus,
  @ObjectModel.foreignKey.association: '_Language'
  @Semantics.language: true  
  key cast ( ddlanguage as spras preserving type)    as Language,
  @Analytics.hidden: true
  @Consumption.hidden: true
  domvalue_l as DomainValue,
  @Search.defaultSearchElement: true
  @Search.fuzzinessThreshold: 0.8
  @Search.ranking: #LOW  
  @Semantics.text: true
  cast( ddtext as payreqn_reqn_status_name preserving type)     as PaymentRequisitionStatusName,
  
//  _Status,
  _Language,
  _RequisitionStatus
}
where domname = 'PAYREQN_REQN_STATUS'
  and as4local = 'A'
  and dd07t.as4vers  = '0000';
```
