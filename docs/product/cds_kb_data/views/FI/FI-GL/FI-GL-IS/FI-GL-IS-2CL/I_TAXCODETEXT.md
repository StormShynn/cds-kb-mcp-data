---
name: I_TAXCODETEXT
description: "Taxcodetext"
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
# I_TAXCODETEXT

**Taxcodetext**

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
| `TaxCalculationProcedure` | ✓ | |  | `kalsm` | `CHAR(6)` | Procedure (Pricing, Output Control, Acct. Det., Costing,...) |
| `TaxCode` | ✓ | |  | `cast(mwskz as fis_mwskz preserving type)` | `CHAR(2)` | Tax on Sales/Purchases Code |
| `Language` | ✓ | |  | `spras` | `LANG(1)` | Language Key |
| `TaxCodeName` |  | |  | `cast(text1 as fis_mwskz_name preserving type)` | `CHAR(50)` | Tax Code Name |
| `_Language` | | ✓ | | | | |
| `_TaxCalculationProcedure` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |
| `_TaxCalculationProcedure` | `I_TaxCalculationProcedure` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Tax Code - Text'
@VDM.viewType: #BASIC
 
@ObjectModel.dataCategory: #TEXT
@Analytics.technicalName: 'IFITAXCODET'
@Analytics: { dataExtraction.enabled: true }
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Metadata.ignorePropagatedAnnotations: true

@ObjectModel.representativeKey: 'TaxCode'
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #CUSTOMIZING
@ObjectModel.modelingPattern: #LANGUAGE_DEPENDENT_TEXT
@ObjectModel.supportedCapabilities: [#LANGUAGE_DEPENDENT_TEXT, 
                                     #SQL_DATA_SOURCE, 
                                     #CDS_MODELING_DATA_SOURCE, 
                                     #CDS_MODELING_ASSOCIATION_TARGET,
                                     #EXTRACTION_DATA_SOURCE]

@Search.searchable: true

define view entity I_TaxCodeText
  as select from t007s
  association [0..1] to I_Language                as _Language                on $projection.Language = _Language.Language
  association [0..1] to I_TaxCalculationProcedure as _TaxCalculationProcedure on $projection.TaxCalculationProcedure = _TaxCalculationProcedure.TaxCalculationProcedure

{

/* start suppress warning shlporigin_not_inherited */
      @ObjectModel.foreignKey.association: '_TaxCalculationProcedure' //Inserted by VDM CDS Suite Plugin
  key kalsm                         as TaxCalculationProcedure,
/* end suppress warning shlporigin_not_inherited */

  key cast(mwskz as fis_mwskz preserving type)      as TaxCode,

/* start suppress warning shlporigin_not_inherited */
      @Semantics.language
      @ObjectModel.foreignKey.association: '_Language'
  key spras                         as Language,
/* end suppress warning shlporigin_not_inherited */

      @Semantics.text
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @Search.ranking: #LOW
      cast(text1 as fis_mwskz_name preserving type) as TaxCodeName,
      _TaxCalculationProcedure,
      _Language
};
```
