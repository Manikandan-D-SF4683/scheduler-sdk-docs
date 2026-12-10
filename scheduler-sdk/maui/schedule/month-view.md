---
layout: post
title: Month View in .NET MAUI Scheduler control | Syncfusion®
platform: scheduler-sdk
description: Learn how to customize the appearance, date format, navigation, and display settings of the month view in the Syncfusion .NET MAUI Scheduler control.
control: SfScheduler
documentation: ug
keywords : .net maui scheduler, .net maui month view, .net maui month cell, .net maui month cell apperance, .net maui view header.
appliesto: UI Component Suite, Scheduler SDK
---

# Month View in .NET MAUI Scheduler

By default, the Month view displays the entire days of a particular month and current month initially. The current date color is differentiated from other dates of the current month, and also the color differentiation for dates will be applicable for the previous and next month dates.

By default, when an appointment is created through the Month view, it is considered to be created for an entire day.

N> The appointment views for each month cell will be updated depending on the month cell height. While resizing the layout, the following actions will be performed:
* If the appointment views overlap with month cell dates or do not fit into the month cell height, then the appointment view is changed from [AppointmentDisplayMode.Text](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthAppointmentDisplayMode.html#Syncfusion_Maui_Scheduler_SchedulerMonthAppointmentDisplayMode_Text) to [AppointmentDisplayMode.Indicator](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthAppointmentDisplayMode.html#Syncfusion_Maui_Scheduler_SchedulerMonthAppointmentDisplayMode_Indicator) view.
* If the indicator views overlap with month cell dates, then the indicator view is changed from [AppointmentDisplayMode.Indicator](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthAppointmentDisplayMode.html#Syncfusion_Maui_Scheduler_SchedulerMonthAppointmentDisplayMode_Indicator) to [AppointmentDisplayMode.None](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthAppointmentDisplayMode.html#Syncfusion_Maui_Scheduler_SchedulerMonthAppointmentDisplayMode_None).

## Appointment display mode

The scheduler month view appointment display can be handled by using the [AppointmentDisplayMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentDisplayMode) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). By default, `AppointmentDisplayMode` is set to `Text`.

You can set the month view appointments display as follows.

* [None](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthAppointmentDisplayMode.html#Syncfusion_Maui_Scheduler_SchedulerMonthAppointmentDisplayMode_None):  Appointment will not be displayed.
* [Indicator](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthAppointmentDisplayMode.html#Syncfusion_Maui_Scheduler_SchedulerMonthAppointmentDisplayMode_Indicator):  Appointment will be denoted as the circle.
* [Text](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthAppointmentDisplayMode.html#Syncfusion_Maui_Scheduler_SchedulerMonthAppointmentDisplayMode_Text):  Appointment subject will be displayed in the month cell.

{% tabs %}  
{% highlight XAML hl_lines="9" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView 
                           AppointmentDisplayMode="Indicator"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.AppointmentDisplayMode = SchedulerMonthAppointmentDisplayMode.Indicator;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![change-appointment-display-mode-in-maui-scheduler](images/month-view/change-appointment-display-mode-in-maui-scheduler.png)

N>
* [View scheduler appointment sample in GitHub](https://github.com/SyncfusionExamples/maui-scheduler-examples/tree/main/GettingStarted)
* [View business object sample in GitHub](https://github.com/SyncfusionExamples/maui-scheduler-examples/tree/main/BusinessObject)

## Appointment indicator count

The scheduler month view appointment indicator count allows you to customize the count of the appointment indicator by using the [AppointmentIndicatorCount](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorCount) property of the [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). By default, the [AppointmentIndicatorCount](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorCount) is set to 5.

{% tabs %}  
{% highlight XAML hl_lines="9" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month" >
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView AppointmentDisplayMode="Indicator" 
                                         AppointmentIndicatorCount="2"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.View = SchedulerView.Month;
        this.scheduler.MonthView.AppointmentDisplayMode = SchedulerMonthAppointmentDisplayMode.Indicator;
        this.scheduler.MonthView.AppointmentIndicatorCount = 2;
    }
}

{% endhighlight %}  
{% endtabs %}

![change-appointment-indicator-count-in-maui-scheduler](images/month-view/change-appointment-indicator-count-in-maui-scheduler.jpeg)

## Appointment indicator size

The scheduler month view allows you to customize the size of the appointment indicator by using the [AppointmentIndicatorSize](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorSize) property of the [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). By default, the [AppointmentIndicatorSize](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorSize) is set to 6d.

{% tabs %}  
{% highlight XAML hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month" >
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView AppointmentDisplayMode="Indicator" AppointmentIndicatorSize="10"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.View = SchedulerView.Month;
        this.scheduler.MonthView.AppointmentDisplayMode = SchedulerMonthAppointmentDisplayMode.Indicator;
        this.scheduler.MonthView.AppointmentIndicatorSize = 10;
    }
}

{% endhighlight %}  
{% endtabs %}

![change-appointment-indicator-size-in-maui-scheduler](images/month-view/appointment-indicator-size-maui-scheduler.png){:width="325" height="600" loading="lazy" .lazy .shadow-effect .section-padding .img-padding}

## Appointment indicator renderer mode

The scheduler month view allows you to customize the appointment indicator rendering mode by using the [AppointmentIndicatorRenderMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorRenderMode) property of the [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). The [AppointmentIndicatorRenderMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorRenderMode) property supports three different types: [Fill](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentIndicatorRenderMode.html#Syncfusion_Maui_Scheduler_AppointmentIndicatorRenderMode_Fill), [Stroke](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentIndicatorRenderMode.html#Syncfusion_Maui_Scheduler_AppointmentIndicatorRenderMode_Stroke) and [FillAndStroke](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentIndicatorRenderMode.html#Syncfusion_Maui_Scheduler_AppointmentIndicatorRenderMode_FillAndStroke). By default, the [AppointmentIndicatorRenderMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorRenderMode) is set to Fill.

{% tabs %}  
{% highlight XAML hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month" >
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView AppointmentIndicatorRenderMode="Stroke" AppointmentDisplayMode="Indicator" AppointmentIndicatorSize="15" AppointmentIndicatorCount="2" />
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.View = SchedulerView.Month;
        this.scheduler.MonthView.AppointmentDisplayMode = SchedulerMonthAppointmentDisplayMode.Indicator;
        this.scheduler.MonthView.AppointmentIndicatorRenderMode = AppointmentIndicatorRenderMode.Stroke;
        this.scheduler.MonthView.AppointmentIndicatorSize = 15;
        this.scheduler.MonthView.AppointmentIndicatorCount = 2;
    }
}

{% endhighlight %}  
{% endtabs %}

![appointment-renderer-mode-stroke-maui-scheduler](images/month-view/appointment-renderer-mode-stroke-maui-scheduler.png){:width="325" height="600" loading="lazy" .lazy .shadow-effect .section-padding .img-padding}

## Appointment indicator stroke thickness

The scheduler month view allows you to customize the appointment indicator stroke thickness by using the [AppointmentIndicatorStrokeThickness](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorStrokeThickness) property of the [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). By default, the [AppointmentIndicatorStrokeThickness](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentIndicatorStrokeThickness) is set to 1d.

{% tabs %}  
{% highlight XAML hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month" >
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView AppointmentIndicatorStrokeThickness="4" AppointmentDisplayMode="Indicator" AppointmentIndicatorSize="20" AppointmentIndicatorRenderMode="Stroke" />
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="13" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.View = SchedulerView.Month;
        this.scheduler.MonthView.AppointmentDisplayMode = SchedulerMonthAppointmentDisplayMode.Indicator;
        this.scheduler.MonthView.AppointmentIndicatorRenderMode = AppointmentIndicatorRenderMode.Stroke;
        this.scheduler.MonthView.AppointmentIndicatorSize = 20;
        this.scheduler.MonthView.AppointmentIndicatorStrokeThickness = 4;
    }
}

{% endhighlight %}  
{% endtabs %}

![appointment-indicator-stroke-thickness-maui-scheduler](images/month-view/appointment-indicator-stroke-thickness-maui-scheduler.png){:width="325" height="600" loading="lazy" .lazy .shadow-effect .section-padding .img-padding}

## Customize appointment height in Month view

Use the `AppointmentHeight` property to specify the height of appointments displayed in the Month View. The default value of `AppointmentHeight` is `-1`, which automatically calculates the appointment height as 1.5 times the appointment font size. When a custom value is specified, appointments are rendered using the configured height, and the number of visible appointments in a month cell is determined based on the appointment height and the available cell space.

{% tabs %}  
{% highlight XAML tabtitle="XAML" hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView AppointmentHeight="40"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="C#" hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.AppointmentHeight = 40;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![Customize-appointment-height-in-Month-view-in-.NET MAUI SfScheduler ](images/month-view/customize-appointment-height-in-month-view.png)

## Render appointments based on start and end times in month view

Appointments in the month view can be positioned and sized based on their start and end times by setting the [RenderAppointmentsBasedOnTime](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_RenderAppointmentsBasedOnTime) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) to `true`. By default, the value is `false`, and appointments are displayed across the full width of the corresponding day cells. This property works only when the [AppointmentDisplayMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AppointmentDisplayMode) is set to `Text`. With the `None` or `Indicator` display mode, appointments are not positioned by their start and end times.

{% tabs %}
{% highlight XAML hl_lines="9 10" %}

<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView
                            AppointmentDisplayMode="Text"
                            RenderAppointmentsBasedOnTime="True" />
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11 12" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.AppointmentDisplayMode = SchedulerMonthAppointmentDisplayMode.Text;
        scheduler.MonthView.RenderAppointmentsBasedOnTime = true;
        this.Content = scheduler;
    }
}

{% endhighlight %}
{% endtabs %}

![render-appointment-based-on-actual-start-and-end-time-in- .NET MAUI SfScheduler ](images/month-view/month-view-time-based-rendering.png)

## Adaptive row height in Month view

The [AutoRowHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AutoRowHeight) property of [SchedulerMonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) automatically adjusts the height of month rows based on the number of appointments. This provides more space for appointments in cells with higher appointment counts and helps reduce appointment truncation. Set `AutoRowHeight` to `true` to enable adaptive row heights.

N> Adaptive row height is supported only when [NavigationDirection](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_NavigationDirection) is set to `Horizontal`.

{% tabs %}
{% highlight XAML tabtitle="XAML" hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView AutoRowHeight="True"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="C#" hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.AutoRowHeight = true;
        this.Content = scheduler;
    }
}

{% endhighlight %}
{% endtabs %}

## Hide leading and trailing dates

The previous and next month dates from a Scheduler month view can be hidden by using the [ShowLeadingAndTrailingDates](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ShowLeadingAndTrailingDates) property in the [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). The `ShowLeadingAndTrailingDates` property defaults to `true.`

{% tabs %}  
{% highlight XAML hl_lines="9" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView  
                           ShowLeadingAndTrailingDates="False"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.ShowLeadingAndTrailingDates = false;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![show-or-hide-leading-and-trailing-days-appearence-customization-in-maui-scheduler](images/month-view/show-or-hide-leading-and-trailing-days-appearence-customization-in-maui-scheduler.png)

## Date text positioning in Month view

The [DateHorizontalAlignment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_DateHorizontalAlignment) property specifies how the date text is aligned horizontally within each cell of the scheduler’s [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) view. Its default value is `Center`, but you can set it to `Left`, `Right` or `Justified` to adjust the placement of the date numbers.

{% tabs %}  
{% highlight XAML tabtitle="XAML" hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView DateHorizontalAlignment="Left"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="C#" hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.DateHorizontalAlignment = HorizontalAlignment.Left;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![Horizontal-date-text-alignment-in-month-view](images/month-view/horizontal-date-text-alignment-in-month-view.png)

## Day string format

Customize the day text rendered inside each month cell by using the [DayStringFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_DayStringFormat) property of [SchedulerMonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). Use it to elevate the cell label beyond a bare number — for example, a zero-padded day-and-month (`dd MMM`) for a calendar-app feel, a full weekday name (`dddd`) for editorial-style reads, or a day-of-year value (`D`) for project planning views.

The default value is `string.Empty`, which renders the day using the default value based on the [`CalendarType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_CalendarType). The formatted text is rendered on a single line and trimmed with an ellipsis when it exceeds the cell width.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" hl_lines="7" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="Scheduler" View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView DayStringFormat="ddd, d - yyyy" />
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" hl_lines="10" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.Scheduler.View = SchedulerView.Month;
        this.Scheduler.MonthView.DayStringFormat = "ddd, d - yyyy";
    }
}

{% endhighlight %}
{% endtabs %}

![day-string-format-in-month-view](images/month-view/day-string-format-in-month-view.png)

N> When the formatted today text exceeds the today highlight circle bounds, the today highlight circle is skipped and the [`SchedulerMonthCellStyle.TodayBackground`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_TodayBackground) is applied to the text bounds instead.

## Number of weeks visible in the month view

The number of week visible in the month view can be changed by setting the [NumberOfVisibleWeeks](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_NumberOfVisibleWeeks) property in the [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). 

{% tabs %}  
{% highlight XAML hl_lines="9" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView  
                           NumberOfVisibleWeeks="2"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.NumberOfVisibleWeeks = 2;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![visible-weeks-count-in-maui-scheduler-month-view](images/month-view/weeks-visible-in-maui-scheduler.png)

## Non working days in month view

The scheduler allows you to define non-working days in the Month view using the [NonWorkingDays](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_NonWorkingDays) property. This helps highlight weekends or specific days of the week as non-working, making it easier to distinguish them from working days. By default, no days are marked as non-working. The default value of `NonWorkingDays` property is [SchedulerMonthWeekDays.None](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthWeekDays.html#Syncfusion_Maui_Scheduler_SchedulerMonthWeekDays_None). You can configure this property to include one or more days of the week.

{% tabs %}  
{% highlight XAML tabtitle="xaml" hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView NonWorkingDays="Saturday,Sunday"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="c#" hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.NonWorkingDays = SchedulerMonthWeekDays.Saturday | SchedulerMonthWeekDays.Sunday;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

### Show or Hide non working days in Month View

The [HideNonWorkingDays](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_HideNonWorkingDays) property is used to control the visibility of non-working days in the Month view. When `HideNonWorkingDays` is `false` (default), the specified non-working days are displayed in the MonthView. When `HideNonWorkingDays` is `true`, the specified non-working days are hidden from the MonthView.

{% tabs %}  
{% highlight XAML tabtitle="xaml" hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView NonWorkingDays="Saturday,Sunday" HideNonWorkingDays="True"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="c#" hl_lines="11 12" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.NonWorkingDays = SchedulerMonthWeekDays.Saturday | SchedulerMonthWeekDays.Sunday;
        scheduler.MonthView.HideNonWorkingDays = true;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![Hide-non-working-days-in-month-view](images/month-view/hide-non-working-days-in-month-view.png)

### Customize Non-Working Days in Month View

Non-working days in the MonthView can be customized using the [NonWorkingDaysBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_NonWorkingDaysBackground) and [NonWorkingDaysTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_NonWorkingDaysTextStyle) properties of the [SchedulerMonthCellStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html). These properties allow you to visually differentiate non-working days with custom background and text styles.

{% tabs %}  
{% highlight XAML tabtitle="xaml" hl_lines="8 10 11 12 13" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView NonWorkingDays="Saturday,Sunday">
                <scheduler:SchedulerMonthView.CellStyle>
                    <scheduler:SchedulerMonthCellStyle NonWorkingDaysBackground="Azure">
                        <scheduler:SchedulerMonthCellStyle.NonWorkingDaysTextStyle>
                            <scheduler:SchedulerTextStyle TextColor="Black" FontSize="12" />
                        </scheduler:SchedulerMonthCellStyle.NonWorkingDaysTextStyle>
                    </scheduler:SchedulerMonthCellStyle>
                </scheduler:SchedulerMonthView.CellStyle>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="c#" hl_lines="11 13 15 16 19 21 22 25" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.NonWorkingDays = SchedulerMonthWeekDays.Saturday | SchedulerMonthWeekDays.Sunday;

        SchedulerTextStyle nonWorkTextStyle = new SchedulerTextStyle()
        {
            TextColor = Colors.Black,
            FontSize = 12,
        };

        SchedulerMonthCellStyle monthCellStyle = new SchedulerMonthCellStyle()
        {
            NonWorkingDaysBackground = Brush.Azure,
            NonWorkingDaysTextStyle = nonWorkTextStyle
        };

        scheduler.MonthView.CellStyle = monthCellStyle;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![Non-working-days-customization-in-month-view](images/month-view/customize-non-working-days-in-month-view.png)

## Inline Appointments in Month View

Appointments can be displayed inline within the [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) view using the [ShowAppointmentsInline](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ShowAppointmentsInline) property. When `ShowAppointmentsInline` is `false` (default), appointments are not shown inline in the MonthView. When `ShowAppointmentsInline` is `true`, tapping a date cell displays all appointments for that date inline below the tapped row. This provides a quick way to view daily schedules without switching to another view. Inline appointments are rendered in a collection view, allowing customization of styles such as background, text color, and layout.

{% tabs %}  
{% highlight XAML tabtitle="xaml" hl_lines="8" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAppointmentsInline="True"/>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.ShowAppointmentsInline = true;
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![Inline-appointments-in-month-view](images/month-view/inline-appointments-in-month-view.png)

### Appointment time format in inline view

The [TimeTextFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineViewStyle.html#Syncfusion_Maui_Scheduler_MonthInlineViewStyle_TimeTextFormat) property in [MonthInlineViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineViewStyle.html) defines the string format used to display appointment time value in the inline view of the scheduler’s [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) view. By default, appointment time is shown in the "hh:mm tt" format (12‑hour clock with AM/PM). 

{% tabs %}  
{% highlight XAML tabtitle="XAML" hl_lines="8 10" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAppointmentsInline="True">
                <scheduler:SchedulerMonthView.MonthInlineViewStyle>
                    <scheduler:MonthInlineViewStyle TimeTextFormat="HH:mm"/>
                </scheduler:SchedulerMonthView.MonthInlineViewStyle>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="C#" hl_lines="11 14" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.ShowAppointmentsInline = true;
        scheduler.MonthView.MonthInlineViewStyle = new MonthInlineViewStyle()
        {
            TimeTextFormat = "HH:mm"
        };
    }
}

{% endhighlight %}   
{% endtabs %}

![Appointment-time-format-for-inline-appointments-in-month-view](images/month-view/customize-appointment-time-format-in-inline-view.png)

### Appointment height in inline view

The [ItemHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineViewStyle.html#Syncfusion_Maui_Scheduler_MonthInlineViewStyle_ItemHeight) property in [MonthInlineViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineViewStyle.html) specifies the vertical height of each appointment item displayed in the inline view of the scheduler’s [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) view. By default, each appointment item has a height of 50 units. You can increase or decrease this value to adjust how compact or spacious the inline appointment list appears.

{% tabs %}  
{% highlight XAML tabtitle="XAML" hl_lines="10" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAppointmentsInline="True">
                <scheduler:SchedulerMonthView.MonthInlineViewStyle>
                    <scheduler:MonthInlineViewStyle ItemHeight="70"/>
                </scheduler:SchedulerMonthView.MonthInlineViewStyle>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="C#" hl_lines="14" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.ShowAppointmentsInline = true;
        scheduler.MonthView.MonthInlineViewStyle = new MonthInlineViewStyle()
        {
            ItemHeight = 70
        };
    }
}

{% endhighlight %}   
{% endtabs %}

![Item-height-customization-for-inline-appointments-in-month-view](images/month-view/customize-item-height-in-inline-view.png)

### Inline appointments appearance

#### Customize inline appointments appearance using TextStyle

The [MonthInlineViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_MonthInlineViewStyle) property allows you to customize the appearance of inline view in the scheduler’s [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) view using the [Background](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineViewStyle.html#Syncfusion_Maui_Scheduler_MonthInlineViewStyle_Background) and [TextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineViewStyle.html#Syncfusion_Maui_Scheduler_MonthInlineViewStyle_TextStyle) properties.

{% tabs %}  
{% highlight XAML tabtitle="XAML" hl_lines="9 10 11 12 13 14 15" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAppointmentsInline="True">
                <scheduler:SchedulerMonthView.MonthInlineViewStyle>
                    <scheduler:MonthInlineViewStyle Background="Yellow">
                        <scheduler:MonthInlineViewStyle.TextStyle>
                            <scheduler:SchedulerTextStyle TextColor="White"
                                                         FontSize="14"/>
                        </scheduler:MonthInlineViewStyle.TextStyle>
                    </scheduler:MonthInlineViewStyle>
                </scheduler:SchedulerMonthView.MonthInlineViewStyle>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# tabtitle="C#" hl_lines="12 14 15 17 18" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.ShowAppointmentsInline = true;
        scheduler.MonthView.MonthInlineViewStyle = new MonthInlineViewStyle()
        {
            Background = Colors.Yellow,
            TextStyle = new SchedulerTextStyle()
            {
                TextColor = Colors.White,
                FontSize = 14,
            }

        };
    }
}

{% endhighlight %}   
{% endtabs %}

![Inline-appointments-customization-in-month-view-using-text-style](images/month-view/customize-inline-appointment-view-using-text-style.png)

#### Customize inline appointments appearance using DateTemplate

The [MonthInlineViewItemTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_MonthInlineViewItemTemplate) property allows you to define a custom DataTemplate to customize the appearance of appointment items displayed in the inline view of the scheduler’s [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) view.

{% tabs %}  
{% highlight XAML hl_lines="9 25" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler"
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAppointmentsInline="True">
                <scheduler:SchedulerMonthView.MonthInlineViewItemTemplate>
                    <DataTemplate>
                        <Grid BackgroundColor="MediumOrchid" Padding="8">
                            <HorizontalStackLayout HorizontalOptions="Center"
                                                   VerticalOptions="Center"
                                                   Spacing="6">
                                <Label Text="&#xE71D;"
                                       FontFamily="MauiMaterialAssets"
                                       TextColor="White"
                                       VerticalOptions="Center"/>
                                <Label Text="{Binding Subject}"
                                       TextColor="White"
                                       FontFamily="Bold"
                                       VerticalOptions="Center"/>
                            </HorizontalStackLayout>
                        </Grid>
                    </DataTemplate>
                </scheduler:SchedulerMonthView.MonthInlineViewItemTemplate>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}  
{% endtabs %}

![Inline-appointments-customization-in-month-view-using-date-template](images/month-view/customize-inline-appointment-view-using-data-template.png)

### MonthInlineAppointmentTapped

The [MonthInlineAppointmentTapped](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_MonthInlineAppointmentTapped) event is raised when a user taps on an appointment displayed in the inline view of the scheduler’s [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) view.

* `sender` - Refers to the SfScheduler instance that raised the event.

This event provides details about the tapped appointment and the selected date through the [MonthInlineAppointmentTappedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineAppointmentTappedEventArgs.html).

* [Appointment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineAppointmentTappedEventArgs.html#Syncfusion_Maui_Scheduler_MonthInlineAppointmentTappedEventArgs_Appointment): Gets the tapped appointment. Returns null if the user taps an empty area.

* [SelectedDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthInlineAppointmentTappedEventArgs.html#Syncfusion_Maui_Scheduler_MonthInlineAppointmentTappedEventArgs_SelectedDate): Gets the date of the month cell where the inline view was opened.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" hl_lines="7" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month" 
                           MonthInlineAppointmentTapped="Scheduler_MonthInlineAppointmentTapped" >
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" hl_lines="9 12 14 15" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.MonthInlineAppointmentTapped += Scheduler_MonthInlineAppointmentTapped;
    }

    private void Scheduler_MonthInlineAppointmentTapped(object sender, MonthInlineAppointmentTappedEventArgs e)
    {
        var appointment = e.Appointment;
        var date = e.SelectedDate;
    }
}

{% endhighlight %}
{% endtabs %}

## View header

You can customize the default appearance of view header in a month view by setting the [DayFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerViewHeaderSettings.html#Syncfusion_Maui_Scheduler_SchedulerViewHeaderSettings_DayFormat), [DayTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerViewHeaderSettings.html#Syncfusion_Maui_Scheduler_SchedulerViewHeaderSettings_DayTextStyle), [Background](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerHeaderSettingsBase.html#Syncfusion_Maui_Scheduler_SchedulerHeaderSettingsBase_Background), [Height](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerHeaderSettingsBase.html#Syncfusion_Maui_Scheduler_SchedulerHeaderSettingsBase_Height), and [ViewHeaderTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ViewHeaderTemplate) properties of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) in the [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html).

### Change day format of view header

Customize the day format of Scheduler view header by using the [DayFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerViewHeaderSettings.html#Syncfusion_Maui_Scheduler_SchedulerViewHeaderSettings_DayFormat) property of [ViewHeaderSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ViewHeaderSettings) in [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html).

{% tabs %}  
{% highlight XAML hl_lines="10" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView>
                <scheduler:SchedulerMonthView.ViewHeaderSettings>
                    <scheduler:SchedulerViewHeaderSettings DayFormat="dddd" />
                </scheduler:SchedulerMonthView.ViewHeaderSettings>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.ViewHeaderSettings.DayFormat = "dddd";
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![change-day-text-format-of-month-view-header-in-maui-scheduler](images/month-view/change-day-text-format-of-month-view-header-in-maui-scheduler.png)

### View header height

The height of the ViewHeader can be customized by setting the [Height](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerHeaderSettingsBase.html#Syncfusion_Maui_Scheduler_SchedulerHeaderSettingsBase_Height) property of [ViewHeaderSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ViewHeaderSettings) in [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html).

{% tabs %}
{% highlight XAML hl_lines="10" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView>
                <scheduler:SchedulerMonthView.ViewHeaderSettings>
                    <scheduler:SchedulerViewHeaderSettings Height="100" />
                </scheduler:SchedulerMonthView.ViewHeaderSettings>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.ViewHeaderSettings.Height = 100;
        this.Content = scheduler;
    }
}
{% endhighlight %}
{% endtabs %}

![customize-view-header-height-in-month-view-in-maui-scheduler](images/month-view/customize-view-header-height-in-month-view-in-maui-scheduler.png)

### Customize view header appearance

The view header appearance customization can be achieved by using the `TextStyle` and `ViewHeaderTemplate` properties of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) in the [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html).

#### Customize view header appearance using text style

Customize the month view header day text style, day format and background color by using the [DayTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerViewHeaderSettings.html#Syncfusion_Maui_Scheduler_SchedulerViewHeaderSettings_DayTextStyle), [DayFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerViewHeaderSettings.html#Syncfusion_Maui_Scheduler_SchedulerViewHeaderSettings_DayFormat) and [Background](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerHeaderSettingsBase.html#Syncfusion_Maui_Scheduler_SchedulerHeaderSettingsBase_Background) of [ViewHeaderSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ViewHeaderSettings) properties of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) respectively.

{% tabs %}  
{% highlight XAML hl_lines="10 11" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView>
                <scheduler:SchedulerMonthView.ViewHeaderSettings>
                    <scheduler:SchedulerViewHeaderSettings DayFormat="dddd"
                                                           Background="LightSkyBlue"/>
                </scheduler:SchedulerMonthView.ViewHeaderSettings>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="11 12" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        SfScheduler scheduler = new SfScheduler();
        scheduler.View = SchedulerView.Month;
        scheduler.MonthView.ViewHeaderSettings.Background = Brush.LightSkyBlue;
        scheduler.MonthView.ViewHeaderSettings.DayFormat = "dddd";
        this.Content = scheduler;
    }
}

{% endhighlight %}  
{% endtabs %}

![customize-day-text-format-appearence-of-month-view-header-in-maui-scheduler](images/month-view/customize-day-text-format-appearence-of-month-view-header-in-maui-scheduler.png)

#### Customize view header appearance using DataTemplate

You can customize the view header appearance by using the [ViewHeaderTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ViewHeaderTemplate) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) in the [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html).

{% tabs %}  
{% highlight xaml tabtitle="MainPage.xaml" hl_lines="5 6 7 8 9 10 11" %}    

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView>
                <scheduler:SchedulerMonthView.ViewHeaderTemplate>
                    <DataTemplate>
                        <Grid Background = "MediumPurple" >
                            <Label x:Name="label" HorizontalOptions="Center" VerticalOptions="Center" Text="{Binding StringFormat='{0:ddd}'}" TextColor="White" FontSize="Subtitle" FontFamily="Bold" />
                        </Grid>
                    </DataTemplate>
                </scheduler:SchedulerMonthView.ViewHeaderTemplate>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% endtabs %}

![customize-view-header-appearance-using-template-in-month-view-in-maui-scheduler](images/month-view/customize-view-header-appearance-using-template-in-month-view-in-maui-scheduler.png)

#### Customize view header appearance using DataTemplateSelector

You can customize the view header appearance by using the [ViewHeaderTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ViewHeaderTemplate) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) in the [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html). The `DataTemplateSelector` can choose a `DataTemplate` at runtime based on the value of a data-bound to scheduler view header by using the `ViewHeaderTemplate.` It allows you to choose a different data template for each view header, as well as customize the appearance of a particular view header based on certain conditions.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <Grid>
        <Grid.Resources>
            <DataTemplate x:Key="normaldatesTemplate">
                <Grid Background = "lightBlue">
                    <Label x:Name="label" HorizontalOptions="Center" VerticalOptions="Center" Text="{Binding StringFormat='{0:ddd}'}"  TextColor="Red" />
                </Grid>
            </DataTemplate>
            <DataTemplate x:Key="todayDatesTemplate">
                <Grid Background = "LightGreen" >
                    <Label x:Name="label" HorizontalOptions="Center" VerticalOptions="Center" Text="{Binding StringFormat='{0:ddd}'}"  TextColor="Orange" />
                </Grid>
            </DataTemplate>
            <local:MonthViewHeaderTemplateSelector x:Key="monthViewHeaderTemplateSelector"  TodayDatesTemplate="{StaticResource todayDatesTemplate}"  NormaldatesTemplate="{StaticResource normaldatesTemplate}" />
        </Grid.Resources>
        <scheduler:SfScheduler x:Name="scheduler" 
                               View="Month">
            <scheduler:SfScheduler.MonthView>
                <scheduler:SchedulerMonthView ViewHeaderTemplate = "{StaticResource monthViewHeaderTemplateSelector}"/>
            </scheduler:SfScheduler.MonthView>
        </scheduler:SfScheduler>
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MonthViewHeaderTemplateSelector.cs" %}

public class MonthViewHeaderTemplateSelector : DataTemplateSelector
{
    public MonthViewHeaderTemplateSelector()
    {
    }
    public DataTemplate TodayDatesTemplate { get; set; }
    public DataTemplate NormaldatesTemplate { get; set; }
    protected override DataTemplate OnSelectTemplate(object item, BindableObject container)
    {
        var viewHeaderDetails = (DateTime)item;
        if (viewHeaderDetails.Date.Month == DateTime.Today.Month)
            return TodayDatesTemplate;
        return NormaldatesTemplate;
    }
}

{% endhighlight %}  
{% endtabs %}

N>
* When using data template selector, performance issues occur as the conversion template views take time within the framework.

## Month Navigation direction

The [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) of [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html) can be navigated in both horizontal and vertical directions. You can change the direction of navigation through the [NavigationDirection](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_NavigationDirection) property of [MonthViewSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) in `SfScheduler` . By default, the navigation direction is `Horizontal`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="schedule" View="Month">
        <scheduler:SfScheduler.MonthView >
            <scheduler:SchedulerMonthView NavigationDirection="Vertical"/>
        </scheduler:SfScheduler.MonthView> 
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight C# hl_lines="9" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        schedule.MonthView.NavigationDirection = SchedulerMonthNavigationDirection.Vertical;
    }
}

{% endhighlight %}  
{% endtabs %}

![Vertical Swiping MonthView](images\month-view\Swipe.gif){:width="325" height="600" loading="lazy" .lazy .shadow-effect .section-padding .img-padding}

## Month cell appearance

The month cell appearance can be customized by using the  [CellStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_CellStyle), and [CellTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_CellTemplate) properties of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) in the [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html).

### Customize month cell appearance using text style

By using the [CellStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_CellStyle) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html), the month properties such as [Background](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_Background), [TodayBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_TodayBackground), [TrailingMonthBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_TrailingMonthBackground), [LeadingMonthBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_LeadingMonthBackground), [TextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_TextStyle), [TrailingMonthTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_TrailingMonthTextStyle), and [LeadingMonthTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthCellStyle.html#Syncfusion_Maui_Scheduler_SchedulerMonthCellStyle_LeadingMonthTextStyle) can be customized.

{% tabs %}  
{% highlight xaml tabtitle="MainPage.xaml" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" hl_lines="32" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.View = SchedulerView.Month;
        var textStyle = new SchedulerTextStyle()
        {
            TextColor = Colors.DarkBlue,
            FontSize = 14,
        };

        var leadingMonthTextStyle = new SchedulerTextStyle()
        {
            TextColor = Colors.Red,
            FontSize = 14,
        };

        var trailingMonthTextStyle = new SchedulerTextStyle()
        {
            TextColor = Colors.Red,
            FontSize = 14,
        };

        var monthCellStyle = new SchedulerMonthCellStyle()
        {
            Background = Brush.LightSkyBlue,
            TodayBackground = Brush.LightBlue,
            LeadingMonthBackground = Brush.LightGreen,
            TrailingMonthBackground = Brush.LightYellow,
            TextStyle = textStyle,
            LeadingMonthTextStyle = leadingMonthTextStyle,
            TrailingMonthTextStyle = trailingMonthTextStyle
        };

        this.scheduler.MonthView.CellStyle = monthCellStyle;
    }
}

{% endhighlight %}  
{% endtabs %}

![customize-month-cell-appearance-in-maui-scheduler](images/month-view/customize-month-cell-appearance-in-maui-scheduler.png)

### Customize month cell appearance using DataTemplate

You can customize the month cell appearance by using the [CellTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_CellTemplate) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) in the [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html).

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" hl_lines="9 10 11 12 13 14 15" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="scheduler" 
                           View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView>
                <scheduler:SchedulerMonthView.CellTemplate>
                    <DataTemplate>
                        <Grid Background = "MediumPurple">
                            <Label HorizontalTextAlignment="Center" TextColor="White" Text="{Binding DateTime.Day}"/>
                        </Grid>
                    </DataTemplate>
                </scheduler:SchedulerMonthView.CellTemplate>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>

{% endhighlight %}
{% endtabs %}

![customize-month-cell-appearance-using-template-in-month-view-in-maui-scheduler](images/month-view/customize-month-cell-appearance-using-template-in-month-view-in-maui-scheduler.png)

N>
* The BindingContext of the `CellTemplate` is the `SchedulerMonthCellDetails.`

### Customize month cell appearance using DataTemplateSelector

You can customize the month cell appearance by using the [CellTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_CellTemplate) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) in the [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html). The `DataTemplateSelector` can choose a `DataTemplate` at runtime based on the value of a data-bound to scheduler month cells by using the `CellTemplate.` It allows you to choose a different data template for each month cell, as well as customize the appearance of a particular month cell based on certain conditions.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" hl_lines="22" %}

<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <Grid>
        <Grid.Resources>
            <DataTemplate x:Key="normalDateTemplate">
                <Grid Background = "MediumPurple">
                    <Label HorizontalTextAlignment="Center" TextColor="White" Text="{Binding DateTime.Day}"/>
                </Grid>
            </DataTemplate>
            <DataTemplate x:Key="todayDateTemplate">
                <Grid Background = "MediumPurple">
                    <Label HorizontalTextAlignment="Center" TextColor="Yellow" Text="{Binding DateTime.Day}"/>
                </Grid>
            </DataTemplate>
            <local:MonthCellTemplateSelector x:Key="monthCellTemplateSelector" TodayDateTemplate="{StaticResource todayDateTemplate}" NormalDateTemplate="{StaticResource normalDateTemplate}"/>
        </Grid.Resources>
        <scheduler:SfScheduler x:Name="scheduler" 
                               View="Month" >
            <scheduler:SfScheduler.MonthView>
                <scheduler:SchedulerMonthView CellTemplate="{StaticResource monthCellTemplateSelector}" />
            </scheduler:SfScheduler.MonthView>
        </scheduler:SfScheduler>
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MonthCellTemplateSelector.cs" %}

public class MonthCellTemplateSelector : DataTemplateSelector
{
    public MonthCellTemplateSelector()
    {
    }
    public DataTemplate NormalDateTemplate { get; set; }
    public DataTemplate TodayDateTemplate { get; set; }
    protected override DataTemplate OnSelectTemplate(object item, BindableObject container)
    {
        var monthCellDetails = item as SchedulerMonthCellDetails;
        if (monthCellDetails.DateTime.Date == DateTime.Today.Date)
            return TodayDateTemplate;
        else
            return NormalDateTemplate;
    }
}

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.View = SchedulerView.Month;
    }
}
{% endhighlight %} 
{% endtabs %}

N>
* The BindingContext of the `CellTemplate` is the `SchedulerMonthCellDetails.`
* When using data template selector, performance issues occur as the conversion template views take time within the framework.

## Month Agenda View

The Month Agenda View panel displays the appointments of the selected date in a split layout beneath the [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) view, with an auto-sized date header column on the left and the agenda list on the right. Enable the panel by setting the [ShowAgendaView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_ShowAgendaView) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html) to `true`. By default, `ShowAgendaView` is `false`.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="7" %}
<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="Scheduler" View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAgendaView="True" />
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="10" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.Scheduler.View = SchedulerView.Month;
        this.Scheduler.MonthView.ShowAgendaView = true;
    }
}
{% endhighlight %}
{% endtabs %}

![month-agenda-view-in-maui-scheduler](images/month-view/month-agenda-view-in-maui-scheduler.png)

## Agenda View Height

The height of the Month Agenda View panel can be customized by setting the [AgendaViewHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AgendaViewHeight) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). The default value is `-1d`, which automatically calculates the agenda view height as 30% of the total scheduler height. When set to a value greater than or equal to 0, the agenda view uses the specified pixel height.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="7" %}
<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="Scheduler" View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAgendaView="True" AgendaViewHeight="180" />
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="11" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.Scheduler.View = SchedulerView.Month;
        this.Scheduler.MonthView.ShowAgendaView = true;
        this.Scheduler.MonthView.AgendaViewHeight = 180;
    }
}
{% endhighlight %}
{% endtabs %}

![agenda-view-height-in-month-view-in-maui-scheduler](images/month-view/agenda-view-height-in-month-view-in-maui-scheduler.png)

## Agenda View Style

The styling configuration of the Month Agenda View panel can be customized using the [AgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html#Syncfusion_Maui_Scheduler_SchedulerMonthView_AgendaViewStyle) property of [MonthView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerMonthView.html). The `AgendaViewStyle` is of type [MonthAgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html) and provides properties such as `Background`, `ItemHeight`, `TimeTextFormat`, `TextStyle`, `NoEventsTextStyle`, `DateTextStyle`, and `ItemTemplate` for customizing the appearance and behavior of the agenda panel.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="8 9 10 11" %}
<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="Scheduler" View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAgendaView="True">
                <scheduler:SchedulerMonthView.AgendaViewStyle>
                    <scheduler:MonthAgendaViewStyle Background="LightGray"
                                                    ItemHeight="48" />
                </scheduler:SchedulerMonthView.AgendaViewStyle>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="10 11" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.Scheduler.View = SchedulerView.Month;
        this.Scheduler.MonthView.AgendaViewStyle.Background = Brush.LightGray;
        this.Scheduler.MonthView.AgendaViewStyle.ItemHeight = 48;
    }
}
{% endhighlight %}
{% endtabs %}

![agenda-view-style-in-month-view-in-maui-scheduler](images/month-view/agenda-view-style-in-month-view-in-maui-scheduler.png)

### Background

The [Background](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html#Syncfusion_Maui_Scheduler_MonthAgendaViewStyle_Background) property of [MonthAgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html) gets or sets the background brush for the inline appointment collection view. The default value is `SolidColorBrush(Color.FromArgb("#F7F2FB"))`. Setting this property to a color brush fills the agenda view with that color.

### Item Height

The [ItemHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html#Syncfusion_Maui_Scheduler_MonthAgendaViewStyle_ItemHeight) property of [MonthAgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html) gets or sets the height of each appointment item in the inline view. The default value is `50.0`. This property determines the uniform height of each appointment row in the inline collection view; smaller values compact the view, while larger values provide more spacing.

### Time Text Format

The [TimeTextFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html#Syncfusion_Maui_Scheduler_MonthAgendaViewStyle_TimeTextFormat) property of [MonthAgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html) gets or sets the time format string for appointment times displayed in the inline view. The default value is `"hh:mm tt"`. When the value is empty or null, the current culture's short time format is used.

Common format strings:

- `"hh:mm tt"` — 12-hour format with AM/PM (for example, `2:30 PM`)
- `"HH:mm"` — 24-hour format (for example, `14:30`)
- `"h:mm"` — 12-hour format without leading zero (for example, `2:30`)

### Text Style

The [TextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html#Syncfusion_Maui_Scheduler_MonthAgendaViewStyle_TextStyle) property of [MonthAgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html) gets or sets the text style for appointment items in the inline view. The default value is `new SchedulerTextStyle() { FontSize = 14, TextColor = Colors.Transparent }`. This style applies to both the appointment subject and start or end times displayed in each item, and lets you customize the font family, size, text color, and font attributes such as `Bold` and `Italic`.

### No Events Text Style

The [NoEventsTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html#Syncfusion_Maui_Scheduler_MonthAgendaViewStyle_NoEventsTextStyle) property of [MonthAgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html) gets or sets the text style for the "No Events" message displayed when a date has no appointments. The default value is `new SchedulerTextStyle() { FontSize = 14, TextColor = Color.FromArgb("#49454F") }`.

### Date Text Style

The [DateTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html#Syncfusion_Maui_Scheduler_MonthAgendaViewStyle_DateTextStyle) property of [MonthAgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html) gets or sets the text style applied to the date column header displayed at the top of the agenda panel. The default value is `new SchedulerTextStyle() { FontSize = 14, TextColor = Color.FromArgb("#1F1F1F") }`.

### Item Template

The [ItemTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html#Syncfusion_Maui_Scheduler_MonthAgendaViewStyle_ItemTemplate) property of [MonthAgendaViewStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.MonthAgendaViewStyle.html) gets or sets the custom data template for appointment items displayed in the month agenda view. The default value is `null`. When a template is provided, it replaces the default appointment item layout with developer-defined content.

{% tabs %}
{% highlight xaml tabtitle="XAML" %}
<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="Scheduler" View="Month">
        <scheduler:SfScheduler.MonthView>
            <scheduler:SchedulerMonthView ShowAgendaView="True">
                <scheduler:SchedulerMonthView.AgendaViewStyle>
                    <scheduler:MonthAgendaViewStyle>
                        <scheduler:MonthAgendaViewStyle.ItemTemplate>
                            <DataTemplate>
                                <Grid BackgroundColor="MediumOrchid" Padding="8">
                                    <HorizontalStackLayout HorizontalOptions="Center"
                                                           VerticalOptions="Center"
                                                           Spacing="6">
                                        <Label Text="&#xE71D;"
                                               FontFamily="MauiMaterialAssets"
                                               TextColor="White"
                                               VerticalOptions="Center" />
                                        <Label Text="{Binding Subject}"
                                               TextColor="White"
                                               FontAttributes="Bold"
                                               VerticalOptions="Center" />
                                    </HorizontalStackLayout>
                                </Grid>
                            </DataTemplate>
                        </scheduler:MonthAgendaViewStyle.ItemTemplate>
                    </scheduler:MonthAgendaViewStyle>
                </scheduler:SchedulerMonthView.AgendaViewStyle>
            </scheduler:SchedulerMonthView>
        </scheduler:SfScheduler.MonthView>
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.Scheduler.View = SchedulerView.Month;
        this.Scheduler.MonthView.AgendaViewStyle = new MonthAgendaViewStyle()
        {
            ItemTemplate = new DataTemplate(() =>
            {
                var grid = new Grid
                {
                    BackgroundColor = Colors.MediumOrchid,
                    Padding = 8
                };
                var stack = new HorizontalStackLayout
                {
                    HorizontalOptions = LayoutOptions.Center,
                    VerticalOptions = LayoutOptions.Center,
                    Spacing = 6
                };
                stack.Add(new Label
                {
                    Text = "\uE71D",
                    FontFamily = "MauiMaterialAssets",
                    TextColor = Colors.White,
                    VerticalOptions = LayoutOptions.Center
                });
                var subjectLabel = new Label
                {
                    TextColor = Colors.White,
                    FontAttributes = FontAttributes.Bold,
                    VerticalOptions = LayoutOptions.Center
                };
                subjectLabel.SetBinding(Label.TextProperty, "Subject");
                stack.Add(subjectLabel);
                grid.Add(stack);
                return grid;
            })
        };
    }
}
{% endhighlight %}
{% endtabs %}

![agenda-view-template-in-month-view-in-maui-scheduler](images/month-view/agenda-view-template-in-month-view-in-maui-scheduler.png)