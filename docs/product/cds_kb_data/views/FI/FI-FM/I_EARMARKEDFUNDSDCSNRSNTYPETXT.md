---
name: I_EARMARKEDFUNDSDCSNRSNTYPETXT
description: "Earmarkedfundsdcsnrsntypetxt"
app_component: FI-FM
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
  - FI-FM
  - interface-view
  - component:FI-FM
  - lob:Finance
---
# I_EARMARKEDFUNDSDCSNRSNTYPETXT

**Earmarkedfundsdcsnrsntypetxt**

| Property | Value |
|---|---|
| App Component | `FI-FM` |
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
| `Language` | ✓ | |  | `ddlanguage` | `LANG(1)` | Language Key |
| `EmrkdFndsDecisionReasonType` | ✓ | |  | `cast ( cast ( substring( domvalue_l, 1, 1 ) as abap.char( 1 ) ) as reasontyp preserving type )` | `CHAR(1)` | Type of Decision for Workflow |
| `DomainValue` |  | |  | `domvalue_l` | `CHAR(10)` | Values for Domains: Single Value/Lower Limit |
| `EmrkdFndsDecisionReasonTypeTxt` |  | |  | `cast ( ddtext as fmis_efd_decisionreasontypetxt preserving type )` | `CHAR(60)` | Text of the Type of a Decision Reason |
| `_Language` | | ✓ | | | | |
| `_EarmarkedFundsDcsnRsnType` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
    dataExtraction.enabled: true,
    technicalName: 'IEFDDCSNRSNTYPET'
  }
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [#LANGUAGE_DEPENDENT_TEXT,
                                     #EXTRACTION_DATA_SOURCE]
@ObjectModel: {
    usageType: {
        dataClass: #META,
        serviceQuality: #A,
        sizeCategory: #S
      },
    representativeKey: 'EmrkdFndsDecisionReasonType',
    dataCategory: #TEXT,
    modelingPattern: #LANGUAGE_DEPENDENT_TEXT
  }
@Search.searchable: true  
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@VDM.viewType: #BASIC
@EndUserText.label: 'Decision Reason Type - Text'
define view entity I_EarmarkedFundsDcsnRsnTypeTxt
  as select from dd07t
  association        to parent I_EarmarkedFundsDcsnRsnType as _EarmarkedFundsDcsnRsnType on $projection.EmrkdFndsDecisionReasonType = _EarmarkedFundsDcsnRsnType.EmrkdFndsDecisionReasonType
  association [0..1] to I_Language                         as _Language                  on $projection.Language = _Language.Language

{
      @ObjectModel.foreignKey.association: '_Language'
      @Semantics.language: true
  key ddlanguage                                                                                     as Language,
      @ObjectModel.foreignKey.association: '_EarmarkedFundsDcsnRsnType'
      @ObjectModel.text.element: ['EmrkdFndsDecisionReasonTypeTxt']
  key cast ( cast ( substring( domvalue_l, 1, 1 ) as abap.char( 1 ) ) as reasontyp preserving type ) as EmrkdFndsDecisionReasonType,
      @Consumption.hidden: true
      dd07t.domvalue_l                                                                               as DomainValue,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @Search.ranking: #HIGH
      @Semantics.text: true
      cast ( ddtext as fmis_efd_decisionreasontypetxt preserving type )                              as EmrkdFndsDecisionReasonTypeTxt,

      _EarmarkedFundsDcsnRsnType,
      _Language
}

where
      domname       = 'REASONTYP'
  and as4local      = 'A'
  and dd07t.as4vers = '0000'
```
