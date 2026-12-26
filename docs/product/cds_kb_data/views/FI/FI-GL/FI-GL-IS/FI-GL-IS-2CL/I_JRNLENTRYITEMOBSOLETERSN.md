---
name: I_JRNLENTRYITEMOBSOLETERSN
description: "Jrnlentryitemobsoletersn"
app_component: FI-GL-IS-2CL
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
  - FI-GL
  - FI-GL-IS
  - interface-view
  - item-level
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_JRNLENTRYITEMOBSOLETERSN

**Jrnlentryitemobsoletersn**

| Property | Value |
|---|---|
| App Component | `FI-GL-IS-2CL` |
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
| `JrnlEntryItemObsoleteReason` | ✓ | |  | `cast( substring( dd07l.domvalue_l, 1, 1) as fins_obsolete_item_reason preserving type )` | `CHAR(1)` | Reason why this item is obsolete |
| `DomainValue` |  | |  | `domvalue_l` | `CHAR(10)` | Values for Domains: Single Value/Lower Limit |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_JrnlEntryItemObsltRsnT` | [0..*] |

## Source Code

```abap
@AbapCatalog.entityBuffer.definitionAllowed: false
 @VDM.viewType: #BASIC
@Analytics: { dataCategory: #DIMENSION, dataExtraction.enabled: true }
@Analytics.technicalName: 'IFIJEIOBSLTR'
@Metadata.ignorePropagatedAnnotations: true 
@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Obsolete Reason of Journal Entry Item'
@ObjectModel: {representativeKey: 'JrnlEntryItemObsoleteReason', 
               sapObjectNodeType.name: 'JournalEntryItemObsoleteReason', 
               modelingPattern: #ANALYTICAL_DIMENSION,
               supportedCapabilities: [ #ANALYTICAL_DIMENSION,
                                        #CDS_MODELING_DATA_SOURCE,
                                        #CDS_MODELING_ASSOCIATION_TARGET,
                                        #SQL_DATA_SOURCE,
                                        #EXTRACTION_DATA_SOURCE,
                                        #VALUE_HELP_PROVIDER],
               usageType: { sizeCategory: #S,
                            dataClass:  #MASTER,
                            serviceQuality: #A }
               }                                        
//@Search.searchable: true // not possible if field is cast to the correct data element. View is not CONTAINS compatible

define view entity I_JrnlEntryItemObsoleteRsn as select from dd07l

association [0..*] to I_JrnlEntryItemObsltRsnT as _Text on $projection.JrnlEntryItemObsoleteReason = _Text.JrnlEntryItemObsoleteReason
{
//  @Search.defaultSearchElement: true
//  @Search.ranking: #HIGH
  @ObjectModel.text.association: '_Text'
  key  cast( substring( dd07l.domvalue_l, 1, 1) as fins_obsolete_item_reason preserving type ) as JrnlEntryItemObsoleteReason,
   @Analytics.hidden: true
   @Consumption.hidden: true      
  dd07l.domvalue_l as DomainValue,
    _Text
}
where 
  dd07l.domname = 'FINS_OBSOLETE_ITEM_REASON' and   dd07l.as4local = 'A';
```
