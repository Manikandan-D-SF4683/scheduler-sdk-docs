---
layout: post
title: Fixed Rows in JavaScript Scheduler | Syncfusion
description: Learn how to pin resource rows at the top of Timeline views, customize the separator, and handle pin and unpin events in the Syncfusion JavaScript Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Fixed Rows in JavaScript Scheduler

Fixed rows keep resource rows pinned at the top of Timeline views while the remaining rows continue to scroll vertically. This helps users keep important resources visible and compare them with other resources during navigation.

Use fixed rows when certain resources need to remain in view, such as meeting rooms, support teams, critical equipment, or personal schedules.

To enable fixed rows, inject the `FixedRows` module, configure resource grouping, and set `enable` to `true` in the `fixedRows` property of the [`group`](https://ej2.syncfusion.com/documentation/api/schedule/group) configuration. Fixed rows are available in Timeline Day, Timeline Week, Timeline Work Week, Timeline Month, and Timeline Year views with Vertical orientation.

Resources whose [`fixedField`](https://ej2.syncfusion.com/documentation/api/schedule/resources#fixedfield) value is set to `true` are initially displayed in the fixed region. Users can also pin or unpin rows dynamically during interaction. At least one resource row always remains in the scrollable region.

The `fixedRows` object supports the following options:

| Option | Default | Description |
|--------|---------|-------------|
| `enable` | `false` | Turns the fixed region on. When `false`, all rows scroll together. |
| `showSeparator` | `true` | Shows a separator between the fixed and scrolling rows while at least one fixed row is visible. |
| `separatorTemplate` | `null` | Replaces the plain separator with one full-width row. |
| `separatorPanelTemplate` | `null` | Template for the part of the separator under the resource column. This part does not scroll horizontally. |
| `separatorTimeTemplate` | `null` | Template for the part of the separator under the time slots. This part scrolls with the time axis. |

A group configuration can be defined at the Scheduler level or for an individual view. When configured for a view, the view-level setting takes precedence.

The following example enables fixed rows for grouped resources. Manager resources are initially pinned, and users can pin or unpin rows through the resource header.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs2/index.html %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs2/es5-datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs2" %}

## See Also

* [Resources and Grouping](./resources)
* [Row Auto Height](./row-auto-height)
* [Module Injection](./module-injection)
