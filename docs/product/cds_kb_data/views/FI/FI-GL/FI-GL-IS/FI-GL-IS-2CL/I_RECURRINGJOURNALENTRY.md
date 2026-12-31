---
name: I_RECURRINGJOURNALENTRY
description: "RECURRINGJournal Entry"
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
  - journal-entry
  - component:FI-GL-IS-2CL
  - lob:Finance
  - bo:JournalEntry
---
# I_RECURRINGJOURNALENTRY

**RECURRINGJournal Entry**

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
| `RecrrgAcctgDocCompanyCode` | ✓ | |  | `bukrs` | `CHAR(4)` | Company Code |
| `RecurringJournalEntry` | ✓ | |  | `belnr` | `CHAR(10)` | Document Number of an Accounting Document |
| `RecrrgJournalEntryFiscalYear` | ✓ | |  | `gjahr` | `NUMC(4)` | Fiscal Year |
| `RecurrenceFrequencyType` |  | |  | `dbmon` | `NUMC(2)` | Run Frequency (Recurring Entry) |
| `RecurrenceRunDayOfMonth` |  | |  | `dbtag` | `NUMC(2)` | Run Date (Recurring Entry) |
| `RecurrenceStartDate` |  | |  | `dbbdt` | `DATS(8)` | Recurring Entry Starting Date |
| `RecurrenceNextCalculationDate` |  | |  | `dbatr` | `DATS(8)` | Next Calculation Date of the Recurring Entry |
| `RecurrenceEndDate` |  | |  | `dbedt` | `DATS(8)` | Recurring Entry End Date |
| `RecrrgJournalEntryIsCompleted` |  | |  | `xdelt` | `CHAR(1)` | Indicator: Recurring Entry Carried Out (Can Be Deleted)? |
| `NumberOfCompletedRecurrences` |  | |  | `dbzhl` | `DEC(5)` | Number of Runs (Recurring Entries) |
| `RecurrenceSchedule` |  | |  | `dbakz` | `CHAR(4)` | Run Schedule for Recurring Entries |
| `AmountInNonTransCrcyIsTrnsfd` |  | |  | `xfwhw` | `CHAR(1)` | Indicator: Transfer FC and LC Amounts in Original Document |
| `TaxAmtInNonTransCrcyIsTrnsfd` |  | |  | `xsfhw` | `CHAR(1)` | Indicator: Also Transfer Tax Amounts in Local Currency |
| `RecrrgJournalEntryTextIsTrnsfd` |  | |  | `xbllt` | `CHAR(1)` | Copy Texts |
| `RecurrenceType` |  | |  | `recurrence_type` | `CHAR(1)` | Recurrence Type |
| `RecurrenceFrequency` |  | |  | `frequency` | `INT2(5)` | Recurrence Frequency |
| `OccurrenceType` |  | |  | `occur_day_type` | `CHAR(1)` | Occurrence Type |
| `OccurrenceDayByRecurrenceType` |  | |  | `occur_day` | `NUMC(3)` | Occurrence Day |
| `FirstOccurrenceDate` |  | |  | `first_occur_date` | `DATS(8)` | First Occurrence Date |
| `RecurrenceEndType` |  | |  | `end_by_type` | `CHAR(1)` | Recurrence End Type |
| `LastOccurrenceDate` |  | |  | `last_occur_date` | `DATS(8)` | Recurrence End Date |
| `NumberOfRecurrences` |  | |  | `number_of_occur` | `INT2(5)` | Number of Occurrences |
| `PostingIsBlocked` |  | |  | `blocked_for_posting` | `CHAR(1)` | Blocked For Posting |
| `RecurrenceScheduleIsUsed` |  | |  | `recur_schedule_used` | `CHAR(1)` | Use Recurrence Schedule |
| `ApplicationLog` |  | |  | `lognumber` | `CHAR(20)` | Application Log Number |
| `_CompanyCode` | | ✓ | | | | |
| `_RecurrenceRunSchedule` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CompanyCode` | `I_CompanyCode` | [0..1] |
| `_RecurrenceRunSchedule` | `I_RecurrenceRunSchedule` | [1..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IRECRRGJE'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Recurring Journal Entry'
@ObjectModel:{
  usageType.serviceQuality: #C,
  usageType.sizeCategory: #M,
  usageType.dataClass: #TRANSACTIONAL,
  supportedCapabilities:[
    #CDS_MODELING_DATA_SOURCE,
    #VALUE_HELP_PROVIDER,
    #SEARCHABLE_ENTITY
  ]
}
@ClientHandling.algorithm: #SESSION_VARIABLE
@VDM.viewType:#BASIC
@Search.searchable: true
@Metadata.ignorePropagatedAnnotations: true
define view I_RecurringJournalEntry
  as select from bkdf
  association [0..1] to I_CompanyCode as _CompanyCode on $projection.RecrrgAcctgDocCompanyCode = _CompanyCode.CompanyCode
  association [1..1] to I_RecurrenceRunSchedule as _RecurrenceRunSchedule on $projection.RecurrenceSchedule = _RecurrenceRunSchedule.RecurrenceSchedule
{
      @ObjectModel.foreignKey.association: '_CompanyCode'
  key bukrs               as RecrrgAcctgDocCompanyCode,
      @Search: {
        defaultSearchElement:  true,
        fuzzinessThreshold: 0.8,
        ranking: #HIGH
      }
  key belnr               as RecurringJournalEntry,
  key gjahr               as RecrrgJournalEntryFiscalYear,
      dbmon               as RecurrenceFrequencyType,
      dbtag               as RecurrenceRunDayOfMonth,
      dbbdt               as RecurrenceStartDate,
      dbatr               as RecurrenceNextCalculationDate,
      dbedt               as RecurrenceEndDate,
      xdelt               as RecrrgJournalEntryIsCompleted,
      dbzhl               as NumberOfCompletedRecurrences,
      @ObjectModel.foreignKey.association: '_RecurrenceRunSchedule'
      dbakz               as RecurrenceSchedule,
      xfwhw               as AmountInNonTransCrcyIsTrnsfd,
      xsfhw               as TaxAmtInNonTransCrcyIsTrnsfd,
      xbllt               as RecrrgJournalEntryTextIsTrnsfd,
      recurrence_type     as RecurrenceType,
      frequency           as RecurrenceFrequency,
      occur_day_type      as OccurrenceType,
      occur_day           as OccurrenceDayByRecurrenceType,
      first_occur_date    as FirstOccurrenceDate,
      end_by_type         as RecurrenceEndType,
      last_occur_date     as LastOccurrenceDate,
      number_of_occur     as NumberOfRecurrences,
      blocked_for_posting as PostingIsBlocked,
      recur_schedule_used as RecurrenceScheduleIsUsed,
      lognumber           as ApplicationLog,

      // Associations:
      _CompanyCode,
      _RecurrenceRunSchedule
}
//where
//  created_in_sfin = 'X'
```
