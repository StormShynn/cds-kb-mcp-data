---
name: I_CNSLDTNGHGSCP2CNTRCTLINSTRVH
description: "Cnsldtnghgscp 2CNTRCTLINSTRVH"
app_component: FIN-CS-MD-2CL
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
  - FIN
  - FIN-CS
  - FIN-CS-MD
  - interface-view
  - value-help
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNGHGSCP2CNTRCTLINSTRVH

**Cnsldtnghgscp 2CNTRCTLINSTRVH**

| Property | Value |
|---|---|
| App Component | `FIN-CS-MD-2CL` |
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
| `GHGScope2ContractualInstrument` | ✓ | | `_Source` | `GHGScope2ContractualInstrument` | `CHAR(5)` | Greenhouse Gas Scope 2 Contractual Instrument |

## Source Code

```abap
@Analytics: {
  technicalName: 'ICSGHGSCP2CNTRCTLINSTRVH'
}
@AccessControl:{
  authorizationCheck: #MANDATORY
}
@Metadata:{
  allowExtensions: true,
  ignorePropagatedAnnotations: true
}
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #C,
    sizeCategory: #S
  },
  representativeKey: 'GHGScope2ContractualInstrument',
  semanticKey: ['GHGScope2ContractualInstrument'],
  dataCategory: #VALUE_HELP,
  modelingPattern: #VALUE_HELP_PROVIDER,
  supportedCapabilities: [#CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #VALUE_HELP_PROVIDER ]
}
@VDM:{
  viewType: #COMPOSITE,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Cnsldtn GHG Scp 2 Contractual Instrument'

define view entity I_CnsldtnGHGScp2CntrctlInstrVH
  as select from I_CnsldtnGHGScp2CntrctlInstr as _Source

{
      @ObjectModel.text.element: ['GHGScp2CntrctlInstrName']
  key _Source.GHGScope2ContractualInstrument,

      @Semantics.text
      _Source._Text[1: Language=$session.system_language].GHGScp2CntrctlInstrName
}
```
