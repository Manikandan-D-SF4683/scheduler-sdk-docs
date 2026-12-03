---
layout: post
title: Summary in Vue Scheduler | Syncfusion
description: Learn how to configure summary rows, summary columns, and group summaries in the Syncfusion Vue Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Summary in Vue Scheduler

The Scheduler provides summary rows, summary columns, and group summaries for displaying application-defined values such as appointment counts or durations. A summary row appears at the bottom of the content area, a summary column appears at its trailing edge, and a group summary turns parent resource rows into summary bands in Timeline views with hierarchical resource grouping.

Provide the `Summary` module through the `provide` option to render any summary. Supply values through the [`renderSummaryCell`](https://ej2.syncfusion.com/vue/documentation/api/schedule#rendersummarycell) event or the `template` option of the corresponding `summaryRow`, `summaryColumn`, or `groupSummary` configuration. Use `summaryCellClick` to respond to clicks, `refreshSummary` to update values after data changes, and `getSummaryCellDetails` to retrieve details of a summary cell. All summaries are disabled by default and can be configured.

## Summary row and column

A summary row and summary column add cells to the Scheduler content. They work in Timeline and vertical Day, Week, Work Week, and Month views, and in resource-oriented Timeline Year views, whether resources are configured or grouped. Enable them with [`summaryRow`](https://ej2.syncfusion.com/vue/documentation/api/schedule#summaryrow) and [`summaryColumn`](https://ej2.syncfusion.com/vue/documentation/api/schedule#summarycolumn).

In vertical Day, Week, and Work Week views, a summary row cell aligns with each date column; in vertical Month view, each cell represents a weekday column. In Timeline views, `cellUnit` controls the time range of each cell:

| Timeline view | Allowed values | Default |
|---|---|---|
| Timeline Day | `Slot`, `Hour`, `Date` | `Hour` when the slot duration divides evenly into an hour; otherwise `Date` |
| Timeline Week | `Slot`, `Hour`, `Date`, `Week` | `Date` |
| Timeline Work Week | `Slot`, `Hour`, `Date`, `Week` | `Date` |
| Timeline Month | `Slot`, `Hour`, `Date`, `Week`, `Month` | `Date` |
| Timeline Year with resources as rows | `Month`, `Year` | `Month` |

Use `template` to customize cells, `labelTemplate` for the row or column label, and `totalTemplate` for the grand total at the corner where the row and column meet. The `eventData` argument of `renderSummaryCell` contains the raw event records after recurrence expansion, timezone processing, and filtering; it is empty in `Initial` mode.

The following sample enables both summaries in the vertical Week and Timeline Week views. Switch views to see the layout in both orientations.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/scheduler-sdk/vue/schedule/summary-row-and-column-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/scheduler-sdk/vue/schedule/summary-row-and-column-cs1/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="datasource.js" %}
{% include code-snippet/scheduler-sdk/vue/schedule/summary-row-and-column-cs1/datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/vue/schedule/summary-row-and-column-cs1" %}

## Group summary

A group summary converts the parent rows of selected resource levels in Timeline views into summary bands without adding extra rows. Each parent row displays summary cells for the complete group, including all descendant resources, while child rows continue to display appointments normally. Configure it with [`groupSummary`](https://ej2.syncfusion.com/vue/documentation/api/schedule#groupsummary), which requires hierarchical resource grouping.

Use `resources` to select the resource names whose parent rows become bands. A name must match an entry in `group.resources`; unknown names and the final leaf level are ignored. When `resources` is omitted or empty, every grouped level that has child levels becomes a group summary level. The `cellUnit` values match those of the summary row in Timeline views (Timeline Year allows `Month` and `Year`).

The `summaryCellClick` event also reports group summary cells with `renderType` set to `GroupSummary`. The parent resource row hides the appointments that belong directly to that band, and group summary rows are excluded from summary row and grand-total calculations. When hierarchical grouping is absent, `groupSummary` is ignored.

The following sample combines a group summary with a summary row and summary column.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/scheduler-sdk/vue/schedule/group-summary-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/scheduler-sdk/vue/schedule/group-summary-cs1/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="datasource.js" %}
{% include code-snippet/scheduler-sdk/vue/schedule/group-summary-cs1/datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/vue/schedule/group-summary-cs1" %}
