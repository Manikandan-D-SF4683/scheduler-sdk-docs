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

Timeline Zooming is enabled by defining one or more presets in the [`zoomLevels`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevels) collection. Each zoom level represents a Timeline view configuration, identified by a unique `key` and the Timeline view it renders through `option`.

Timeline Zooming reuses the existing Timeline view rendering logic. It does not introduce its own view settings, so the Timeline view settings you already use, such as `interval`, `timeScale`, and `cellWidth`, continue to work within a zoom level. See [Views](./views) and [Timescale Customization](./timescale) for the available settings.

In the sample, `cellWidth` is the main property used to show zooming. Each Timeline view has three zoom levels with increasing cell widths (40, 80, and 120). Zooming in widens the cells within the same view first, and then moves on to the next view: Timeline Month, then Timeline Week, then Timeline Day.

Use the [`zoomLevel`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevel) property to define the initially active preset. When no valid preset is specified, the Scheduler uses the first preset in the collection.

Users can navigate between zoom levels using Ctrl + mouse wheel or pinch gestures. Zooming follows the order in which presets are defined within the zoomLevels collection.

The following example defines three zoom levels for each of the Timeline Month, Week, and Day views and initially displays the first Month level.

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
