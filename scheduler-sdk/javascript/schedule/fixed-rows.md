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

## Enable fixed rows

1. Inject the `FixedRows` module.
2. Group the Scheduler by resources.
3. Set `fixedRows.enable` to `true` in the [`group`](https://ej2.syncfusion.com/documentation/api/schedule/group) property.
4. Mark the rows to pin with the [`fixedField`](https://ej2.syncfusion.com/documentation/api/schedule/resources#fixedfield) of the resource data.

The `fixedRows` object in `group` supports these options:

| Option | Default | Description |
|--------|---------|-------------|
| `enable` | `false` | Turns the fixed region on. When `false`, all rows scroll together. |
| `showSeparator` | `true` | Shows a separator between the fixed and scrolling rows while at least one fixed row is visible. |
| `separatorTemplate` | `null` | Replaces the plain separator with one full-width row. |
| `separatorPanelTemplate` | `null` | Template for the part of the separator under the resource column. This part does not scroll horizontally. |
| `separatorTimeTemplate` | `null` | Template for the part of the separator under the time slots. This part scrolls with the time axis. |

You can set `group` on the Scheduler or on a single entry in [`views`](https://ej2.syncfusion.com/documentation/api/schedule/views). A view setting overrides the Scheduler setting for that view.

The following example pins the North building, along with its rooms, when the Scheduler loads.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs1/index.html %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs1/es5-datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://helpstaging.syncfusion.com/code-snippet/scheduler-sdk/javascript/schedule/fixed-rows-cs1" %}

## Supported views

Fixed rows work in Timeline Day, Timeline Week, Timeline Work Week, Timeline Month, and Timeline Year with `Vertical` orientation. Other views, and the compact (adaptive) group layout on small screens, show all rows in one scrolling region.

## Pin resources with fixedField

The `fixedField` option of a resource names the data field that marks a row as fixed. The default field name is `Fixed`. A resource with `true` in that field starts in the fixed region.

- The Scheduler only reads this field. It never writes the pin state back to your data.
- Pinning a parent resource pins its whole subtree. In the example, pinning North also pins North 1 and North 2.
- A child row can be pinned on its own.
- At least one row always stays in the scrolling region. The Scheduler does not pin the last scrolling row.

## Pin and unpin from the resource header

Users pin and unpin rows from controls that you add to the resource header. Define a [`resourceHeaderTemplate`](https://ej2.syncfusion.com/documentation/api/schedule/views#resourceheadertemplate) for the view. The template data carries these fields:

| Field | Description |
|-------|-------------|
| `isFixed` | `true` when the row is in the fixed region. |
| `fixedIndex` | Zero-based position of the row in the fixed region. |
| `canPin` | `true` when the row can be pinned now. |
| `canUnpin` | `true` when the row is the root of a fixed block and can be unpinned. |
| `path` | Names of the parent resources, outermost first. |
| `pin()` | Pins the row together with its subtree. |
| `unpin()` | Returns the fixed block to the scrolling region. |

Use `canPin` and `canUnpin` to disable a button that would have no effect.

## Separator

The separator marks the boundary between the two regions. It appears while at least one fixed row is visible. Set `showSeparator` to `false` to hide it.

To show your own content, use the separator templates. Use `separatorTemplate` for one full-width row, or use `separatorPanelTemplate` and `separatorTimeTemplate` to fill the two parts separately. The template data includes `count` (the number of fixed rows) and `fixedResources` (the fixed resources).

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

## Get the fixed resources

Call [`getFixedResources`](https://ej2.syncfusion.com/documentation/api/schedule#getfixedresources) to read the resources that are in the fixed region, in region order. It returns an empty array in non-Timeline views, when `fixedRows.enable` is `false`, and when the `FixedRows` module is not injected.

```js
var fixed = scheduleObj.getFixedResources();
fixed.forEach(function (item) {
    console.log(item.resourceData.Text);
});
```

## Fix and unfix events

Pinning and unpinning raise the [`actionBegin`](https://ej2.syncfusion.com/documentation/api/schedule#actionbegin) and [`actionComplete`](https://ej2.syncfusion.com/documentation/api/schedule#actioncomplete) events.

| `requestType` | Raised | Description |
|---------------|--------|-------------|
| `resourceFix` | `actionBegin` | Before a row is pinned. Can be canceled. |
| `resourceFixed` | `actionComplete` | After a row is pinned. |
| `resourceUnfix` | `actionBegin` | Before a row is unpinned. Can be canceled. |
| `resourceUnfixed` | `actionComplete` | After a row is unpinned. |

The event arguments provide:

| Argument | Description |
|----------|-------------|
| `fixedResources` | Resources that this action pins or unpins. |
| `fixedIndex` | Position of the change in the fixed region. |
| `previousFixedResources` | Fixed resources before the change. |
| `currentFixedResources` | Fixed resources after the change. |
| `isUserInitiated` | `true` when the user caused the change. |
| `cause` | `user` for a pin or unpin action. `dataRefresh` when the fixed state changes because the data was refreshed. |

Set `cancel` to `true` in `actionBegin` to stop a pin or unpin.

## Limitations

- Fixed rows need the `FixedRows` module and resource grouping.
- The feature does not apply to non-Timeline views.
- The Scheduler does not store the pin state. Save it in your data source if it must persist.

## See Also

* [Resources and Grouping](./resources)
* [Row Auto Height](./row-auto-height)
* [Module Injection](./module-injection)
