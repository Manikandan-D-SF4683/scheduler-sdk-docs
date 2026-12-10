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

Event placement determines how appointments are rendered in Scheduler Timeline and Month views. Appointments can be displayed according to their actual start and end time or expanded to occupy the entire slots they intersect.

## Placement modes

| Mode | Behavior |
|------|----------|
| `Exact` | Renders appointments according to their actual start and end time within a slot. |
| `Slot` | Expands appointments to fully occupy every slot they intersect. |

Use Exact when visualizing precise appointment duration is important. Use Slot when a uniform grid-based layout is preferred.

## Configure event placement

Use the [`placement`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings#placement) property in `eventSettings` to configure the default event placement behavior. To override the behavior for a specific view, use the [`eventPlacement`](https://ej2.syncfusion.com/documentation/api/schedule/views#eventplacement) property within that view configuration.

In the following example, `Exact` placement is configured globally through `eventSettings.placement`, so the Timeline Month view uses it. The Month view overrides the global behavior with `eventPlacement: 'Slot'`. This shows how a view-specific setting takes precedence over the default placement.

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
