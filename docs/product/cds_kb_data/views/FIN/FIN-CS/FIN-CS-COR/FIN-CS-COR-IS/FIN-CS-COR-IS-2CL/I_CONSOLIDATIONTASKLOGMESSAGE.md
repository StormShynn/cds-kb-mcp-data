---
name: I_CONSOLIDATIONTASKLOGMESSAGE
description: "ConsolidationIONTASKLOGMESSAGE"
app_component: FIN-CS-COR-IS-2CL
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
  - FIN-CS-COR
  - interface-view
  - consolidation
  - component:FIN-CS-COR-IS-2CL
  - lob:Other
---
# I_CONSOLIDATIONTASKLOGMESSAGE

**ConsolidationIONTASKLOGMESSAGE**

| Property | Value |
|---|---|
| App Component | `FIN-CS-COR-IS-2CL` |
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
| `CnsldtnTaskLogUUID` | ✓ | |  | `cnsldtnlognumber` | `CHAR(32)` | Consolidation Log GUID |
| `CnsldtnTskLgMsgNmbr` | ✓ | |  | `cnsldtnlogmessageno` | `INT2(5)` | Consolidation Log Message Number |
| `CnsldtnTaskLogItemUUID` |  | |  | `cnsldtnlogitemnumber` | `CHAR(32)` | Consolidation Log Item GUID |
| `SystemMessageType` |  | |  | `msgty` | `CHAR(1)` | Message Type |
| `SystemMessageIdentification` |  | |  | `msgid` | `CHAR(20)` | ABAP System Field: Message ID |
| `SystemMessageNumber` |  | |  | `cast(message.msgno as msgnr)` | `CHAR(3)` | Message number |
| `SystemMessageVariable1` |  | |  | `msgv1` | `CHAR(50)` | ABAP System Field: Message Variable |
| `SystemMessageVariable2` |  | |  | `msgv2` | `CHAR(50)` | ABAP System Field: Message Variable |
| `SystemMessageVariable3` |  | |  | `msgv3` | `CHAR(50)` | ABAP System Field: Message Variable |
| `SystemMessageVariable4` |  | |  | `msgv4` | `CHAR(50)` | ABAP System Field: Message Variable |
| `SortField` |  | |  | `cast(3 as eqfnr)` | `CHAR(30)` | Sort Field |
| `CnsldtnTskLgMsgID` |  | |  | `cast(concat_with_space(message.msgid, message.msgno, 2) as fincs_msg_id preserving type)` | `CHAR(25)` | Message ID |
| `SystemMessageTypeSortOrder` |  | |  | `case when message.msgty = 'E' then cast(1 as fincs_msg_severity preserving type) when message.msgty = 'W' then cast(2 as fincs_msg_severity preserving type) when message.msgty = 'I' then cast(3 as fincs_msg_severity preserving type) when message.msgty = 'S' then cast(4 as fincs_msg_severity preserving type) else cast(5 as fincs_msg_severity preserving type) end` | `INT1(3)` | Message Severity |
| `_ConsolidationTaskLog` | | ✓ | | | | |
| `_CnsldtnSystemMessageType` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_ConsolidationTaskLog` | `I_ConsolidationTaskLog` | [1..1] |
| `_CnsldtnSystemMessageType` | `I_CnsldtnSystemMessageType` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #MANDATORY

@EndUserText.label: 'Consolidation Task Log Message'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                sapObjectNodeType.name: 'ConsolidationTaskLogMessage',
                supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE,
                                         #CDS_MODELING_ASSOCIATION_TARGET,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass:      #TRANSACTIONAL,
                             serviceQuality: #A,
                             sizeCategory:   #XL } }

@VDM: { lifecycle.contract.type: #PUBLIC_LOCAL_API,
        viewType: #BASIC }

define root view entity I_ConsolidationTaskLogMessage
  as select from fincs_log_messag as message

  association [1..1] to I_ConsolidationTaskLog     as _ConsolidationTaskLog     on $projection.CnsldtnTaskLogUUID = _ConsolidationTaskLog.CnsldtnTaskLogUUID

  association [0..1] to I_CnsldtnSystemMessageType as _CnsldtnSystemMessageType on $projection.SystemMessageType = _CnsldtnSystemMessageType.CnsldtnSystemMessageType

{
  key message.cnsldtnlognumber                                                                 as CnsldtnTaskLogUUID,
  key message.cnsldtnlogmessageno                                                              as CnsldtnTskLgMsgNmbr,

      message.cnsldtnlogitemnumber                                                             as CnsldtnTaskLogItemUUID,
      message.msgty                                                                            as SystemMessageType,
      message.msgid                                                                            as SystemMessageIdentification,
      cast(message.msgno as msgnr)                                                             as SystemMessageNumber,
      message.msgv1                                                                            as SystemMessageVariable1,
      message.msgv2                                                                            as SystemMessageVariable2,
      message.msgv3                                                                            as SystemMessageVariable3,
      message.msgv4                                                                            as SystemMessageVariable4,
      cast(3 as eqfnr)                                                                         as SortField,
      cast(concat_with_space(message.msgid, message.msgno, 2) as fincs_msg_id preserving type) as CnsldtnTskLgMsgID,

      case
          when message.msgty = 'E' then cast(1 as fincs_msg_severity preserving type)
          when message.msgty = 'W' then cast(2 as fincs_msg_severity preserving type)
          when message.msgty = 'I' then cast(3 as fincs_msg_severity preserving type)
          when message.msgty = 'S' then cast(4 as fincs_msg_severity preserving type)
          else cast(5 as fincs_msg_severity preserving type)
      end                                                                                      as SystemMessageTypeSortOrder,

      _ConsolidationTaskLog,
      
      _CnsldtnSystemMessageType
}
```
