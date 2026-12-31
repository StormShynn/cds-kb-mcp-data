---
name: I_CURRENCYROLE
description: "Currencyrole"
app_component: FI-GL-GL-A-2CL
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
  - FI-GL-GL
  - interface-view
  - currency
  - component:FI-GL-GL-A-2CL
  - lob:Finance
---
# I_CURRENCYROLE

**Currencyrole**

| Property | Value |
|---|---|
| App Component | `FI-GL-GL-A-2CL` |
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
| `CurrencyRole` | ✓ | |  | `curtype` | `CHAR(2)` | Currency Type |
| `LegalCurrencyRole` |  | |  | `legal_curtype` | `CHAR(2)` | Plain Currency Type (Without Valuation Aspects) |
| `AccountingValuationView` |  | |  | `valutyp` | `NUMC(1)` | Valuation View (for Transfer Prices) |
| `AccountingValuationSubview` |  | |  | `valusubtyp` | `CHAR(2)` | Subtype of Valuation View (for Transfer Prices) |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CurrencyRoleText` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Currency Role'
@Analytics: {dataCategory: #DIMENSION, dataExtraction.enabled: true}
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IFICURRENCYROLE'
@AccessControl.authorizationCheck: #NOT_REQUIRED
@ObjectModel.representativeKey: 'CurrencyRole'
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType: {
  dataClass: #CUSTOMIZING,
  serviceQuality: #A,
  sizeCategory: #S
}
@ObjectModel.supportedCapabilities:[#CDS_MODELING_DATA_SOURCE,#CDS_MODELING_ASSOCIATION_TARGET,#EXTRACTION_DATA_SOURCE]
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@ObjectModel.sapObjectNodeType.name: 'CurrencyRole'

define view I_CurrencyRole 
as select from finsc_curtype
association [0..*] to I_CurrencyRoleText as _Text on $projection.CurrencyRole = _Text.CurrencyRole
{  
@ObjectModel.text.association: '_Text' 
     key finsc_curtype.curtype as CurrencyRole,
     finsc_curtype.legal_curtype as LegalCurrencyRole,
     finsc_curtype.valutyp as AccountingValuationView,
     finsc_curtype.valusubtyp as AccountingValuationSubview,
     
    _Text
}
      
where rldnr is initial
```
