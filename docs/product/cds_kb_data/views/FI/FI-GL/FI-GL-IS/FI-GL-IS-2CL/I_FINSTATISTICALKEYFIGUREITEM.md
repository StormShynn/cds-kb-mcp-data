---
name: I_FINSTATISTICALKEYFIGUREITEM
description: "Finstatisticalkeyfigureitem"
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
# I_FINSTATISTICALKEYFIGUREITEM

**Finstatisticalkeyfigureitem**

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
| `Ledger` | ✓ | |  | `rldnr` | `CHAR(2)` | Ledger |
| `CompanyCode` | ✓ | |  | `rbukrs` | `CHAR(4)` | Company Code |
| `StatisticalKeyFigure` | ✓ | |  | `stagr` | `CHAR(6)` | Statistical Key Figure |
| `FiscalYear` | ✓ | |  | `RYEAR` | `NUMC(4)` | Fiscal Year |
| `FiscalPeriod` | ✓ | |  | `poper` | `NUMC(3)` | Fiscal Period |
| `StatisticalKeyFigureItem` | ✓ | |  | `recid` | `CHAR(22)` | Statistical Key Figure Item |
| `FiscalYearPeriod` |  | |  | `FISCYEARPER` | `NUMC(7)` | Fiscal Year + Fiscal Period |
| `FiscalYearVariant` |  | |  | `periv` | `CHAR(2)` | Fiscal Year Variant |
| `IsSpecialPeriod` |  | |  |  | `CHAR(1)` | Indicator: Is Special Period |
| `StatisticalKeyFigureCategory` |  | |  | `grtyp` | `CHAR(1)` | Statistical Key Figure Category |
| `StatisticalKeyFigQtyUnit` |  | |  | `runit` | `UNIT(3)` | Statistical Key Figure Quantity Unit |
| `StatisticalKeyFigureQuantity` |  | |  | `cast( P_FinStatisticalKeyFigureItem.msl as fis_smexxx_long )` | `QUAN(23)` | Statistical Key Figure Quantity |
| `StatisticalKeyFigFixedQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '1' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_fixed_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Fixed Quantity |
| `StatisticalKeyFigSumQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '2' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_sum_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Sum Quantity |
| `StatisticalKeyFigureActlQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.rrcty when '0' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_act_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Actual Quantity |
| `StatisticalKeyFigurePlanQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.rrcty when '1' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_pln_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Plan Quantity |
| `StatisticalKeyFigActlFixedQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '1' then ( case P_FinStatisticalKeyFigureItem.rrcty when '0' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end ) else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_act_fixed_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Actual Fixed Quantity |
| `StatisticalKeyFigPlanFixedQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '1' then ( case P_FinStatisticalKeyFigureItem.rrcty when '1' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end ) else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_pln_fixed_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Plan Fixed Quantity |
| `StatisticalKeyFigActlSumQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '2' then ( case P_FinStatisticalKeyFigureItem.rrcty when '0' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end ) else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_act_sum_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Actual Sum Quantity |
| `StatisticalKeyFigPlanSumQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '2' then ( case P_FinStatisticalKeyFigureItem.rrcty when '1' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end ) else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_pln_sum_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Plan Sum Quantity |
| `IntmdStatisticalKeyFigFixedQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '1' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_fixed_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Fixed Quantity |
| `IntmdStatisticalKeyFigSumQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '2' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_sum_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Sum Quantity |
| `StstclKeyFigIntmdActlFixedQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '1' then ( case P_FinStatisticalKeyFigureItem.rrcty when '0' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end ) else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_act_fixed_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Actual Fixed Quantity |
| `StstclKeyFigIntmdPlanFixedQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '1' then ( case P_FinStatisticalKeyFigureItem.rrcty when '1' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end ) else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_pln_fixed_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Plan Fixed Quantity |
| `StstclKeyFigIntmdActlSumQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '2' then ( case P_FinStatisticalKeyFigureItem.rrcty when '0' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end ) else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_act_sum_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Actual Sum Quantity |
| `StstclKeyFigIntmdPlanSumQty` |  | |  | `cast( case P_FinStatisticalKeyFigureItem.grtyp when '2' then ( case P_FinStatisticalKeyFigureItem.rrcty when '1' then P_FinStatisticalKeyFigureItem.msl else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end ) else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long ) end as fis_pln_sum_smexxx_long preserving type )` | `QUAN(23)` | Statistical Key Figure Plan Sum Quantity |
| `GLRecordType` |  | |  | `rrcty` | `CHAR(1)` | Record Type |
| `PlanningCategory` |  | |  | `category` | `CHAR(10)` | Plan Category |
| `CostCenter` |  | |  | `rcntr` | `CHAR(10)` | Cost Center |
| `ProfitCenter` |  | |  | `prctr` | `CHAR(10)` | Profit Center |
| `FunctionalArea` |  | |  | `rfarea` | `CHAR(16)` | Functional Area |
| `BusinessArea` |  | |  | `rbusa` | `CHAR(4)` | Business Area |
| `ControllingArea` |  | |  | `kokrs` | `CHAR(4)` | Controlling Area |
| `Segment` |  | |  | `segment` | `CHAR(10)` | Segment for Segmental Reporting |
| `ControllingBusTransacType` |  | |  | `vorgn` | `CHAR(4)` | FI-SL Business Transaction |
| `AccountAssignmentType` |  | |  | `accasty` | `CHAR(2)` | Object Type |
| `ControllingObject` |  | |  | `objnr` | `CHAR(22)` | Controlling Object |
| `ControllingObjectClass` |  | |  | `scope` | `CHAR(2)` | Controlling Object Class |
| `OrderID` |  | |  | `aufnr` | `CHAR(12)` | Order ID |
| `OrderCategory` |  | |  | `autyp` | `NUMC(2)` | Order Category |
| `WBSElement` |  | |  | `cast( P_FinStatisticalKeyFigureItem.ps_posid as fis_wbs preserving type )` | `CHAR(24)` | WBS Element |
| `WBSElementExternalID` |  | |  |  | `CHAR(24)` | WBS Element External ID |
| `Fund` |  | |  | `rfund` | `CHAR(10)` | Fund |
| `GrantID` |  | |  | `rgrant_nbr` | `CHAR(20)` | Grant |
| `BudgetPeriod` |  | |  | `rbudget_pd` | `CHAR(10)` | Budget Period |
| `SalesOrder` |  | |  | `kdauf` | `CHAR(10)` | Sales Order Number |
| `SalesOrderItem` |  | |  | `kdpos` | `NUMC(6)` | Item Number in Sales Order |
| `CostCtrActivityType` |  | |  | `lstar` | `CHAR(6)` | Activity Type |
| `ServiceDocumentType` |  | |  | `service_doc_type` | `CHAR(4)` | Service Document Type |
| `ServiceDocument` |  | |  | `service_doc_id` | `CHAR(10)` | Service Document ID |
| `ServiceDocumentItem` |  | |  | `service_doc_item_id` | `NUMC(6)` | Service Document Item ID |
| `_ControllingArea` | | ✓ | | | | |
| `_Ledger` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_LedgerCompanyCodeVH` | | ✓ | | | | |
| `_CostCenter` | | ✓ | | | | |
| `_ProfitCenter` | | ✓ | | | | |
| `_StatisticalKeyFigure` | | ✓ | | | | |
| `_StatisticalKeyFigureCat` | | ✓ | | | | |
| `_FiscalYearVariant` | | ✓ | | | | |
| `_FiscalYear` | | ✓ | | | | |
| `_FiscalPeriod` | | ✓ | | | | |
| `_UnitOfMeasure` | | ✓ | | | | |
| `_Segment` | | ✓ | | | | |
| `_FunctionalArea` | | ✓ | | | | |
| `_BusinessArea` | | ✓ | | | | |
| `_Order` | | ✓ | | | | |
| `_SalesDocument` | | ✓ | | | | |
| `_SalesDocumentItem` | | ✓ | | | | |
| `_ControllingObject` | | ✓ | | | | |
| `_BudgetPeriod` | | ✓ | | | | |
| `_PlanningCategory` | | ✓ | | | | |
| `_WBSElementExternalID` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_ControllingArea` | `I_ControllingArea` | [1] |
| `_Ledger` | `I_Ledger` | [1..1] |
| `_CompanyCode` | `I_CompanyCode` | [0..1] |
| `_LedgerCompanyCodeVH` | `I_LedgerCoCode` | [0..1] |
| `_CostCenter` | `I_CostCenter` | [0..*] |
| `_ProfitCenter` | `I_ProfitCenter` | [0..*] |
| `_StatisticalKeyFigure` | `I_StatisticalKeyFigure` | [1] |
| `_StatisticalKeyFigureCat` | `I_StatisticalKeyFigureCat` | [1] |
| `_FiscalYearVariant` | `I_FiscalYearVariant` | [1..1] |
| `_FiscalYear` | `I_FiscalYear` | [0..1] |
| `_FiscalPeriod` | `I_FiscalYearPeriod` | [0..1] |
| `_UnitOfMeasure` | `I_UnitOfMeasure` | [1] |
| `_Segment` | `I_Segment` | [0..1] |
| `_FunctionalArea` | `I_FunctionalArea` | [0..1] |
| `_BusinessArea` | `I_BusinessArea` | [0..1] |
| `_Order` | `I_Order` | [0..1] |
| `_SalesDocument` | `I_SalesDocument` | [0..1] |
| `_SalesDocumentItem` | `I_SalesDocumentItem` | [0..1] |
| `_ControllingObject` | `I_ControllingObject` | [0..1] |
| `_BudgetPeriod` | `I_BudgetPeriod` | [0..1] |
| `_PlanningCategory` | `I_PlanningCategory` | [0..1] |
| `_WBSElementExternalID` | `I_WBSElementByExternalID` | [0..1] |

## Source Code

```abap
@AbapCatalog.entityBuffer.definitionAllowed: false
 @VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@VDM.viewType: #COMPOSITE
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Statistical Keyfigures per period'
//@ObjectModel.representativeKey: 'FiscalPeriod'
@ObjectModel.representativeKey: 'StatisticalKeyFigureItem'
@ObjectModel.usageType.sizeCategory: #XXL
@ObjectModel.usageType.dataClass:  #MIXED
@ObjectModel.usageType.serviceQuality: #D
@Analytics: { dataCategory: #CUBE }
@Analytics.technicalName: 'IFIFINSSKFPER'
@Analytics.internalName: #LOCAL 
@Metadata.ignorePropagatedAnnotations: true
@Metadata.allowExtensions:true

@ObjectModel.modelingPattern: #ANALYTICAL_CUBE
@ObjectModel.supportedCapabilities: [#ANALYTICAL_PROVIDER, 
//                                     #CDS_MODELING_ASSOCIATION_TARGET, 
                                     #CDS_MODELING_DATA_SOURCE,
                                     #SQL_DATA_SOURCE]
                                     

define view entity I_FinStatisticalKeyFigureItem as select from P_FinStatisticalKeyFigureItem 

association[1]    to I_ControllingArea           as _ControllingArea         on $projection.ControllingArea              = _ControllingArea.ControllingArea

association[1..1] to I_Ledger                    as _Ledger                  on $projection.Ledger                       = _Ledger.Ledger

association[0..1] to I_CompanyCode               as _CompanyCode             on $projection.CompanyCode                  = _CompanyCode.CompanyCode

association[0..1] to I_LedgerCoCode              as _LedgerCompanyCodeVH     on $projection.Ledger                       = _LedgerCompanyCodeVH.Ledger and
                                                                                $projection.CompanyCode                  = _LedgerCompanyCodeVH.CompanyCode

association[0..*] to I_CostCenter                as _CostCenter              on $projection.ControllingArea              = _CostCenter.ControllingArea and  
                                                                                $projection.CostCenter                   = _CostCenter.CostCenter
                                                                                
association[0..*] to I_ProfitCenter              as _ProfitCenter            on $projection.ControllingArea              = _ProfitCenter.ControllingArea and
                                                                                $projection.ProfitCenter                 = _ProfitCenter.ProfitCenter

association[1]    to I_StatisticalKeyFigure      as _StatisticalKeyFigure    on $projection.ControllingArea              = _StatisticalKeyFigure.ControllingArea and  
                                                                                $projection.StatisticalKeyFigure         = _StatisticalKeyFigure.StatisticalKeyFigure                                                                                                                                                                

association[1]    to I_StatisticalKeyFigureCat   as _StatisticalKeyFigureCat on $projection.StatisticalKeyFigureCategory = _StatisticalKeyFigureCat.StstcKeyFigCategory

association[1..1] to I_FiscalYearVariant         as _FiscalYearVariant       on $projection.FiscalYearVariant            = _FiscalYearVariant.FiscalYearVariant

association[0..1] to I_FiscalYear                as _FiscalYear              on $projection.FiscalYearVariant            = _FiscalYear.FiscalYearVariant and
                                                                                $projection.FiscalYear                   = _FiscalYear.FiscalYear
                                                                                
association[0..1] to I_FiscalYearPeriod          as _FiscalPeriod            on $projection.FiscalYearVariant            = _FiscalPeriod.FiscalYearVariant and
                                                                                $projection.FiscalYear                   = _FiscalPeriod.FiscalYear and
                                                                                $projection.FiscalPeriod                 = _FiscalPeriod.FiscalPeriod                                                                                

association[1]    to I_UnitOfMeasure             as _UnitOfMeasure           on $projection.StatisticalKeyFigQtyUnit     = _UnitOfMeasure.UnitOfMeasure
                                                                                
                                                                                
association[0..1] to I_Segment                   as _Segment                 on $projection.Segment                      = _Segment.Segment                                                                                
                                                                              
association[0..1] to I_FunctionalArea            as _FunctionalArea          on $projection.FunctionalArea               = _FunctionalArea.FunctionalArea   

association[0..1] to I_BusinessArea              as _BusinessArea            on $projection.BusinessArea                 = _BusinessArea.BusinessArea

association[0..1] to I_Order                     as _Order                   on $projection.OrderID                      = _Order.OrderID

association[0..1] to I_SalesDocument             as _SalesDocument           on $projection.SalesOrder                   = _SalesDocument.SalesDocument

association[0..1] to I_SalesDocumentItem         as _SalesDocumentItem       on $projection.SalesOrder                   = _SalesDocumentItem.SalesDocument and  
                                                                                $projection.SalesOrderItem               = _SalesDocumentItem.SalesDocumentItem
                                                                                
association[0..1] to I_ControllingObject         as _ControllingObject       on $projection.ControllingObject            = _ControllingObject.ControllingObject    

association[0..1] to I_BudgetPeriod              as _BudgetPeriod            on $projection.BudgetPeriod                 = _BudgetPeriod.BudgetPeriod   
                                                                                
//association[0..1] to I_BusinessProcess           as _BusinessProcess         on $projection.ControllingArea              = _BusinessProcess.ControllingArea and                                                                                        
//                                                                                $projection.businessprocess              = _BusinessProcess.BusinessProcess                                                                                 

association[0..1] to I_PlanningCategory          as _PlanningCategory        on $projection.PlanningCategory             = _PlanningCategory.PlanningCategory

association [0..1] to I_WBSElementByExternalID   as _WBSElementExternalID    on $projection.WBSElementExternalID         = _WBSElementExternalID.WBSElementExternalID

{
@Consumption.filter: {selectionType: #SINGLE, multipleSelections: false, mandatory: true}
@ObjectModel.foreignKey.association: '_Ledger'
key P_FinStatisticalKeyFigureItem.rldnr as Ledger,


@Consumption.filter: {selectionType: #SINGLE, multipleSelections: false, mandatory: true}
//@Consumption.valueHelpDefinition: [{ entity: { name: 'I_LedgerCompanyCodeVH' , element: 'CompanyCode' },    
//                                     additionalBinding: [ { localElement: 'Ledger' , element: 'Ledger' } ]                                     
//                                  }]           
//@Consumption.valueHelp: '_LedgerCompanyCodeVH'
@ObjectModel.foreignKey.association: '_CompanyCode' 
key P_FinStatisticalKeyFigureItem.rbukrs as CompanyCode, 

@ObjectModel.foreignKey.association: '_StatisticalKeyFigure'                
key P_FinStatisticalKeyFigureItem.stagr as StatisticalKeyFigure,
 
///////////////////////////////////////////////////////////////////////////////////
// Attention !!!
// The following field is the LedgerFiscalYear (depends on ledger + company code) 
// Unfortunately we have called it FiscalYear (because the semantic seems to be clear)
// Because of compatibility reasons we can not change it anymore
//
// This view has no FiscalYear (depends on company code)
//
// if you use this view in your views on top please write:  FiscalYear as LedgerFiscalYear 
// then you can make a join or union with the field from ACDOCA: LedgerFiscalYear (please ignore in this case the FiscalYear from ACDOCA) 
/////////////////////////////////////////////////////////////////////////////////////
@ObjectModel.foreignKey.association: '_FiscalYear'
key P_FinStatisticalKeyFigureItem.RYEAR as FiscalYear, 

@ObjectModel.foreignKey.association: '_FiscalPeriod'
key P_FinStatisticalKeyFigureItem.poper as FiscalPeriod,

key P_FinStatisticalKeyFigureItem.recid as StatisticalKeyFigureItem,


P_FinStatisticalKeyFigureItem.FISCYEARPER as FiscalYearPeriod, 

@ObjectModel.foreignKey.association: '_FiscalYearVariant'
P_FinStatisticalKeyFigureItem.periv as FiscalYearVariant,
 
P_FinStatisticalKeyFigureItem.IsSpecialPeriod as IsSpecialPeriod,
           
// P_FinStatisticalKeyFigureItem.date_from as ValidityStartDate,

@ObjectModel.foreignKey.association: '_StatisticalKeyFigureCat'                                   
P_FinStatisticalKeyFigureItem.grtyp as StatisticalKeyFigureCategory,

@ObjectModel.foreignKey.association: '_UnitOfMeasure' 
P_FinStatisticalKeyFigureItem.runit as StatisticalKeyFigQtyUnit,

//-----------------------------------------------------------------------------------
// Quantity

@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} } 
cast( P_FinStatisticalKeyFigureItem.msl as fis_smexxx_long ) as StatisticalKeyFigureQuantity, 

//-----------------------------------------------------------------------------------
// Fixed/Sum Quantity

@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '1' then P_FinStatisticalKeyFigureItem.msl             
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long  )
end as fis_fixed_smexxx_long  preserving type ) as StatisticalKeyFigFixedQty,

@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '2' then P_FinStatisticalKeyFigureItem.msl             
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_sum_smexxx_long  preserving type ) as StatisticalKeyFigSumQty,

//-----------------------------------------------------------------------------------
// Actual/Plan Quantity

@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.rrcty 
when '0' then P_FinStatisticalKeyFigureItem.msl             
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long  )
end as fis_act_smexxx_long  preserving type ) as StatisticalKeyFigureActlQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.rrcty 
when '1' then P_FinStatisticalKeyFigureItem.msl             
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long  )
end as fis_pln_smexxx_long  preserving type ) as StatisticalKeyFigurePlanQty,

//-----------------------------------------------------------------------------------
// Fixed/Sum Actual/Plan Quantity

@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '1' then 
( case P_FinStatisticalKeyFigureItem.rrcty
  when '0' then P_FinStatisticalKeyFigureItem.msl  
  else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
  end
)  
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_act_fixed_smexxx_long  preserving type ) as StatisticalKeyFigActlFixedQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '1' then 
( case P_FinStatisticalKeyFigureItem.rrcty
  when '1' then P_FinStatisticalKeyFigureItem.msl  
  else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
  end
)  
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_pln_fixed_smexxx_long  preserving type ) as StatisticalKeyFigPlanFixedQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '2' then 
( case P_FinStatisticalKeyFigureItem.rrcty
  when '0' then P_FinStatisticalKeyFigureItem.msl  
  else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
  end
)  
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_act_sum_smexxx_long  preserving type ) as StatisticalKeyFigActlSumQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '2' then 
( case P_FinStatisticalKeyFigureItem.rrcty
  when '1' then P_FinStatisticalKeyFigureItem.msl  
  else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
  end
)  
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_pln_sum_smexxx_long  preserving type ) as StatisticalKeyFigPlanSumQty,

//-----------------------------------------------------------------------------------
// Intermediate Quantities (copies of quantities) : this will be used in C-View (Query) for calculation
// you will not need these Intermediate Quantities , if you waork on I-View 

@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '1' then P_FinStatisticalKeyFigureItem.msl             
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long  )
end as fis_fixed_smexxx_long  preserving type ) as IntmdStatisticalKeyFigFixedQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '2' then P_FinStatisticalKeyFigureItem.msl             
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_sum_smexxx_long  preserving type ) as IntmdStatisticalKeyFigSumQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '1' then 
( case P_FinStatisticalKeyFigureItem.rrcty
  when '0' then P_FinStatisticalKeyFigureItem.msl  
  else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
  end
)  
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_act_fixed_smexxx_long  preserving type ) as StstclKeyFigIntmdActlFixedQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '1' then 
( case P_FinStatisticalKeyFigureItem.rrcty
  when '1' then P_FinStatisticalKeyFigureItem.msl  
  else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
  end
)  
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_pln_fixed_smexxx_long  preserving type ) as StstclKeyFigIntmdPlanFixedQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '2' then 
( case P_FinStatisticalKeyFigureItem.rrcty
  when '0' then P_FinStatisticalKeyFigureItem.msl  
  else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
  end
)  
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_act_sum_smexxx_long  preserving type ) as StstclKeyFigIntmdActlSumQty,


@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
cast(
case P_FinStatisticalKeyFigureItem.grtyp 
when '2' then 
( case P_FinStatisticalKeyFigureItem.rrcty
  when '1' then P_FinStatisticalKeyFigureItem.msl  
  else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
  end
)  
else cast( cast(0 as abap.quan(23,3)) as fis_smexxx_long )
end as fis_pln_sum_smexxx_long  preserving type ) as StstclKeyFigIntmdPlanSumQty,

//-----------------------------------------------------------------------------------

P_FinStatisticalKeyFigureItem.rrcty as GLRecordType,                                       

@ObjectModel.foreignKey.association: '_PlanningCategory'
P_FinStatisticalKeyFigureItem.category as PlanningCategory,

@ObjectModel.foreignKey.association: '_CostCenter'                       
P_FinStatisticalKeyFigureItem.rcntr as CostCenter,

@ObjectModel.foreignKey.association: '_ProfitCenter' 
P_FinStatisticalKeyFigureItem.prctr as ProfitCenter,
 
@ObjectModel.foreignKey.association: '_FunctionalArea' 
P_FinStatisticalKeyFigureItem.rfarea as FunctionalArea,

@ObjectModel.foreignKey.association: '_BusinessArea' 
P_FinStatisticalKeyFigureItem.rbusa as BusinessArea,

@ObjectModel.foreignKey.association: '_ControllingArea'              
P_FinStatisticalKeyFigureItem.kokrs as ControllingArea,

@ObjectModel.foreignKey.association: '_Segment' 
P_FinStatisticalKeyFigureItem.segment as Segment,
 
P_FinStatisticalKeyFigureItem.vorgn as ControllingBusTransacType,

P_FinStatisticalKeyFigureItem.accasty as AccountAssignmentType,
 
// P_FinStatisticalKeyFigureItem.logsys as LogicalSystem,                      

P_FinStatisticalKeyFigureItem.objnr as ControllingObject,
  
// P_FinStatisticalKeyFigureItem.hrkft as ControllingKeySubNumber,                          

P_FinStatisticalKeyFigureItem.scope as ControllingObjectClass,
 
@ObjectModel.foreignKey.association: '_Order'  
P_FinStatisticalKeyFigureItem.aufnr as OrderID,
 
P_FinStatisticalKeyFigureItem.autyp as OrderCategory,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   'WBSElementExternalID'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'WBSElementExternalID'     
cast( P_FinStatisticalKeyFigureItem.ps_posid as fis_wbs preserving type ) as WBSElement,   //because of compatibility to old version with DOMA exit

@ObjectModel.foreignKey.association: '_WBSElementExternalID'               
P_FinStatisticalKeyFigureItem.WBSElementExternalID,  
 
//P_FinStatisticalKeyFigureItem.ps_prj_pnr as ProjectInternalID,        // not filled   
// 
//P_FinStatisticalKeyFigureItem.ps_pspid as Project,                   // not filled
 
//P_FinStatisticalKeyFigureItem.nplnr as ProjectNetwork,                // not filled   
// 
//P_FinStatisticalKeyFigureItem.nplnr_vorgn as RelatedNetworkActivity,  // not filled
// 
//P_FinStatisticalKeyFigureItem.prznr as BusinessProcess,               // not in cloud
// 
//P_FinStatisticalKeyFigureItem.kstrg as CostObject,                    // not in cloud
 
P_FinStatisticalKeyFigureItem.rfund as Fund,
 
P_FinStatisticalKeyFigureItem.rgrant_nbr as GrantID,

@ObjectModel.foreignKey.association: '_BudgetPeriod' 
P_FinStatisticalKeyFigureItem.rbudget_pd as BudgetPeriod,

@ObjectModel.foreignKey.association: '_SalesDocument' 
P_FinStatisticalKeyFigureItem.kdauf as SalesOrder,

@ObjectModel.foreignKey.association: '_SalesDocumentItem' 
P_FinStatisticalKeyFigureItem.kdpos as SalesOrderItem,
 
P_FinStatisticalKeyFigureItem.lstar as CostCtrActivityType,

P_FinStatisticalKeyFigureItem.service_doc_type     as ServiceDocumentType,

P_FinStatisticalKeyFigureItem.service_doc_id       as ServiceDocument,

P_FinStatisticalKeyFigureItem.service_doc_item_id  as ServiceDocumentItem,


_ControllingArea,
_Ledger,
_CompanyCode,
_LedgerCompanyCodeVH,
_CostCenter,
_ProfitCenter,
_StatisticalKeyFigure,
_StatisticalKeyFigureCat,
_FiscalYear,
_FiscalPeriod,
_FiscalYearVariant,
_UnitOfMeasure,
_Segment,
_FunctionalArea,
_BusinessArea,
_Order,
_SalesDocument,
_SalesDocumentItem,
_ControllingObject,
_BudgetPeriod,
_PlanningCategory,
_WBSElementExternalID

}
```
