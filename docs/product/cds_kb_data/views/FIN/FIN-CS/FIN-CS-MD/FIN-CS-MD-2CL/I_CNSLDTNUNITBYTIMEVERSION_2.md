---
name: I_CNSLDTNUNITBYTIMEVERSION_2
description: "Cnsldtnunitbytimeversion 2"
app_component: FIN-CS-MD-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: yes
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
# I_CNSLDTNUNITBYTIMEVERSION_2

**Cnsldtnunitbytimeversion 2**

| Property | Value |
|---|---|
| App Component | `FIN-CS-MD-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | Yes — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `ConsolidationUnit` | ✓ | | `_UnitByTimeVersion` | `ConsolidationUnit` | `CHAR(18)` | Consolidation Unit |
| `ConsolidationVersion` | ✓ | | `_UnitByTimeVersion` | `ConsolidationVersion` | `CHAR(3)` | Consolidation Version |
| `FromFiscalYearPeriod` | ✓ | | `_UnitByTimeVersion` | `FromFiscalYearPeriod` | `NUMC(7)` | From Fiscal Year Period |
| `ToFiscalYearPeriod` |  | |  |  | `NUMC(7)` | To Fiscal Year Period |
| `ConsolidationUnitIsPartnerOnly` |  | |  |  | `CHAR(1)` | Consolidation Unit is Partner Unit Only |
| `CnsldtnCrcyTranslationMethod` |  | |  |  | `CHAR(5)` | Currency Translation Method |
| `CnsldtnTaxRate` |  | |  |  | `DEC(7)` | Tax Rate in Consolidation |
| `FiscalYearVariant` |  | |  |  | `CHAR(2)` | Deviating Fiscal Year Variant |
| `CnsldtnUnivJournalIntegType` |  | |  |  | `CHAR(1)` | Universal Journal Integration |
| `CnsldtnGroupCrcyIsLeadingCrcy` |  | |  |  | `CHAR(1)` | Group Currency is Leading Currency |
| `CnsldtnUnitLocalCrcySource` |  | |  |  | `CHAR(1)` | Source for Local Currency Key Figure |
| `CnsldtnUnitGroupCrcySource` |  | |  |  | `CHAR(1)` | Source for Group Currency Key Figure |
| `CnsldtnUploadMethod` |  | |  |  | `CHAR(5)` | Upload Method |
| `CnsldtnUnitDataCollection` |  | | `_UnitByTimeVersion` | `CnsldtnUnitDataCollection` | `CHAR(30)` | Data Collection Selection Attribute |
| `ConsolidationUnitPartner` |  | | `_UnitByTimeVersion` | `ConsolidationUnitPartner` | `CHAR(30)` | Partner Selection Attribute |
| `ConsolidationUnitPostingRule` |  | | `_UnitByTimeVersion` | `ConsolidationUnitPostingRule` | `CHAR(30)` | Posting Rule Selection Attribute |
| `ConsolidationUnitValidation` |  | | `_UnitByTimeVersion` | `ConsolidationUnitValidation` | `CHAR(30)` | Validation Selection Attribute |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Extension` | `E_CnsldtnUnitByTimeVersion` | [1..1] |

## Source Code

```abap
@Analytics: {
  internalName: #LOCAL,
  dataExtraction.enabled: true,
  technicalName: 'ICSCONSUNITATVD2'
}
@AccessControl.authorizationCheck: #MANDATORY
@Metadata:{
  ignorePropagatedAnnotations: true,
  allowExtensions: true
}
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #L},
  representativeKey: 'ConsolidationUnit',
  modelingPattern: #ANALYTICAL_DIMENSION,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #ANALYTICAL_DIMENSION ],
  sapObjectNodeType.name: 'ConsolidationUnitByTimeVersion'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Consolidation Unit by Time and Version'

define view entity I_CnsldtnUnitByTimeVersion_2
  as select from P_CnsldtnUnitByTimeVersion_2 as _UnitByTimeVersion

  //do not expose this association in the projection list of the view
  association [1..1] to E_CnsldtnUnitByTimeVersion as _Extension on  _UnitByTimeVersion.ConsolidationUnit           = _Extension.ConsolidationUnit
                                                                 and _UnitByTimeVersion.CnsldtnUnitAttributeVersion = _Extension.CnsldtnUnitAttributeVersion
                                                                 and _UnitByTimeVersion.FromFiscalYearPeriod        = _Extension.FromFiscalYearPeriod
{
       @ObjectModel: {
        sapObjectNodeTypeReference: 'ConsolidationUnit' }
       @Consumption.valueHelpDefinition: [{ entity:{
           name: 'I_CnsldtnUnitVH',
           element: 'ConsolidationUnit' } }]
  key  _UnitByTimeVersion.ConsolidationUnit,

       @ObjectModel: {
        foreignKey.association: '_CnsldtnVersion',
        sapObjectNodeTypeReference: 'ConsolidationVersion' }
       @Consumption.valueHelpDefinition: [{ entity:{
           name: 'I_CnsldtnVersionVH',
           element: 'ConsolidationVersion' } }]
  key  _UnitByTimeVersion.ConsolidationVersion,

       @Semantics.fiscal.yearPeriod: true
  key  _UnitByTimeVersion.FromFiscalYearPeriod,

       @Semantics.fiscal.yearPeriod: true
       ToFiscalYearPeriod,

       ConsolidationUnitIsPartnerOnly,

       @ObjectModel: { sapObjectNodeTypeReference: 'CnsldtnCrcyTranslationMethod' }
       @Consumption.valueHelpDefinition: [{ entity:{
           name: 'I_CnsldtnCrcyTrnsltnMethodVH',
           element: 'CnsldtnCrcyTranslationMethod' } }]
       CnsldtnCrcyTranslationMethod,

       //@ObjectModel: { sapObjectNodeTypeReference: '' }
       CnsldtnTaxRate,

       @Consumption.valueHelpDefinition: [{ entity:{
           name: 'I_FiscalYearVariantStdVH',
           element: 'FiscalYearVariant' } }]
       FiscalYearVariant,

       CnsldtnUnivJournalIntegType,

       CnsldtnGroupCrcyIsLeadingCrcy,

       CnsldtnUnitLocalCrcySource,

       CnsldtnUnitGroupCrcySource,

       CnsldtnUploadMethod,

       @ObjectModel:{
        foreignKey.association: '_CnsldtnUnitDataColl',
        sapObjectNodeTypeReference: 'CnsldtnUnitDataCollection' }
       @Consumption.valueHelpDefinition: [{
         entity: {
           name: 'I_CnsldtnUnitDataCollVH',
           element: 'CnsldtnUnitDataCollection'
         }
       }]
       _UnitByTimeVersion.CnsldtnUnitDataCollection,

       @ObjectModel:{
        sapObjectNodeTypeReference: 'ConsolidationUnitPartner' ,
        foreignKey.association: '_CnsldtnUnitPartner' }
       @Consumption.valueHelpDefinition: [{
         entity: {
           name: 'I_CnsldtnUnitPartnerVH',
           element: 'ConsolidationUnitPartner'
         }
       }]
       _UnitByTimeVersion.ConsolidationUnitPartner,

       @ObjectModel:{
        sapObjectNodeTypeReference: 'ConsolidationUnitPostingRule',
        foreignKey.association: '_CnsldtnUnitPostingRule' }
       @Consumption.valueHelpDefinition: [{
         entity: {
           name: 'I_CnsldtnUnitPostingRuleVH',
           element: 'ConsolidationUnitPostingRule'
         }
       }]
       _UnitByTimeVersion.ConsolidationUnitPostingRule,

       @ObjectModel: {
        sapObjectNodeTypeReference: 'ConsolidationUnitValidation' ,
        foreignKey.association: '_CnsldtnUnitValidation' }
       @Consumption.valueHelpDefinition: [{
         entity: {
           name: 'I_CnsldtnUnitValidationVH',
           element: 'ConsolidationUnitValidation'
         }
       }]
       _UnitByTimeVersion.ConsolidationUnitValidation,


       _UnitByTimeVersion._CnsldtnVersion,
       _UnitByTimeVersion._CnsldtnUnitDataColl,
       _UnitByTimeVersion._CnsldtnUnitPartner,
       _UnitByTimeVersion._CnsldtnUnitPostingRule,
       _UnitByTimeVersion._CnsldtnUnitValidation
}
```
