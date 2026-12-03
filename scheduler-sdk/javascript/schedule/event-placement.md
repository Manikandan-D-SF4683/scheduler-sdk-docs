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

## Default behavior

When no value is set, the Scheduler picks a mode for each view:

| View | Default mode |
|------|--------------|
| Timeline Day, Timeline Week, Timeline Work Week with the time scale enabled | `Exact` |
| Timeline Day, Timeline Week, Timeline Work Week with the time scale disabled | `Slot` |
| Timeline Month, Timeline Year, Month | `Slot` |

## Configure event placement

Set the mode for every supported view with [`eventSettings.placement`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings#placement), or for a single view with [`views[].eventPlacement`](https://ej2.syncfusion.com/documentation/api/schedule/views#eventplacement). The Scheduler uses the first valid value in this order: `views[].eventPlacement` of the active view, `eventSettings.placement`, then the default of the view. A value other than `Exact` or `Slot` is ignored with a console warning.

Event placement applies to the Timeline Day, Week, Work Week, Month, and Year views, and to the Month view. Other views ignore it. In Timeline Day, Week, and Work Week, `Exact` depends on the time scale. In Timeline Month and Month, `Exact` places the appointment by its time of day inside the day cell. Enable [`enableTooltip`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings#enabletooltip) in `eventSettings` to read the exact start and end times of short appointments.

The following example sets `Exact` for Timeline Month and Month.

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

## See Also

* [Appointments](./appointments)
* [Timeline Zooming](./timeline-zooming)
* [Timescale Customization](./timescale)
