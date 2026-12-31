---
name: ZR_ORDERITEM.DDLS
description: "###GENERATED Core Data Service Entity"
software_component: SAPSCORE
release_state: unverified
clean_core_level: A
system_type: S/4HANA Cloud Public Edition
source_available: true
source_url: https://github.com/SAP-samples/abap-platform-rap-transactional-outbox-with-bgpf/blob/8cd3f64340db119e1e8ae0c30e0da650c584fd9c/src/zr_orderitem.ddls.asddls
semantic_en: "###GENERATED Core Data Service Entity — CDS view based on ZORDERITEM."
semantic_vi: "###GENERATED Core Data Service Entity — CDS view dựa trên ZORDERITEM."
keywords:
  - "###generated"
  - "core"
  - "data"
  - "service"
  - "entity"
  - "parent"
  - "order"
  - "item"
  - "product"
  - "name"
  - "quantity"
tags:
  - CO
  - component:CO
  - lob:controlling
---
# ZR_ORDERITEM.DDLS

**###GENERATED Core Data Service Entity**

| Property | Value |
|---|---|
| Software Component | `SAPSCORE` |
| Release State | Unverified (auto-discovered, needs review) (Level A) |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View source file](https://github.com/SAP-samples/abap-platform-rap-transactional-outbox-with-bgpf/blob/8cd3f64340db119e1e8ae0c30e0da650c584fd9c/src/zr_orderitem.ddls.asddls) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `UUID` | ✓ | |  | `uuid` |  |  |
| `ParentUUID` |  | |  | `parent_uuid` |  |  |
| `OrderItemID` |  | |  | `order_item_id` |  |  |
| `ProductName` |  | |  | `product_name` |  |  |
| `Quantity` |  | |  | `quantity` |  |  |
| `UnitPrice` |  | |  | `unit_price` |  |  |
| `QuantityUOM` |  | |  | `quantity_uom` |  |  |
| `CurrencyCode` |  | |  | `currency_code` |  |  |
| `_Order000` | | ✓ | | | | |

## Source Code

*Source: [https://github.com/SAP-samples/abap-platform-rap-transactional-outbox-with-bgpf/blob/8cd3f64340db119e1e8ae0c30e0da650c584fd9c/src/zr_orderitem.ddls.asddls](https://github.com/SAP-samples/abap-platform-rap-transactional-outbox-with-bgpf/blob/8cd3f64340db119e1e8ae0c30e0da650c584fd9c/src/zr_orderitem.ddls.asddls)*

```abap
@AccessControl.authorizationCheck: #MANDATORY
@Metadata.allowExtensions: true
@EndUserText.label: '###GENERATED Core Data Service Entity'
@ObjectModel.semanticKey: [ 'Orderitemid' ]
define view entity ZR_ORDERITEM
  as select from ZORDERITEM as OrderItem
  association to parent ZR_ORDER000 as _Order000 on $projection.ParentUuid = _Order000.Uuid
{
  key uuid as UUID,
  parent_uuid as ParentUUID,
  order_item_id as OrderItemID,
  product_name as ProductName,
  @Semantics.quantity.unitOfMeasure: 'QuantityUOM'
  quantity as Quantity,
  @Semantics.amount.currencyCode: 'CurrencyCode'
  unit_price as UnitPrice,
  @Consumption.valueHelpDefinition: [ {
    entity.name: 'I_UnitOfMeasureStdVH', 
    entity.element: 'UnitOfMeasure', 
    useForValidation: true
  } ]
  quantity_uom as QuantityUOM,
  @Consumption.valueHelpDefinition: [ {
    entity.name: 'I_CurrencyStdVH', 
    entity.element: 'Currency', 
    useForValidation: true
  } ]
  currency_code as CurrencyCode,
  _Order000
}
```