---
name: I_TAXJURISDICTIONTEXT
description: "Taxjurisdictiontext"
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
  - text-view
  - tax
  - text
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_TAXJURISDICTIONTEXT

**Taxjurisdictiontext**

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
| `TaxJurisdictionCalcProcedure` | ✓ | |  | `kalsm` | `CHAR(6)` | Costing Sheet |
| `TaxJurisdiction` | ✓ | |  | `cast( txjcd as fis_txjcd )` | `CHAR(15)` | Tax Jurisdiction |
| `Language` | ✓ | |  | `spras` | `LANG(1)` | Language Key |
| `TaxJurisdictionName` |  | |  | `text1` | `CHAR(50)` | Description |
| `_Language` | | ✓ | | | | |
| `_TaxJurisCalcProcedure` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |
| `_TaxJurisCalcProcedure` | `I_TaxJurisCalcProcedure` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Tax Jurisdiction - Text'
@VDM.viewType: #BASIC
@ObjectModel.dataCategory: #TEXT
@Analytics.technicalName: 'IFITAXJURIT'
@Analytics: { dataExtraction.enabled: true  }
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Metadata.ignorePropagatedAnnotations:true

@ObjectModel.representativeKey: 'TaxJurisdiction'
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #CUSTOMIZING
@ObjectModel.modelingPattern: #LANGUAGE_DEPENDENT_TEXT
@ObjectModel.supportedCapabilities: [#LANGUAGE_DEPENDENT_TEXT, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, #CDS_MODELING_ASSOCIATION_TARGET, #EXTRACTION_DATA_SOURCE]

/* start suppress warning key_check */
define view entity I_TaxJurisdictionText
/* end suppress warning key_check */
  as select from ttxjt

  association [0..1] to I_Language              as _Language              on $projection.Language = _Language.Language

  association [0..1] to I_TaxJurisCalcProcedure as _TaxJurisCalcProcedure on $projection.TaxJurisdictionCalcProcedure = _TaxJurisCalcProcedure.TaxJurisdictionCalcProcedure


{
      @ObjectModel.foreignKey.association: '_TaxJurisCalcProcedure' //Inserted by VDM CDS Suite Plugin
  key kalsm                      as TaxJurisdictionCalcProcedure,

  key cast( txjcd as fis_txjcd ) as TaxJurisdiction,

      @Semantics.language
      @ObjectModel.foreignKey.association: '_Language'
/* start suppress warning shlporigin_not_inherited */
  key spras                      as Language,
/* end suppress warning shlporigin_not_inherited */
      @Semantics.text
      text1                      as TaxJurisdictionName,

      _TaxJurisCalcProcedure,
      _Language
};
```
