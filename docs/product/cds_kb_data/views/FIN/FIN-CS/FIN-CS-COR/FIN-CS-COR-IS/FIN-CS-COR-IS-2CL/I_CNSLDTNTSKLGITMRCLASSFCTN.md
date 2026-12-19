---
name: I_CNSLDTNTSKLGITMRCLASSFCTN
description: "Cnsldtntsklgitmrclassfctn"
app_component: FIN-CS-COR-IS-2CL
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
  - FIN-CS-COR
  - interface-view
  - component:FIN-CS-COR-IS-2CL
  - lob:Other
---
# I_CNSLDTNTSKLGITMRCLASSFCTN

**Cnsldtntsklgitmrclassfctn**

| Property | Value |
|---|---|
| App Component | `FIN-CS-COR-IS-2CL` |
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
| `CnsldtnTaskLogUUID` | ✓ | |  |  | `CHAR(32)` | Consolidation Log GUID |
| `CnsldtnTaskLogItemUUID` | ✓ | |  |  | `CHAR(32)` | Consolidation Log Item GUID |
| `CnsldtnTaskLogItemType` |  | |  |  | `CHAR(2)` | Log Line Item Type |
| `ConsolidationDocumentNumber` |  | |  |  | `CHAR(10)` | Consolidation Document Number |
| `ConsolidationPostingItem` |  | |  |  | `CHAR(6)` | Six-Character General Ledger Line Item |
| `CurrencyConversionsDiffType` |  | |  |  | `NUMC(1)` | Currency Translation Indicator |
| `ConsolidationApportionment` |  | |  |  | `NUMC(1)` | Apportionment |
| `ConsolidationPostgItemAutoFlag` |  | |  |  | `CHAR(1)` | Automatic Posting Indicator |
| `ConsolidationMethod` |  | |  |  | `CHAR(5)` | Method |
| `PartnerConsolidationUnit` |  | |  |  | `CHAR(18)` | Consolidation Unit |
| `ConsolidationUnit` |  | |  |  | `CHAR(18)` | Consolidation Unit |
| `SubItemCategory` |  | |  |  | `CHAR(3)` | Subitem Category |
| `SubItem` |  | |  |  | `CHAR(10)` | Subitem |
| `CnsldtnFinancialStatementItem` |  | |  |  | `CHAR(10)` | Consolidation Financial Statement Item |
| `ConsolidationGroup` |  | |  |  | `CHAR(18)` | Consolidation Group |
| `ConsolidationCurrencySetIdn` |  | |  |  | `CHAR(34)` | Selection |
| `CnsldtnPercent` |  | |  |  | `DEC(7)` | Tax Rate in Consolidation |
| `CnsldtnJrnlEntryAmtLoclCrcy` |  | |  |  | `CUKY(5)` | Local Currency Key on Journal Entry |
| `CnsldtnJrnlEntryAmtInLoclCrcy` |  | |  |  | `CURR(23)` | Journal Entry Amount in LC |
| `CnsldtnJrnlEntryAmtGrpCrcy` |  | |  |  | `CUKY(5)` | Group Currency Key on Journal Entry |
| `CnsldtnJrnlEntryAmtInGrpCrcy` |  | |  |  | `CURR(23)` | Journal Entry Amount in GC |
| `CnsldtnJrnlEntryAmtTransCrcy` |  | |  |  | `CUKY(5)` | Transaction Currency Key on Journal Entry |
| `CnsldtnJrnlEntryAmtInTransCrcy` |  | |  |  | `CURR(23)` | Journal Entry Amount in TC |
| `CnsldtnJrnlEntryQtyBaseUnit` |  | |  |  | `UNIT(3)` | Base Unit of Measure on Journal Entry |
| `CnsldtnJrnlEntryQtyInBsUnt` |  | |  |  | `QUAN(29)` | Quantity on Journal Entry |
| `CnsldtnTriggeringAmtLoclCrcy` |  | |  |  | `CUKY(5)` | Local Currency Key on Triggering Item |
| `CnsldtnTriggeringAmtInLoclCrcy` |  | |  |  | `CURR(23)` | Triggering Amount in LC |
| `CnsldtnTriggeringAmtGrpCrcy` |  | |  |  | `CUKY(5)` | Group Currency Key on Triggering Item |
| `CnsldtnTriggeringAmtInGrpCrcy` |  | |  |  | `CURR(23)` | Triggering Amount in GC |
| `CnsldtnTriggeringAmtTransCrcy` |  | |  |  | `CUKY(5)` | Transaction Currency Key on Triggering Item |
| `CnsldtnTriggeringAmtInTC` |  | |  |  | `CURR(23)` | Triggering Amount in TC |
| `CnsldtnTriggeringQtyBaseUnit` |  | |  |  | `UNIT(3)` | Base Unit of Measure on Triggering Item |
| `CnsldtnTriggeringQtyInBsUnt` |  | |  |  | `QUAN(29)` | Quantity on Triggering Item |
| `SequenceNumber` |  | |  |  | `NUMC(3)` | Consolidation Sequence Number |
| `CnsldtnRclassfctnRecdType` |  | |  |  | `CHAR(1)` | Source/Target Indicator |
| `PartnerCostCenter` |  | |  |  | `CHAR(10)` | Partner Cost Center |
| `FinancialTransactionType` |  | |  |  | `CHAR(3)` | Financial Transaction Type |
| `SoldMaterial` |  | |  |  | `CHAR(40)` | Product Sold |
| `CustomerGroup` |  | |  |  | `CHAR(2)` | Customer Group |
| `CustomerSupplierCountry` |  | |  |  | `CHAR(3)` | Country/Region |
| `SoldProductGroup` |  | |  |  | `CHAR(9)` | Product Sold Group |
| `AssignmentReference` |  | |  |  | `CHAR(18)` | Assignment Number |
| `FinancialServicesBranch` |  | |  |  | `CHAR(10)` | Branch (Financial Services) |
| `GHGScope2CalculationMethod` |  | |  |  | `CHAR(2)` | Greenhouse Gas Scope 2 Calculation Method |
| `CashLedgerAccount` |  | |  |  | `CHAR(10)` | Cash Origin Account |
| `CnsldtnCashLedgerChartOfAccts` |  | |  |  | `CHAR(4)` | Cash Origin Chart of Accounts |
| `GHGScope2ContractualInstrument` |  | |  |  | `CHAR(5)` | Greenhouse Gas Scope 2 Contractual Instrument |
| `FinancialDataSource` |  | |  |  | `CHAR(10)` | Data Source |
| `Fund` |  | |  |  | `CHAR(10)` | Fund |
| `GHGCategory` |  | |  |  | `CHAR(10)` | Greenhouse Gas Category |
| `GHGScope` |  | |  |  | `CHAR(1)` | Greenhouse Gas Scope |
| `GrantID` |  | |  |  | `CHAR(20)` | Grant |
| `SustainabilityModeOfTransport` |  | |  |  | `CHAR(3)` | Sustainability Mode of Transport |
| `CnsldtnTskLgNode` |  | |  |  | `CHAR(32)` | Node |
| `CnsldtnTskLgParNode` |  | |  |  | `CHAR(32)` | Node |
| `FinancialServicesProductGroup` |  | |  |  | `CHAR(10)` | Product Group (Financial Services) |
| `_ConsolidationTaskLog` | | ✓ | | | | |
| `_CnsldtnCrcyCnvrsnDiffType` | | ✓ | | | | |
| `_CnsldtnApportionment` | | ✓ | | | | |
| `_CnsldtnMethod` | | ✓ | | | | |
| `_CnsldtnUnitPartner` | | ✓ | | | | |
| `_CnsldtnUnit` | | ✓ | | | | |
| `_CnsldtnSubitemCategory` | | ✓ | | | | |
| `_CnsldtnSubItem` | | ✓ | | | | |
| `_CnsldtnGroup` | | ✓ | | | | |
| `_CnsldtnJrnlEntryAmtLoclCrcy` | | ✓ | | | | |
| `_CnsldtnJrnlEntryAmtGrpCrcy` | | ✓ | | | | |
| `_CnsldtnJrnlEntryAmtTransCrcy` | | ✓ | | | | |
| `_CnsldtnJrnlEntryQtyBaseUnit` | | ✓ | | | | |
| `_CnsldtnTriggeringAmtLoclCrcy` | | ✓ | | | | |
| `_CnsldtnTriggeringAmtGrpCrcy` | | ✓ | | | | |
| `_CnsldtnTriggeringAmtTransCrcy` | | ✓ | | | | |
| `_CnsldtnTriggeringQtyBaseUnit` | | ✓ | | | | |
| `_CnsldtnFinTransType` | | ✓ | | | | |
| `_CnsldtnMaterial` | | ✓ | | | | |
| `_CnsldtnCustomerGroup` | | ✓ | | | | |
| `_CnsldtnCountry` | | ✓ | | | | |
| `_CnsldtnProductGroup` | | ✓ | | | | |
| `_CnsldtnGHGScp2CalcMethod` | | ✓ | | | | |
| `_CnsldtnCashLedgerAccount` | | ✓ | | | | |
| `_CnsldtnCashLedgerChartOfAccts` | | ✓ | | | | |
| `_CnsldtnGHGScp2CntrctlInstr` | | ✓ | | | | |
| `_CnsldtnGHGCategory` | | ✓ | | | | |
| `_CnsldtnGHGScope` | | ✓ | | | | |
| `_CnsldtnSustModeOfTransport` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_ConsolidationTaskLog` | `I_ConsolidationTaskLog` | [1..1] |
| `_CnsldtnCrcyCnvrsnDiffType` | `I_CnsldtnCrcyCnvrsnDiffType` | [0..1] |
| `_CnsldtnApportionment` | `I_CnsldtnApportionment` | [0..1] |
| `_CnsldtnMethod` | `I_CnsldtnMethod` | [0..1] |
| `_CnsldtnUnitPartner` | `I_CnsldtnUnit_4` | [0..1] |
| `_CnsldtnUnit` | `I_CnsldtnUnit_4` | [0..1] |
| `_CnsldtnSubitemCategory` | `I_CnsldtnSubitemCategory_2` | [0..1] |
| `_CnsldtnSubItem` | `I_CnsldtnSubitem_2` | [0..1] |
| `_CnsldtnGroup` | `I_CnsldtnGroup_3` | [0..1] |
| `_CnsldtnJrnlEntryAmtLoclCrcy` | `I_Currency` | [0..1] |
| `_CnsldtnJrnlEntryAmtGrpCrcy` | `I_Currency` | [0..1] |
| `_CnsldtnJrnlEntryAmtTransCrcy` | `I_Currency` | [0..1] |
| `_CnsldtnJrnlEntryQtyBaseUnit` | `I_UnitOfMeasure` | [0..1] |
| `_CnsldtnTriggeringAmtLoclCrcy` | `I_Currency` | [0..1] |
| `_CnsldtnTriggeringAmtGrpCrcy` | `I_Currency` | [0..1] |
| `_CnsldtnTriggeringAmtTransCrcy` | `I_Currency` | [0..1] |
| `_CnsldtnTriggeringQtyBaseUnit` | `I_UnitOfMeasure` | [0..1] |
| `_CnsldtnFinTransType` | `I_CnsldtnFinTransType` | [0..1] |
| `_CnsldtnMaterial` | `I_CnsldtnMaterial` | [0..1] |
| `_CnsldtnCustomerGroup` | `I_CnsldtnCustomerGroup` | [0..1] |
| `_CnsldtnCountry` | `I_CnsldtnCountry` | [0..1] |
| `_CnsldtnProductGroup` | `I_CnsldtnProductGroup` | [0..1] |
| `_CnsldtnGHGScp2CalcMethod` | `I_CnsldtnGHGScp2CalcMethod` | [0..1] |
| `_CnsldtnCashLedgerAccount` | `I_CnsldtnGLAccount_2` | [0..1] |
| `_CnsldtnCashLedgerChartOfAccts` | `I_CnsldtnGLChartOfAccounts` | [0..1] |
| `_CnsldtnGHGScp2CntrctlInstr` | `I_CnsldtnGHGScp2CntrctlInstr` | [0..1] |
| `_CnsldtnGHGCategory` | `I_CnsldtnGHGCategory` | [0..1] |
| `_CnsldtnGHGScope` | `I_CnsldtnGHGScope` | [0..1] |
| `_CnsldtnSustModeOfTransport` | `I_CnsldtnSustModeOfTransport` | [0..1] |
| `_Extension` | `E_CnsldtnTskLogItemDataProcess` | [1..1] |

## Source Code

```abap
@AccessControl: { authorizationCheck: #MANDATORY,
                  personalData.blocking: #NOT_REQUIRED }

@EndUserText.label: 'Cnsldtn Task Log Item Reclassification'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                sapObjectNodeType.name: 'CnsldtnTskLgItmRclassfctn',
                supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE,
                                         #CDS_MODELING_ASSOCIATION_TARGET,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass:      #MIXED,
                             serviceQuality: #C,
                             sizeCategory:   #XL } }

@VDM: { lifecycle.contract.type: #PUBLIC_LOCAL_API,
        viewType: #COMPOSITE }

define root view entity I_CnsldtnTskLgItmRclassfctn
  as select from I_CnsldtnTskLogItemDataProcess as item

//    inner join   I_ConsolidationTaskLog         as header on item.CnsldtnTaskLogUUID = header.CnsldtnTaskLogUUID

  association [1..1] to I_ConsolidationTaskLog       as _ConsolidationTaskLog          on $projection.CnsldtnTaskLogUUID = _ConsolidationTaskLog.CnsldtnTaskLogUUID

  association [0..1] to I_CnsldtnCrcyCnvrsnDiffType  as _CnsldtnCrcyCnvrsnDiffType     on $projection.CurrencyConversionsDiffType = _CnsldtnCrcyCnvrsnDiffType.CurrencyConversionsDiffType
  association [0..1] to I_CnsldtnApportionment       as _CnsldtnApportionment          on $projection.ConsolidationApportionment = _CnsldtnApportionment.ConsolidationApportionment
  association [0..1] to I_CnsldtnMethod              as _CnsldtnMethod                 on $projection.ConsolidationMethod = _CnsldtnMethod.ConsolidationMethod
  association [0..1] to I_CnsldtnUnit_4              as _CnsldtnUnitPartner            on $projection.PartnerConsolidationUnit = _CnsldtnUnitPartner.ConsolidationUnit
  association [0..1] to I_CnsldtnUnit_4              as _CnsldtnUnit                   on $projection.ConsolidationUnit = _CnsldtnUnit.ConsolidationUnit
  association [0..1] to I_CnsldtnSubitemCategory_2   as _CnsldtnSubitemCategory        on $projection.SubItemCategory = _CnsldtnSubitemCategory.CnsldtnSubitemCategory
  association [0..1] to I_CnsldtnSubitem_2           as _CnsldtnSubItem                on $projection.SubItemCategory = _CnsldtnSubItem.CnsldtnSubitemCategory and $projection.SubItem = _CnsldtnSubItem.CnsldtnSubitem
  association [0..1] to I_CnsldtnGroup_3             as _CnsldtnGroup                  on $projection.ConsolidationGroup = _CnsldtnGroup.ConsolidationGroup
  association [0..1] to I_Currency                   as _CnsldtnJrnlEntryAmtLoclCrcy   on $projection.CnsldtnJrnlEntryAmtLoclCrcy = _CnsldtnJrnlEntryAmtLoclCrcy.Currency
  association [0..1] to I_Currency                   as _CnsldtnJrnlEntryAmtGrpCrcy    on $projection.CnsldtnJrnlEntryAmtGrpCrcy = _CnsldtnJrnlEntryAmtGrpCrcy.Currency
  association [0..1] to I_Currency                   as _CnsldtnJrnlEntryAmtTransCrcy  on $projection.CnsldtnJrnlEntryAmtTransCrcy = _CnsldtnJrnlEntryAmtTransCrcy.Currency
  association [0..1] to I_UnitOfMeasure              as _CnsldtnJrnlEntryQtyBaseUnit   on $projection.CnsldtnJrnlEntryQtyBaseUnit = _CnsldtnJrnlEntryQtyBaseUnit.UnitOfMeasure
  association [0..1] to I_Currency                   as _CnsldtnTriggeringAmtLoclCrcy  on $projection.CnsldtnTriggeringAmtLoclCrcy = _CnsldtnTriggeringAmtLoclCrcy.Currency
  association [0..1] to I_Currency                   as _CnsldtnTriggeringAmtGrpCrcy   on $projection.CnsldtnTriggeringAmtGrpCrcy = _CnsldtnTriggeringAmtGrpCrcy.Currency
  association [0..1] to I_Currency                   as _CnsldtnTriggeringAmtTransCrcy on $projection.CnsldtnTriggeringAmtTransCrcy = _CnsldtnTriggeringAmtTransCrcy.Currency
  association [0..1] to I_UnitOfMeasure              as _CnsldtnTriggeringQtyBaseUnit  on $projection.CnsldtnTriggeringQtyBaseUnit = _CnsldtnTriggeringQtyBaseUnit.UnitOfMeasure
  association [0..1] to I_CnsldtnFinTransType        as _CnsldtnFinTransType           on $projection.FinancialTransactionType = _CnsldtnFinTransType.FinancialTransactionType
  association [0..1] to I_CnsldtnMaterial            as _CnsldtnMaterial               on $projection.SoldMaterial = _CnsldtnMaterial.Material
  association [0..1] to I_CnsldtnCustomerGroup       as _CnsldtnCustomerGroup          on $projection.CustomerGroup = _CnsldtnCustomerGroup.CustomerGroup
  association [0..1] to I_CnsldtnCountry             as _CnsldtnCountry                on $projection.CustomerSupplierCountry = _CnsldtnCountry.Country
  association [0..1] to I_CnsldtnProductGroup        as _CnsldtnProductGroup           on $projection.SoldProductGroup = _CnsldtnProductGroup.ProductGroup
  association [0..1] to I_CnsldtnGHGScp2CalcMethod   as _CnsldtnGHGScp2CalcMethod      on $projection.GHGScope2CalculationMethod = _CnsldtnGHGScp2CalcMethod.GHGScope2CalculationMethod
  association [0..1] to I_CnsldtnGLAccount_2         as _CnsldtnCashLedgerAccount      on $projection.CnsldtnCashLedgerChartOfAccts = _CnsldtnCashLedgerAccount.ChartOfAccounts and $projection.CashLedgerAccount = _CnsldtnCashLedgerAccount.GLAccount
  association [0..1] to I_CnsldtnGLChartOfAccounts   as _CnsldtnCashLedgerChartOfAccts on $projection.CnsldtnCashLedgerChartOfAccts = _CnsldtnCashLedgerChartOfAccts.ChartOfAccounts
  association [0..1] to I_CnsldtnGHGScp2CntrctlInstr as _CnsldtnGHGScp2CntrctlInstr    on $projection.GHGScope2ContractualInstrument = _CnsldtnGHGScp2CntrctlInstr.GHGScope2ContractualInstrument
  association [0..1] to I_CnsldtnGHGCategory         as _CnsldtnGHGCategory            on $projection.GHGCategory = _CnsldtnGHGCategory.GHGCategory
  association [0..1] to I_CnsldtnGHGScope            as _CnsldtnGHGScope               on $projection.GHGScope = _CnsldtnGHGScope.GHGScope
  association [0..1] to I_CnsldtnSustModeOfTransport as _CnsldtnSustModeOfTransport    on $projection.SustainabilityModeOfTransport = _CnsldtnSustModeOfTransport.SustainabilityModeOfTransport

  //do not expose this association in the projection list of the view
  association [1..1] to E_CnsldtnTskLogItemDataProcess as _Extension                   on $projection.CnsldtnTaskLogUUID = _Extension.CnsldtnTaskLogUUID and $projection.CnsldtnTaskLogItemUUID = _Extension.CnsldtnTaskLogItemUUID

{
  key item.CnsldtnTaskLogUUID,
  key item.CnsldtnTaskLogItemUUID,

//      _ConsolidationTaskLog.ConsolidationChartOfAccounts,
//      _ConsolidationTaskLog.ConsolidationVersion,

      item.CnsldtnTaskLogItemType,
      item.ConsolidationDocumentNumber,
      item.ConsolidationPostingItem,

      @ObjectModel: { foreignKey.association: '_CnsldtnCrcyCnvrsnDiffType',
                      sapObjectNodeTypeReference: 'CnsldtnCrcyConversionDiffType' }
      item.CurrencyConversionsDiffType,

      @ObjectModel: { foreignKey.association: '_CnsldtnApportionment',
                      sapObjectNodeTypeReference: 'ConsolidationApportionment' }
      item.ConsolidationApportionment,

      item.ConsolidationPostgItemAutoFlag,

      @ObjectModel: { foreignKey.association: '_CnsldtnMethod',
                      sapObjectNodeTypeReference: 'ConsolidationMethod' }
      item.ConsolidationMethod,

      @ObjectModel: { foreignKey.association: '_CnsldtnUnitPartner',
                      sapObjectNodeTypeReference: 'ConsolidationUnit' }
      item.PartnerConsolidationUnit,

      @ObjectModel: { foreignKey.association: '_CnsldtnUnit',
                      sapObjectNodeTypeReference: 'ConsolidationUnit' }
      item.ConsolidationUnit,

      @ObjectModel: { foreignKey.association: '_CnsldtnSubitemCategory',
                      sapObjectNodeTypeReference: 'ConsolidationSubitemCategory' }
      item.SubItemCategory,

      @ObjectModel.foreignKey.association: '_CnsldtnSubItem'
//      @ObjectModel.sapObjectNodeTypeReference: 'ConsolidationSubitem'
      item.SubItem,

      @ObjectModel.sapObjectNodeTypeReference: 'CnsldtnFinancialStatementItem'
      item.CnsldtnFinancialStatementItem,

      @ObjectModel: { foreignKey.association: '_CnsldtnGroup',
                      sapObjectNodeTypeReference: 'ConsolidationGroup' }
      item.ConsolidationGroup,

      item.ConsolidationCurrencySetIdn,
      item.CnsldtnPercent,

      @ObjectModel.foreignKey.association: '_CnsldtnJrnlEntryAmtLoclCrcy'
//      @ObjectModel.sapObjectNodeTypeReference: 'Currency'
      item.CnsldtnJrnlEntryAmtLoclCrcy,

      @Semantics.amount.currencyCode: 'CnsldtnJrnlEntryAmtLoclCrcy'
      item.CnsldtnJrnlEntryAmtInLoclCrcy,

      @ObjectModel.foreignKey.association: '_CnsldtnJrnlEntryAmtGrpCrcy'
//      @ObjectModel.sapObjectNodeTypeReference: 'Currency'
      item.CnsldtnJrnlEntryAmtGrpCrcy,

      @Semantics.amount.currencyCode: 'CnsldtnJrnlEntryAmtGrpCrcy'
      item.CnsldtnJrnlEntryAmtInGrpCrcy,

      @ObjectModel.foreignKey.association: '_CnsldtnJrnlEntryAmtTransCrcy'
//      @ObjectModel.sapObjectNodeTypeReference: 'Currency'
      item.CnsldtnJrnlEntryAmtTransCrcy,

      @Semantics.amount.currencyCode: 'CnsldtnJrnlEntryAmtTransCrcy'
      item.CnsldtnJrnlEntryAmtInTransCrcy,

      @ObjectModel.foreignKey.association: '_CnsldtnJrnlEntryQtyBaseUnit'
//      @ObjectModel.sapObjectNodeTypeReference: 'UnitOfMeasure'
      item.CnsldtnJrnlEntryQtyBaseUnit,

      @Semantics.quantity.unitOfMeasure: 'CnsldtnJrnlEntryQtyBaseUnit'
      item.CnsldtnJrnlEntryQtyInBsUnt,

      item.CnsldtnTriggeringAmtLoclCrcy,

      @Semantics.amount.currencyCode: 'CnsldtnTriggeringAmtLoclCrcy'
      item.CnsldtnTriggeringAmtInLoclCrcy,

      item.CnsldtnTriggeringAmtGrpCrcy,

      @Semantics.amount.currencyCode: 'CnsldtnTriggeringAmtGrpCrcy'
      item.CnsldtnTriggeringAmtInGrpCrcy,

      item.CnsldtnTriggeringAmtTransCrcy,

      @Semantics.amount.currencyCode: 'CnsldtnTriggeringAmtTransCrcy'
      item.CnsldtnTriggeringAmtInTC,

      item.CnsldtnTriggeringQtyBaseUnit,

      @Semantics.quantity.unitOfMeasure: 'CnsldtnTriggeringQtyBaseUnit'
      item.CnsldtnTriggeringQtyInBsUnt,

      item.SequenceNumber,
      item.CnsldtnRclassfctnRecdType,

//      @ObjectModel.sapObjectNodeTypeReference: 'CnsldtnCostCenter'
      item.PartnerCostCenter,

      @ObjectModel: { foreignKey.association: '_CnsldtnFinTransType',
                      sapObjectNodeTypeReference: 'CnsldtnFinTransactionType' }
      item.FinancialTransactionType,

      @ObjectModel.foreignKey.association: '_CnsldtnMaterial'
//      @ObjectModel.sapObjectNodeTypeReference: 'CnsldtnProduct'
      item.SoldMaterial,

      @ObjectModel: { foreignKey.association: '_CnsldtnCustomerGroup',
                      sapObjectNodeTypeReference: 'CnsldtnCustomerGroup' }
      item.CustomerGroup,

      @ObjectModel.foreignKey.association: '_CnsldtnCountry'
//      @ObjectModel.sapObjectNodeTypeReference: 'CnsldtnCountry'
      item.CustomerSupplierCountry,

      @ObjectModel.foreignKey.association: '_CnsldtnProductGroup'
//      @ObjectModel.sapObjectNodeTypeReference: 'CnsldtnProductGroup' 
      item.SoldProductGroup,

      item.AssignmentReference,
      item.FinancialServicesBranch,

      @ObjectModel: { foreignKey.association: '_CnsldtnGHGScp2CalcMethod',
                      sapObjectNodeTypeReference: 'CnsldtnGHGScp2CalcMethod' }
      item.GHGScope2CalculationMethod,

      @ObjectModel.foreignKey.association: '_CnsldtnCashLedgerAccount'
//      @ObjectModel.sapObjectNodeTypeReference: 'CnsldtnGLAccount'
      item.CashLedgerAccount,

      @ObjectModel.foreignKey.association: '_CnsldtnCashLedgerChartOfAccts'
//      @ObjectModel.sapObjectNodeTypeReference: 'CnsldtnGLChartOfAccounts'
      item.CnsldtnCashLedgerChartOfAccts,

      @ObjectModel: { foreignKey.association: '_CnsldtnGHGScp2CntrctlInstr',
                      sapObjectNodeTypeReference: 'CnsldtnGHGScp2CntrctlInstr' }
      item.GHGScope2ContractualInstrument,

      item.FinancialDataSource,
      item.Fund,

      @ObjectModel: { foreignKey.association: '_CnsldtnGHGCategory',
                      sapObjectNodeTypeReference: 'CnsldtnGreenhouseGasCategory' }
      item.GHGCategory,

      @ObjectModel: { foreignKey.association: '_CnsldtnGHGScope',
                      sapObjectNodeTypeReference: 'CnsldtnGreenhouseGasScope' }
      item.GHGScope,

      item.GrantID,

      @ObjectModel: { foreignKey.association: '_CnsldtnSustModeOfTransport',
                      sapObjectNodeTypeReference: 'CnsldtnSustModeOfTransport' }
      item.SustainabilityModeOfTransport,

      item.CnsldtnTskLgNode,
      item.CnsldtnTskLgParNode,
      item.FinancialServicesProductGroup,

//      header.ConsolidationChartOfAccounts, // header fields for access controls
//      header.ConsolidationVersion,
//      header.ConsolidationTaskCategory,

      _ConsolidationTaskLog,
      _CnsldtnCrcyCnvrsnDiffType,
      _CnsldtnApportionment,
      _CnsldtnMethod,
      _CnsldtnUnitPartner,
      _CnsldtnUnit,
      _CnsldtnSubitemCategory,
      _CnsldtnSubItem,
      _CnsldtnGroup,
      _CnsldtnJrnlEntryAmtLoclCrcy,
      _CnsldtnJrnlEntryAmtGrpCrcy,
      _CnsldtnJrnlEntryAmtTransCrcy,
      _CnsldtnJrnlEntryQtyBaseUnit,
      _CnsldtnTriggeringAmtLoclCrcy,
      _CnsldtnTriggeringAmtGrpCrcy,
      _CnsldtnTriggeringAmtTransCrcy,
      _CnsldtnTriggeringQtyBaseUnit,
      _CnsldtnFinTransType,
      _CnsldtnMaterial,
      _CnsldtnCustomerGroup,
      _CnsldtnCountry,
      _CnsldtnProductGroup,
      _CnsldtnGHGScp2CalcMethod,
      _CnsldtnCashLedgerAccount,
      _CnsldtnCashLedgerChartOfAccts,
      _CnsldtnGHGScp2CntrctlInstr,
      _CnsldtnGHGCategory,
      _CnsldtnGHGScope,
      _CnsldtnSustModeOfTransport
}

where _ConsolidationTaskLog.ConsolidationTaskCategory = '50'
  and (    not item.CnsldtnTaskLogItemType = '$'
       and not item.CnsldtnTaskLogItemType = '##')
```
