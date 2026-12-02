---
layout: post
title: Event Spacing in Vue Scheduler | Syncfusion
description: Learn how to control the space around and between appointments using event spacing in the Syncfusion Vue Scheduler.
platform: scheduler-sdk
control: Scheduler
documentation: ug
domainurl: https://help.syncfusion.com/scheduler-sdk
---

# Event Spacing in Vue Scheduler

Event spacing controls the amount of space around and between appointments without changing their time positions. It applies along the stacking axis: columns in the Day, Week, and Work Week views, and lanes in the all-day row, Month, Timeline, and Timeline Year views. It is ignored in the Agenda, Year, and Month Agenda views.

The [`eventSpacing`](https://ej2.syncfusion.com/vue/documentation/api/schedule#eventspacing) property provides the following options:

| Property | Type | Default | Description |
|---|---|---|---|
| `gap` | `number` | `null` | Adds space between adjacent appointments on the stacking axis. |
| `leadingSpace` | `number` | `null` | Reserves space before the first appointment column or lane in a track. |
| `trailingSpace` | `number` | `null` | Reserves space after the last appointment column or lane in a track. |

All spacing values are CSS pixels. Set a field to `null` to use the built-in spacing for the active view. The reserved space belongs to the cell beneath it, so clicking, tapping, or dropping in the space acts on that cell.

The following example applies a 4-pixel gap and reserves 10 pixels before and 20 pixels after each track in the vertical Week and Timeline Week views with a single level of resource grouping. It sets [`rowAutoHeight`](https://ej2.syncfusion.com/vue/documentation/api/schedule#rowautoheight) to `true` so that the timeline rows grow to show the spacing between stacked appointments.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/scheduler-sdk/vue/schedule/event-spacing-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/scheduler-sdk/vue/schedule/event-spacing-cs1/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="datasource.js" %}
{% include code-snippet/scheduler-sdk/vue/schedule/event-spacing-cs1/datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/vue/schedule/event-spacing-cs1" %}
