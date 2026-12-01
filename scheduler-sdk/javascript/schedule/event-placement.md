---
layout: post
title: Event Placement in JavaScript Scheduler | Syncfusion
description: Learn how to control whether appointments are placed by exact time or fill whole slots in Timeline and Month views of the Syncfusion JavaScript Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Event Placement in JavaScript Scheduler

Event placement controls how an appointment is positioned and sized inside the cells of a Timeline or Month view. The Scheduler can draw an appointment at its exact start and end time, or stretch it to cover every slot it touches.

Use `Exact` when users need to read the real duration of an appointment from its position, for example a 09:15 to 10:45 meeting. Use `Slot` when a uniform grid is easier to scan, for example a booking board where every appointment occupies whole cells.

## Placement modes

| Mode | Behavior |
|------|----------|
| `Exact` | Positions and sizes the appointment by its start and end time inside the cell. An appointment that starts at 09:15 begins a quarter of the way into the 09:00 slot. |
| `Slot` | Makes the appointment fill every slot it touches. An appointment from 09:15 to 10:45 fills the 09:00 and 10:00 slots completely. |

With `Exact`, dragging and resizing also follow the time position inside the cell.

## Supported views

Event placement applies to the Timeline Day, Timeline Week, Timeline Work Week, Timeline Month, and Timeline Year views, and to the Month view. Day, Week, Work Week, Year, and Agenda views ignore the setting.

## Default behavior

When no value is set, the Scheduler picks a mode for each view:

| View | Default mode |
|------|--------------|
| Timeline Day, Timeline Week, Timeline Work Week with the time scale enabled | `Exact` |
| Timeline Day, Timeline Week, Timeline Work Week with the time scale disabled | `Slot` |
| Timeline Month, Timeline Year, Month | `Slot` |

## Configuration options and precedence

You can set the mode in two places:

| Property | Scope |
|----------|-------|
| [`eventSettings.placement`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings#placement) | Applies to every supported view. |
| [`views[].eventPlacement`](https://ej2.syncfusion.com/documentation/api/schedule/views#eventplacement) | Applies to one view only. |

The Scheduler resolves the mode in this order and uses the first valid value:

1. `views[].eventPlacement` of the active view.
2. `eventSettings.placement`.
3. The default of the view.

A value other than `Exact` or `Slot` is ignored with a console warning, and the next level in the list is used.

## Configure through eventSettings

Set [`placement`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings#placement) in [`eventSettings`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings) to use one mode in all supported views. The following example sets `Exact` for Timeline Week, Timeline Month, and Month. Timeline Month would use `Slot` by default. The appointments last 4 hours, 8 hours, 12 hours, 30 hours, a full day, and several days, so the difference from `Slot` is easy to see.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/event-placement-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/event-placement-cs1/index.html %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/event-placement-cs1/es5-datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/event-placement-cs1" %}

## Configure through views

Set [`eventPlacement`](https://ej2.syncfusion.com/documentation/api/schedule/views#eventplacement) in a [`views`](https://ej2.syncfusion.com/documentation/api/schedule/views) object to change the mode for that view only. The view value overrides `eventSettings.placement`. The following example uses `Slot` in Timeline Week and `Exact` in Timeline Month. The Month view keeps its default.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/event-placement-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/event-placement-cs2/index.html %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/event-placement-cs2/es5-datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/event-placement-cs2" %}

## Inspect exact timings with tooltips

Timeline Month shows each day as one cell. In this view, a short appointment can look almost the same in `Exact` and `Slot` placement, and its size does not show the exact start and end time. To read the real timings, set [`enableTooltip`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings#enabletooltip) to `true` in `eventSettings`.

```js
eventSettings: {
    dataSource: scheduleData,
    enableTooltip: true
}
```

Point to an appointment to see its start and end time. While you drag or resize an appointment, the tooltip shows the updated start and end time. This helps most with `Exact` placement, because you can confirm the time changes as you move or resize the appointment inside a day cell.

## View-specific behavior

- **Timeline Day, Week, Work Week:** `Exact` depends on the time scale. Without a time scale, use `Slot`.
- **Timeline Month and Month:** Each cell is a whole day. `Exact` places the appointment by its time of day inside that cell, and `Slot` fills the day cell.
- **Timeline Year:** `Slot` is the default. Set `Exact` explicitly to use it.
- **Timeline Zooming:** Each zoom preset follows these rules. See [Timeline Zooming](./timeline-zooming).

## Limitations

- Views other than the supported ones return no placement and ignore both properties.
- Narrow columns can make short `Exact` appointments hard to read. Increase [`cellWidth`](https://ej2.syncfusion.com/documentation/api/schedule/views#cellwidth) or switch to `Slot`.

## See Also

* [Appointments](./appointments)
* [Timeline Zooming](./timeline-zooming)
* [Timescale Customization](./timescale)
