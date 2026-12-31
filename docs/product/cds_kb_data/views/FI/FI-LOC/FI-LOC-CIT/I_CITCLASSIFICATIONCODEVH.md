---
name: I_CITCLASSIFICATIONCODEVH
description: "Citclassificationcodevh"
app_component: FI-LOC-CIT
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: not_released
extensible_key_user: no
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
  - value-help
  - classification
  - component:FI-LOC-CIT
  - lob:Finance
---
# I_CITCLASSIFICATIONCODEVH

**Citclassificationcodevh**

| Property | Value |
|---|---|
| App Component | `FI-LOC-CIT` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Not Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `CorporateIncomeTaxHierarchy` | ✓ | |  |  | `CHAR(42)` | Hierarchy ID |
| `HierarchyNode` | ✓ | |  |  | `CHAR(50)` | Hierarchy node |
| `CITClassificationCode` | ✓ | |  |  | `CHAR(40)` | Node value |
| `ParentNode` |  | |  |  | `CHAR(50)` | Hierarchy parent node |
| `NodeType` |  | |  |  | `CHAR(1)` | Hierarchy node type |
| `CITClassificationCodeDesc` |  | |  |  | `CHAR(50)` | Hierarchy node description |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ICITCLFCODEVH'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'CIT Classification Code'
@Analytics.internalName: #LOCAL
@ClientHandling.algorithm: #SESSION_VARIABLE

@ObjectModel: {
  compositionRoot: true,
  dataCategory: #VALUE_HELP,
  representativeKey: 'CITClassificationCode',
  usageType: {
    serviceQuality: #C,
    dataClass: #META,
    sizeCategory: #S
  },
  supportedCapabilities: [#SEARCHABLE_ENTITY,
                          #VALUE_HELP_PROVIDER]
}

@Search.searchable: true
@Consumption.ranked: true

@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@VDM.viewType: #COMPOSITE

@Metadata.allowExtensions:true
@Metadata.ignorePropagatedAnnotations: true
define view I_CITClassificationCodeVH
  as select from P_CITClassificationCode
{
  key CorporateIncomeTaxHierarchy,
  key HierarchyNode,
      @Search.defaultSearchElement: true
      @ObjectModel.text.element: ['CITClassificationCodeDesc']
      @Search.ranking: #HIGH
      @Search.fuzzinessThreshold: 0.8
  key CITClassificationCode,
      ParentNode,
      NodeType,

      @Semantics.text: true
      CITClassificationCodeDesc
}
```
