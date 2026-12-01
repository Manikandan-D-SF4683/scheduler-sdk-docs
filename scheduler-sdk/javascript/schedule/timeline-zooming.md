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

The Scheduler skips a preset and logs a console warning when it has no `key`, repeats a `key`, or uses an `option` that is not a Timeline view. `TimelineYear` presets without `orientation: 'Vertical'` are also skipped.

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

## Zoom order

The order of `zoomLevels` is the zoom order. Put the broadest preset first and the finest preset last. For example, order the presets Month, Week, Day.

- Zooming in moves toward the end of the list (finer detail).
- Zooming out moves toward the start of the list (broader range).
- Zooming past the first or last preset does nothing and raises no event.

## Select the active preset

Set [`zoomLevel`](https://ej2.syncfusion.com/documentation/api/schedule#zoomlevel) to the `key` of a preset to make it active.

- If `zoomLevel` is not set, the Scheduler selects the first valid preset.
- If `zoomLevel` does not match any preset, the Scheduler logs a console warning and selects the first valid preset.
- To change the preset at run time, assign a new key and call `dataBind()`.

The active preset replaces the current view. The header view switcher stays as configured and does not list the presets.

## Zoom with the mouse and touch

| Input | Action |
|-------|--------|
| Ctrl + mouse wheel up | Zoom in to the next finer preset. |
| Ctrl + mouse wheel down | Zoom out to the next broader preset. |
| Two-finger pinch out | Zoom in to the next finer preset. |
| Two-finger pinch in | Zoom out to the next broader preset. |

The date under the mouse pointer or the pinch midpoint stays in view after the change, and the vertical scroll position is kept. The Scheduler ignores zoom input while a drag, resize, or other interaction is in progress.

## Zoom change event

Each preset change raises the [`actionBegin`](https://ej2.syncfusion.com/documentation/api/schedule#actionbegin) and [`actionComplete`](https://ej2.syncfusion.com/documentation/api/schedule#actioncomplete) events with `requestType` set to `zoomChange`. The same events are raised for zoom changes made with `zoomLevel`.

| Event | Arguments |
|-------|-----------|
| `actionBegin` | `requestType`, `previousLevel` (key before the change), `currentLevel` (key after the change), and `cancel`. |
| `actionComplete` | `requestType` and `currentLevel`. |

Set `cancel` to `true` in `actionBegin` to keep the current preset. The following example adds a slider that selects the preset through `zoomLevel`. It also updates the slider from `actionComplete`, so the slider follows Ctrl + mouse wheel and pinch zoom.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/timeline-zoom-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/timeline-zoom-cs2/index.html %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/timeline-zoom-cs2/es5-datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/timeline-zoom-cs2" %}

## Column width

Timeline Zooming works with [`cellWidth`](https://ej2.syncfusion.com/documentation/api/schedule/views#cellwidth). A preset's `cellWidth` sets the pixel width of each Timeline column in that preset. A larger value gives wider columns and more room for appointments. A smaller value fits more time on screen.

When a preset has no `cellWidth`, the Scheduler calculates the width from the available space. Outside Timeline Zooming, you can set `cellWidth` directly in a [`views`](https://ej2.syncfusion.com/documentation/api/schedule/views) object.

## Event placement in zoom presets

Each preset follows the [event placement](./event-placement) rules of its Timeline view. With the default settings, Timeline Day, Week, and Work Week presets that show a time scale use `Exact` placement, so appointments grow or shrink with the column width. Timeline Month and Timeline Year presets use `Slot` placement. Set [`eventSettings.placement`](https://ej2.syncfusion.com/documentation/api/schedule/eventSettings#placement) to apply one mode to every preset.

## Limitations

- Only Timeline views are valid preset options.
- `TimelineYear` presets must set `orientation` to `Vertical`.
- Presets do not appear as buttons in the header. Provide your own control, such as the slider above, if users need one.

## See Also

* [Views](./views)
* [Timeline Header Rows](./header-rows)
* [Timescale Customization](./timescale)
* [Event Placement](./event-placement)
