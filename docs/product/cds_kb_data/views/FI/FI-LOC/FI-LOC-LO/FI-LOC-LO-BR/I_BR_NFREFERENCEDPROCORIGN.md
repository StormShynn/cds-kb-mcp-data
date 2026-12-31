---
name: I_BR_NFREFERENCEDPROCORIGN
description: "BR Nfreferencedprocorign"
semantic_vi: "View I_BR_NFREFERENCEDPROCORIGN hiển thị dữ liệu kinh doanh liên quan đến nguồn gốc của các quy trình tham chiếu trong hệ thống BR, có ích khi phân tích hoặc khắc phục các luồng quy trình trong thành phần FI-LOC-LO-BR."
keywords:
  - "br system"
  - "fi-loc-lo-br"
  - "referenced process"
  - "origin"
  - "process flow"
  - "fi"
  - "finance"
  - "sap"
  - "cds view"
  - "đơn vị kinh doanh"
  - "quy trình kinh doanh"
semantic_en: "The I_BR_NFREFERENCEDPROCORIGN view exposes business data related to the origin of referenced processes in the BR system, which is useful when analyzing or troubleshooting process flows in the FI-LOC-LO-BR component."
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
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFREFERENCEDPROCORIGN

**BR Nfreferencedprocorign**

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
| `BR_NFReferencedProcessOrigin` | ✓ | |  | `cast ( substring( domvalue_l, 1, 1 ) as logbr_processorigin preserving type )` | `CHAR(1)` | Process Origin |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BR_NFReferencedProcOrignText` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Brazil NF Referenced Process Origin'
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRNFRPROCORIG'
@ObjectModel.representativeKey: 'BR_NFReferencedProcessOrigin'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.compositionRoot:true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true 
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true

/*+[hideWarning] { "IDS" : [ "CALCULATED_FIELD_CHECK", "KEY_CHECK" ]  } */
define view I_BR_NFReferencedProcOrign as select from dd07l
  association [0..*] to I_BR_NFReferencedProcOrignText as _Text on $projection.BR_NFReferencedProcessOrigin = _Text.BR_NFReferencedProcessOrigin
{
  @ObjectModel.text.association: '_Text'
  key cast ( substring( domvalue_l, 1, 1 ) as logbr_processorigin preserving type ) as BR_NFReferencedProcessOrigin,  
  @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
  _Text
}
where domname = 'J_1BNF_PROC_ORIGIN'
  and as4local = 'A'
```
