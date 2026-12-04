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

Timeline Zooming allows users to switch between different Timeline views and levels of detail without leaving the Scheduler. Users can move seamlessly from a high-level schedule overview to a more detailed time-based view using predefined zoom levels.

Timeline Zooming is useful when users need to quickly switch between long-range planning and detailed scheduling within the same timeline.

## Configure Timeline Zooming

Timeline Zooming is enabled by defining one or more presets in the [`zoomLevels`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevels) collection. Each preset represents a Timeline configuration with its own view, interval, and timescale settings.

The `zoomLevels` collection supports the following fields:

| Field | Type | Description |
|-------|------|-------------|
| `key` | String | Unique identifier of the preset. Required. |
| `option` | String | Timeline view the preset renders. Use `TimelineDay`, `TimelineWeek`, `TimelineWorkWeek`, `TimelineMonth`, or `TimelineYear`. |
| `displayName` | String | Display text of the preset. |
| `interval` | Number | Number of days, weeks, or months the view spans, as in the [`views`](https://ej2.syncfusion.com/documentation/api/schedule/views#interval) property. |
| `cellWidth` | Number | Pixel width of each Timeline column in this preset. |
| `timeScale` | Object | Time slot settings (`enable`, `interval`, `slotCount`) for the day-based presets. |
| `orientation` | String | Orientation of the `TimelineYear` preset. Only `Vertical` is accepted. |

Use the [`zoomLevel`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevel) property to define the initially active preset. When no valid preset is specified, the Scheduler uses the first preset in the collection.

Users can navigate between zoom levels using Ctrl + mouse wheel or pinch gestures. Zooming follows the order in which presets are defined within the zoomLevels collection.

The following example defines Month, Week, and Day presets and initially displays the Month preset.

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

## See Also

* [Views](./views)
* [Timeline Header Rows](./header-rows)
* [Timescale Customization](./timescale)
* [Event Placement](./event-placement)
