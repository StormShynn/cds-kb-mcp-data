---
name: I_TAXJURISDICTION
description: "Taxjurisdiction"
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
  - tax
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_TAXJURISDICTION

**Taxjurisdiction**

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
| `CashDiscountBaseAmtIsNetAmt` |  | |  | `xskfn` | `CHAR(1)` | Indicator: Discount base amount is the net value |
| `TaxBaseAmountIsNetAmount` |  | |  | `xmwsn` | `CHAR(1)` | Indicator: Base amount for tax is net of discount ? |
| `_Text` | | ✓ | | | | |
| `_TaxJurisCalcProcedure` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_TaxJurisdictionText` | [0..*] |
| `_TaxJurisCalcProcedure` | `I_TaxJurisCalcProcedure` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Tax Jurisdiction'
@VDM.viewType: #BASIC
@Analytics: { dataCategory: #DIMENSION, dataExtraction.enabled: true }
@Analytics.technicalName: 'IFITAXJURI'
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Metadata.ignorePropagatedAnnotations:true

@ObjectModel.representativeKey: 'TaxJurisdiction'
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #CUSTOMIZING
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@ObjectModel.supportedCapabilities: [#ANALYTICAL_DIMENSION, #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, #EXTRACTION_DATA_SOURCE ]
@ObjectModel.sapObjectNodeType.name: 'TaxJurisdiction'

/* start suppress warning key_check */
define view entity I_TaxJurisdiction
/* end suppress warning key_check */
  as select from ttxj

/* start suppress warning calculated_field_check */
  association [0..*] to I_TaxJurisdictionText   as _Text                  on  $projection.TaxJurisdictionCalcProcedure = _Text.TaxJurisdictionCalcProcedure
                                                                          and $projection.TaxJurisdiction              = _Text.TaxJurisdiction
/* end suppress warning calculated_field_check */

  association [0..1] to I_TaxJurisCalcProcedure as _TaxJurisCalcProcedure on  $projection.TaxJurisdictionCalcProcedure = _TaxJurisCalcProcedure.TaxJurisdictionCalcProcedure

{
/* start suppress warning shlporigin_not_inherited */
      @ObjectModel.foreignKey.association: '_TaxJurisCalcProcedure' //Inserted by VDM CDS Suite Plugin
//      @ObjectModel.text.association: '_Text'
  key kalsm                      as TaxJurisdictionCalcProcedure,
/* end suppress warning shlporigin_not_inherited */
      @ObjectModel.text.association: '_Text'
  key cast( txjcd as fis_txjcd ) as TaxJurisdiction,

      xskfn                      as CashDiscountBaseAmtIsNetAmt,

      xmwsn                      as TaxBaseAmountIsNetAmount,

      _TaxJurisCalcProcedure,
      _Text

};
```
