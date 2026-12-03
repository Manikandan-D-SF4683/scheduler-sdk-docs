---
layout: post
title: Timeline Zooming in JavaScript Scheduler | Syncfusion
description: Learn how to configure zoom levels, switch between Timeline presets, and use Ctrl + mouse wheel and pinch zoom in the Syncfusion JavaScript Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Timeline Zooming in JavaScript Scheduler

Timeline Zooming lets users change the time range and detail of a Timeline view without leaving the Scheduler. You define an ordered list of zoom presets. Each preset is a Timeline layout, such as a month with narrow columns or a day with hourly slots. Users move between presets with Ctrl + mouse wheel or a pinch gesture. Your code can switch presets through a property.

Use Timeline Zooming when users need both an overview and detailed planning in the same schedule, for example to scan a month of bookings and then inspect a single day.

## Enable Timeline Zooming

Timeline Zooming is on when the [`zoomLevels`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevels) collection has at least one preset. An empty or unset collection turns the feature off.

Each preset supports these fields:

| Field | Type | Description |
|-------|------|-------------|
| `key` | String | Unique identifier of the preset. Required. |
| `option` | String | Timeline view the preset renders. Use `TimelineDay`, `TimelineWeek`, `TimelineWorkWeek`, `TimelineMonth`, or `TimelineYear`. |
| `displayName` | String | Display text of the preset. |
| `interval` | Number | Number of days, weeks, or months the view spans, as in the [`views`](https://ej2.syncfusion.com/documentation/api/schedule/views#interval) property. |
| `cellWidth` | Number | Pixel width of each Timeline column in this preset. |
| `timeScale` | Object | Time slot settings (`enable`, `interval`, `slotCount`) for the day-based presets. |
| `orientation` | String | Orientation of the `TimelineYear` preset. Only `Vertical` is accepted. |

Set [`zoomLevel`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevel) to the `key` of a preset to make it active. If it is not set or does not match, the first valid preset is used. Presets are ordered from the broadest to the finest: Ctrl + mouse wheel up or a two-finger pinch out zooms in, and Ctrl + mouse wheel down or a pinch in zooms out.

The following example defines Month, Week, and Day presets and starts on the Month preset.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/timeline-zoom-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/timeline-zoom-cs1/index.html %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/timeline-zoom-cs1/es5-datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/timeline-zoom-cs1" %}

> Inject the Timeline modules that the presets use. `TimelineViews` covers Timeline Day, Week, and Work Week. Add `TimelineMonth` and `TimelineYear` when a preset uses them. The zoom feature itself needs no separate module.

## See Also

* [Views](./views)
* [Timeline Header Rows](./header-rows)
* [Timescale Customization](./timescale)
* [Event Placement](./event-placement)
