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

Timeline Zooming is enabled by defining one or more presets in the [`zoomLevels`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevels) collection. Each zoom level represents a Timeline view configuration. When users zoom in or out, the Scheduler switches between these predefined levels in the order they are defined.

The [`cellWidth`](https://ej2.syncfusion.com/documentation/api/schedule/views#cellwidth) property can be used to control the visual scale of each zoom level. By gradually increasing the cell width or switching between Timeline views with different levels of detail, you can create a smooth zooming experience.

Use the [`zoomLevel`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevel) property to define the initially active preset. When no valid preset is specified, the Scheduler uses the first preset in the collection.

Users can navigate between zoom levels using Ctrl + mouse wheel or pinch gestures. Zooming follows the order in which presets are defined within the `zoomLevels` collection.

The following example uses multiple zoom levels with increasing `cellWidth` values for Timeline Month, Timeline Week, and Timeline Day views. Zooming first expands the current view and then transitions to the next level of detail. The initial zoom level is set to the first Timeline Month preset.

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
