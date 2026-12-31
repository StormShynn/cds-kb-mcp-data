---
name: I_CNSLDTNQUESTIONT
description: "Cnsldtnquestiont"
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
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNQUESTIONT

**Cnsldtnquestiont**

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
| `Language` | ✓ | |  | `langu` | `LANG(1)` | Language |
| `ConsolidationQuestion` | ✓ | |  | `question` | `CHAR(32)` | Question |
| `ConsolidationQuestionText` |  | |  | `text` |  |  |
| `_Language` | | ✓ | | | | |
| `_Question` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [1..1] |
| `_Question` | `I_CnsldtnQuestion` | [1..1] |

## Source Code

```abap
@Analytics: {
  dataExtraction.enabled: true
}
@AccessControl.authorizationCheck: #MANDATORY
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
    usageType: {
        dataClass: #MASTER,
        serviceQuality: #A,
        sizeCategory: #M
    },
    dataCategory: #TEXT,
    representativeKey: 'ConsolidationQuestion',
    modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
    supportedCapabilities: [ #LANGUAGE_DEPENDENT_TEXT,
                            #SQL_DATA_SOURCE,
                            #EXTRACTION_DATA_SOURCE,
                            #CDS_MODELING_DATA_SOURCE,
                            #CDS_MODELING_ASSOCIATION_TARGET ],
    sapObjectNodeType.name: 'ConsolidationQuestionText'
}
@VDM.viewType: #BASIC
@EndUserText.label: 'Consolidation Question - Text'


define view entity I_CnsldtnQuestionT
  as select from fincs_qstnt

  association [1..1] to I_Language        as _Language on $projection.Language = _Language.Language
  association [1..1] to I_CnsldtnQuestion as _Question on $projection.ConsolidationQuestion = _Question.ConsolidationQuestion

{

      @ObjectModel.foreignKey.association: '_Language'
      @Semantics.language: true
  key langu    as Language,

      @ObjectModel.foreignKey.association: '_Question'
  key question as ConsolidationQuestion,

      @Semantics.text
      text     as ConsolidationQuestionText,

      _Question,
      _Language

};
```
