---
name: I_BR_NFREFERENCEDPROCESS
description: "BR Nfreferencedprocess"
semantic_vi: "View I_BR_NFREFERENCEDPROCESS hiển thị thông tin quá trình tham chiếu cho các ghi chú thuế Brazil, có thể được sử dụng để phân tích và quản lý các quy trình liên quan đến thuế."
keywords:
  - "tax note"
  - "ghi chú thuế"
  - "brazilian tax"
  - "thuế brazil"
  - "referenced process"
  - "quá trình tham chiếu"
  - "sap fi"
  - "fi-loc-lo-br"
  - "finance"
  - "tài chính"
semantic_en: "The I_BR_NFREFERENCEDPROCESS view exposes referenced process information for Brazilian tax notes, which can be used to analyze and manage tax-related processes."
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
# I_BR_NFREFERENCEDPROCESS

**BR Nfreferencedprocess**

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
| `BR_NFReferencedProcessSqncNmbr` | ✓ | |  | `counter` | `NUMC(4)` | Counter |
| `BR_NFReferencedProcIdentifier` |  | |  | `cast(NFReferencedProcess.nproc as logbr_nf_process_id)` | `CHAR(60)` | Process/Concession Act |
| `BR_NFReferencedProcessOrigin` |  | |  | `indproc` | `CHAR(1)` | Process Origin Indicator |
| `BR_NFTypeOfConcessionAct` |  | |  | `cast(NFReferencedProcess.tpato as logbr_type_concession_act preserving type )` | `CHAR(2)` | Type Of Concession Act |
| `_BR_NFReferencedProcOrign` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_NFReferencedProcOrign` | `I_BR_NFReferencedProcOrign` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRNFREFPROCESS'
@AbapCatalog.compiler.compareFilter: true
@EndUserText.label: 'Brazil Nota Fiscal Referenced Process'
@VDM.viewType: #BASIC
@ObjectModel.usageType.dataClass: #MIXED
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true 
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true

define view I_BR_NFReferencedProcess as select from j_1bnfrefproc as NFReferencedProcess 
  association[0..1] to I_BR_NFReferencedProcOrign as _BR_NFReferencedProcOrign on $projection.BR_NFReferencedProcessOrigin = _BR_NFReferencedProcOrign.BR_NFReferencedProcessOrigin
{
  key NFReferencedProcess.docnum as BR_NotaFiscal,
  key NFReferencedProcess.counter as BR_NFReferencedProcessSqncNmbr,  
  cast(NFReferencedProcess.nproc as logbr_nf_process_id) as BR_NFReferencedProcIdentifier,
  @ObjectModel.foreignKey.association: '_BR_NFReferencedProcOrign'
  NFReferencedProcess.indproc as BR_NFReferencedProcessOrigin,
  cast(NFReferencedProcess.tpato as logbr_type_concession_act preserving type ) as BR_NFTypeOfConcessionAct,
  _BR_NFReferencedProcOrign
}
```
