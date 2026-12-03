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

Fixed rows keep chosen resource rows pinned at the top of a Timeline view while the remaining rows scroll vertically. Pinned rows stay visible, so users can compare them with any other resource.

Use fixed rows when some resources must always be in sight, for example a main meeting room, an on-call team, or your own calendar next to a long list of colleagues.

To use fixed rows, inject the `FixedRows` module, group the Scheduler by resources, and set `fixedRows.enable` to `true` in the [`group`](https://ej2.syncfusion.com/documentation/api/schedule/group) property. Fixed rows work in the Timeline Day, Week, Work Week, Month, and Year views with `Vertical` orientation. Resources whose [`fixedField`](https://ej2.syncfusion.com/documentation/api/schedule/resources#fixedfield) value is `true` (default field `Fixed`) start pinned, and pinning a parent also pins its subtree. At least one row always stays in the scrolling region.

The `fixedRows` object in `group` supports these options:

| Option | Default | Description |
|--------|---------|-------------|
| `enable` | `false` | Turns the fixed region on. When `false`, all rows scroll together. |
| `showSeparator` | `true` | Shows a separator between the fixed and scrolling rows while at least one fixed row is visible. |
| `separatorTemplate` | `null` | Replaces the plain separator with one full-width row. |
| `separatorPanelTemplate` | `null` | Template for the part of the separator under the resource column. This part does not scroll horizontally. |
| `separatorTimeTemplate` | `null` | Template for the part of the separator under the time slots. This part scrolls with the time axis. |

You can set `group` on the Scheduler or on a single entry in [`views`](https://ej2.syncfusion.com/documentation/api/schedule/views). A view setting overrides the Scheduler setting for that view.

Users pin and unpin rows from controls placed in a [`resourceHeaderTemplate`](https://ej2.syncfusion.com/documentation/api/schedule/views#resourceheadertemplate). The template data provides `isFixed`, `canPin`, `canUnpin`, `pin()`, and `unpin()`. The separator templates receive `count` and `fixedResources`.

The following example adds a pin and unpin button to each resource header and a text strip as the separator.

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
