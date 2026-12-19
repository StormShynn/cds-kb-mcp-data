---
name: I_EXTENDEDWHLDGTAXCODE
description: "Extendedwhldgtaxcode"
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
# I_EXTENDEDWHLDGTAXCODE

**Extendedwhldgtaxcode**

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
| `Country` | ✓ | |  | `land1` | `CHAR(3)` | Country/Region Key |
| `WithholdingTaxType` | ✓ | |  | `witht` | `CHAR(2)` | Indicator for Withholding Tax Type |
| `WithholdingTaxCode` | ✓ | |  | `wt_withcd` | `CHAR(2)` | Withholding Tax Code |
| `OfficialWhldgTaxCode` |  | |  | `qscod` | `CHAR(4)` | Official Withholding Tax Key |
| `WhldgTaxRelevantPercent` |  | |  | `qproz` | `DEC(5)` | Percentage Subject to Withholding Tax |
| `WithholdingTaxPercent` |  | |  | `qsatz` | `DEC(7)` | Withholding Tax Rate |
| `WhldgTaxCalcFormulaIsUsed` |  | |  | `xqfor` | `CHAR(1)` | Indicator: Calculate Withholding Tax According to Formula? |
| `Region` |  | |  | `regio` | `CHAR(3)` | Region (State, Province, County) |
| `ProvincialTaxCode` |  | |  | `fprcd` | `CHAR(3)` | Provincial Tax Code |
| `WithholdingTaxIncomeType` |  | |  | `qekar` | `CHAR(4)` | Income Type |
| `WithholdingTaxPostingRule` |  | |  | `wt_posin` | `CHAR(1)` | Posting Indicator |
| `WhldgTaxReferenceText` |  | |  | `withcd2` | `CHAR(16)` | Withholding Tax Key |
| `_Country` | | ✓ | | | | |
| `_CodeText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Country` | `I_Country` | [1] |
| `_CodeText` | `I_ExtendedWhldgTaxCodeText` | [1..*] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IFIEWHTAXCODE'
@EndUserText.label: 'Extended Withholding Tax Code'
@VDM.viewType: #BASIC
@Analytics: { dataCategory: #CUBE }
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.authorizationCheck: #NOT_REQUIRED
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass: #CUSTOMIZING
@AbapCatalog.preserveKey:true
@Metadata.allowExtensions:true
@AbapCatalog.compiler.compareFilter: true
@ObjectModel.supportedCapabilities: #CDS_MODELING_ASSOCIATION_TARGET
@Metadata.ignorePropagatedAnnotations:true

define view I_Extendedwhldgtaxcode
  as select from t059z

  association [1]    to I_Country                  as _Country  on  $projection.Country = _Country.Country

  association [1..*] to I_ExtendedWhldgTaxCodeText as _CodeText on  $projection.WithholdingTaxType = _CodeText.WithholdingTaxType
                                                                and $projection.WithholdingTaxCode = _CodeText.WithholdingTaxCode
                                                                and $projection.Country            = _CodeText.CountryCode

{

  key land1     as Country,
  key witht     as WithholdingTaxType,
  key wt_withcd as WithholdingTaxCode,
      qscod     as OfficialWhldgTaxCode,
      qproz     as WhldgTaxRelevantPercent,
      qsatz     as WithholdingTaxPercent,
      xqfor     as WhldgTaxCalcFormulaIsUsed,
      regio     as Region,
      fprcd     as ProvincialTaxCode,
      qekar     as WithholdingTaxIncomeType,
      wt_posin  as WithholdingTaxPostingRule,
      withcd2   as WhldgTaxReferenceText,

      _Country,
      _CodeText

}
```
