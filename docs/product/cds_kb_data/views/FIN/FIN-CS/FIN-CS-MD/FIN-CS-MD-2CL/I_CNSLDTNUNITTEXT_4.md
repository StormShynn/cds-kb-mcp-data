---
name: I_CNSLDTNUNITTEXT_4
description: "Cnsldtnunittext 4"
app_component: FIN-CS-MD-2CL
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
  - FIN-CS
  - FIN-CS-MD
  - interface-view
  - text
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNUNITTEXT_4

**Cnsldtnunittext 4**

| Property | Value |
|---|---|
| App Component | `FIN-CS-MD-2CL` |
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
| `Language` | ✓ | | `_fincs_bunitt` | `langu` | `LANG(1)` | Language Key |
| `ConsolidationUnit` | ✓ | |  | `cast(_fincs_bunitt.bunit as fincs_consolidationunit preserving type )` | `CHAR(18)` | Consolidation Unit |
| `ConsolidationUnitText` |  | |  | `cast(_fincs_bunitt.txtsh as fincs_consolidationunittext preserving type )` | `CHAR(15)` | Consolidation Unit Description |
| `ConsolidationUnitMdmText` |  | |  | `cast(_fincs_bunitt.txtmi as fincs_medium_text_30 preserving type )` | `CHAR(30)` | Medium Description |
| `ConsolidationUnitLongText` |  | |  | `cast(_fincs_bunitt.txtlg as fincs_consunitlongtext preserving type )` | `CHAR(60)` | Consolidation Unit Long Description |
| `_Language` | | ✓ | | | | |
| `_CnsldtnUnit` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [1..1] |
| `_CnsldtnUnit` | `I_CnsldtnUnit_4` | [1..1] |

## Source Code

```abap
@Analytics:{
  dataExtraction.enabled: true,
  technicalName: 'ICSCONSUNITT4'
}
@AccessControl.authorizationCheck: #CHECK
@Metadata:{
  ignorePropagatedAnnotations: true
}
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #S},
  representativeKey: 'ConsolidationUnit',
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #LANGUAGE_DEPENDENT_TEXT ],
  sapObjectNodeType.name: 'ConsolidationUnitText'                        
}
@Search.searchable: true
@VDM.viewType: #BASIC
@EndUserText.label: 'Consolidation Unit - Text'

define view entity I_CnsldtnUnitText_4
  as select from fincs_bunitt as _fincs_bunitt

  association [1..1] to I_Language      as _Language    on $projection.Language = _Language.Language

  association [1..1] to I_CnsldtnUnit_4 as _CnsldtnUnit on $projection.ConsolidationUnit = _CnsldtnUnit.ConsolidationUnit
{
      @ObjectModel.foreignKey.association: '_Language'
      @Semantics.language
  key _fincs_bunitt.langu                                                       as Language,

      @ObjectModel.foreignKey.association: '_CnsldtnUnit'
      @Search:{
        defaultSearchElement: true,
        ranking: #HIGH,
        fuzzinessThreshold: 0.8
        }
  key cast(_fincs_bunitt.bunit as fincs_consolidationunit preserving type )     as ConsolidationUnit,

      @Search:{
        ranking: #MEDIUM,
        fuzzinessThreshold: 0.8
        }
      @Semantics.text
      cast(_fincs_bunitt.txtsh as fincs_consolidationunittext preserving type ) as ConsolidationUnitText,

      @Semantics.text
      cast(_fincs_bunitt.txtmi as fincs_medium_text_30 preserving type )        as ConsolidationUnitMdmText,

      @Semantics.text
      cast(_fincs_bunitt.txtlg as fincs_consunitlongtext preserving type )      as ConsolidationUnitLongText,


      // association
      _Language, // required for value help retrieval
      _CnsldtnUnit
}
where
  dimen = 'Y1'
```
