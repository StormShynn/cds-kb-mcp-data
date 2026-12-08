---
name: I_CITSTATISTICALKEYFIGURE
description: "Citstatisticalkeyfigure"
app_component: FI-LOC-CIT
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: yes
extensible_dev_ext: yes
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - FI-LOC
  - FI-LOC-CIT
  - interface-view
  - component:FI-LOC-CIT
  - lob:Finance
---
# I_CITSTATISTICALKEYFIGURE

**Citstatisticalkeyfigure**

| Property | Value |
|---|---|
| App Component | `FI-LOC-CIT` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | Yes — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | Yes — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `CITKeyFigureUUID` | ✓ | |  | `uuid` | `RAW(16)` | UUID for Corporate Income Tax Statistical Key Figure |
| `CompanyCode` |  | |  | `companycode` | `CHAR(4)` | Company Code |
| `CITStatisticalKeyFigure` | ✓ | |  | `keyfigure` | `CHAR(40)` | Statistical Key Figure for CIT |
| `CITStatisticalKeyFigureType` | ✓ | |  | `keyfiguretype` | `CHAR(1)` | Type of Statistical Key Figure for CIT |
| `UnitOfMeasure` |  | |  | `unitofmeasure` | `UNIT(3)` | Unit of Measurement of Statistical Key Figure for CIT |
| `Currency` |  | |  | `currency` | `CUKY(5)` | Currency of Statistical Key Figure for CIT |
| `CreatedByUserName` |  | |  | `cast(created_by as cruser preserving type)` | `CHAR(12)` | Created By |
| `CreationDateTime` |  | |  | `cast(created_at as creation_date_time preserving type)` | `DEC(21)` | Date and Time of Creation |
| `LastChangedByUserName` |  | |  | `cast(changed_by as last_changed_by_user preserving type)` | `CHAR(12)` | User Who Last Changed the Business Document |
| `ChangedDateTime` |  | |  | `cast(changed_at as last_changed_date_time preserving type)` | `DEC(21)` | Date and Time of Last Change |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Extension` | `E_CITStatisticalKeyFigure` | [1..1] |

## Source Code

```abap
@VDM.viewType: #BASIC
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'CIT Statistical Key Figure'
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass: #TRANSACTIONAL
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,
                                     #CDS_MODELING_DATA_SOURCE,
                                     #CDS_MODELING_ASSOCIATION_TARGET]
                                     
define view entity I_CITStatisticalKeyFigure 
  as select from ficitd_keyfigr
  
  association [1..1] to E_CITStatisticalKeyFigure as _Extension //do not expose this association in the projection list of the view
    on $projection.CITKeyFigureUUID = _Extension.CITKeyFigureUUID
    
{
  key uuid            as CITKeyFigureUUID,
      companycode     as CompanyCode,
      keyfigure       as CITStatisticalKeyFigure,
      keyfiguretype   as CITStatisticalKeyFigureType,
      unitofmeasure   as UnitOfMeasure,
      currency        as Currency,
      @Semantics.user.createdBy: true
      cast(created_by as cruser preserving type)                 as CreatedByUserName,
      @Semantics.systemDateTime.createdAt: true
      cast(created_at as creation_date_time preserving type)     as CreationDateTime,
      @Semantics.user.lastChangedBy: true
      cast(changed_by as last_changed_by_user preserving type)   as LastChangedByUserName,
      @Semantics.systemDateTime.lastChangedAt: true
      cast(changed_at as last_changed_date_time preserving type) as ChangedDateTime
}
```
