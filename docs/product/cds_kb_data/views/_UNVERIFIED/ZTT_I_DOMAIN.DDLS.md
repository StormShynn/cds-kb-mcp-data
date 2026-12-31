---
name: ZTT_I_DOMAIN.DDLS
description: "Domain values"
software_component: SAPSCORE
release_state: unverified
clean_core_level: A
system_type: S/4HANA Cloud Public Edition
source_available: true
source_url: https://github.com/jrodriguez-rc/abap-tasks-tracker/blob/4cf4b91e60a2d456968474ddaed3d870f4d5382f/src/ztt_i_domain.ddls.asddls
semantic_en: "Domain values — CDS view based on dd07l."
semantic_vi: "Domain values — CDS view dựa trên dd07l."
keywords:
  - "domain"
  - "values"
  - "name"
  - "value"
  - "valpos"
---
# ZTT_I_DOMAIN.DDLS

**Domain values**

| Property | Value |
|---|---|
| Software Component | `SAPSCORE` |
| Release State | Unverified (auto-discovered, needs review) (Level A) |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View source file](https://github.com/jrodriguez-rc/abap-tasks-tracker/blob/4cf4b91e60a2d456968474ddaed3d870f4d5382f/src/ztt_i_domain.ddls.asddls) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `domainName` | ✓ | |  | `domname` |  |  |
| `value` | ✓ | |  | `domvalue_l` |  |  |
| `valpos` |  | |  |  |  |  |
| `_text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_text` | `ZTT_I_DOMAIN_TEXT` | [0..*] |

## Source Code

*Source: [https://github.com/jrodriguez-rc/abap-tasks-tracker/blob/4cf4b91e60a2d456968474ddaed3d870f4d5382f/src/ztt_i_domain.ddls.asddls](https://github.com/jrodriguez-rc/abap-tasks-tracker/blob/4cf4b91e60a2d456968474ddaed3d870f4d5382f/src/ztt_i_domain.ddls.asddls)*

```abap
@AbapCatalog.sqlViewName: 'ZTTI_DOMAIN'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Domain values'

@Search.searchable: true

@ObjectModel: {
    representativeKey: ['domainName','value'],
    resultSet.sizeCategory: #XS
}

define view ZTT_I_DOMAIN
    as select from dd07l
    association [0..*] to ZTT_I_DOMAIN_TEXT as _text
        on $projection.domainName = _text.domainName
       and $projection.valpos = _text.valuePosition
{
    @ObjectModel.text.association: '_text'
    @Search.defaultSearchElement: true
    @Search.ranking: #HIGH
    key domname as domainName,
    
    key domvalue_l as value,
    
    @Consumption.hidden: true
    valpos,
    
    _text
    
}
```