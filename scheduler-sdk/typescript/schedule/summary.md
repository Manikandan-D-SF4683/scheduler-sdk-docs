---
layout: post
title: Summary in TypeScript Scheduler | Syncfusion
description: Learn how to configure summary rows, summary columns, and group summaries in the Syncfusion TypeScript Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Summary in TypeScript Scheduler

The Scheduler provides summary rows, summary columns, and group summaries for displaying application-defined values such as appointment counts or durations. A summary row appears at the bottom of the content area, a summary column appears at its trailing edge, and a group summary turns parent resource rows into summary bands in Timeline views with hierarchical resource grouping.

Inject the `Summary` module to render any summary. Supply values through the [`renderSummaryCell`](https://ej2.syncfusion.com/documentation/api/schedule#rendersummarycell) event or the `template` option of the corresponding `summaryRow`, `summaryColumn`, or `groupSummary` configuration. Use `summaryCellClick` to respond to clicks, `refreshSummary` to update values after data changes, and `getSummaryCellDetails` to retrieve details of a summary cell. All summaries are disabled by default and can be configured at the Scheduler level or overridden for an individual view through `views`.

## Summary row and column

A summary row and summary column add cells to the Scheduler content. They work in Timeline and vertical Day, Week, Work Week, and Month views, and in resource-oriented Timeline Year views, whether resources are configured or grouped. Enable them with [`summaryRow`](https://ej2.syncfusion.com/documentation/api/schedule#summaryrow) and [`summaryColumn`](https://ej2.syncfusion.com/documentation/api/schedule#summarycolumn).

In vertical Day, Week, and Work Week views, a summary row cell aligns with each date column; in vertical Month view, each cell represents a weekday column. In Timeline views, `cellUnit` controls the time range of each cell:

| Timeline view | Allowed values | Default |
|---|---|---|
| Timeline Day | `Slot`, `Hour`, `Date` | `Hour` when the slot duration divides evenly into an hour; otherwise `Date` |
| Timeline Week | `Slot`, `Hour`, `Date`, `Week` | `Date` |
| Timeline Work Week | `Slot`, `Hour`, `Date`, `Week` | `Date` |
| Timeline Month | `Slot`, `Hour`, `Date`, `Week`, `Month` | `Date` |
| Timeline Year with resources as rows | `Month`, `Year` | `Month` |

An unsupported value falls back to the view default. In vertical Day, Week, and Work Week views, the summary column `cellUnit` accepts `Slot` or `MajorSlot`, and the column includes a cell aligned with the all-day row. In vertical Month view, each summary column cell aligns with a week row. In RTL layout, the summary column appears on the left.

```ts
const scheduleObj: Schedule = new Schedule({
    summaryRow: { enable: true },
    summaryColumn: { enable: true, cellUnit: 'Slot' },
    views: [
        { option: 'Week', summaryRow: { enable: true } },
        { option: 'TimelineWeek', summaryRow: { enable: true, cellUnit: 'Date' } }
    ]
});
```

Use `template` to customize cells, `labelTemplate` for the row or column label, and `totalTemplate` for the grand total at the corner where the row and column meet. The `eventData` argument of `renderSummaryCell` contains the raw event records after recurrence expansion, timezone processing, and filtering; it is empty in `Initial` mode.

```ts
renderSummaryCell: (args: RenderSummaryCellEventArgs) => {
    if (args.mode === 'Initial') {
        args.text = 'Loading';
        return;
    }
    args.text = `${args.eventData.length} events`;
}
```

The following sample enables both summaries in the vertical Week and Timeline Week views. Switch views to see the layout in both orientations.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/summary-row-and-column-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/summary-row-and-column-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/typescript/schedule/summary-row-and-column-cs1" %}

## Group summary

A group summary converts the parent rows of selected resource levels in Timeline views into summary bands without adding extra rows. Each parent row displays summary cells for the complete group, including all descendant resources, while child rows continue to display appointments normally. Configure it with [`groupSummary`](https://ej2.syncfusion.com/documentation/api/schedule#groupsummary), which requires hierarchical resource grouping.

Use `resources` to select the resource names whose parent rows become bands. A name must match an entry in `group.resources`; unknown names and the final leaf level are ignored. When `resources` is omitted or empty, every grouped level that has child levels becomes a group summary level. The `cellUnit` values match those of the summary row in Timeline views (Timeline Year allows `Month` and `Year`).

```ts
groupSummary: {
    enable: true,
    resources: ['Buildings'],
    cellUnit: 'Date',
    template: '<strong>Group summary</strong>'
},
renderSummaryCell: (args: RenderSummaryCellEventArgs) => {
    if (args.renderType === 'GroupSummary') {
        args.text = `${args.eventData.length} events`;
    }
}
```

The `summaryCellClick` event also reports group summary cells with `renderType` set to `GroupSummary`. The parent resource row hides the appointments that belong directly to that band, and group summary rows are excluded from summary row and grand-total calculations. When hierarchical grouping is absent, `groupSummary` is ignored.

The following sample combines a group summary with a summary row and summary column.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/group-summary-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/group-summary-cs1/index.html %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/scheduler-sdk/typescript/schedule/group-summary-cs1/datasource.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/typescript/schedule/group-summary-cs1" %}
