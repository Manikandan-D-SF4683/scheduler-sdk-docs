---
layout: post
platform: scheduler-sdk
title: Import and Export iCalendar Files in .NET MAUI Scheduler | Syncfusion®
description: Import & export appointments in .NET MAUI Scheduler via iCalendar (.ics) to sync with Outlook, Google, Apple, Thunderbird & more.
control: SfScheduler
documentation: ug
keywords: .net maui scheduler, .net maui scheduler ics export, .net maui scheduler ics import, iCalendar support .net maui, export appointments to ics, import appointments from ics, .net maui scheduler calendar integration, scheduler iCalendar format, .net maui scheduler outlook integration, .net maui scheduler google calendar integration, .net maui scheduler apple calendar integration, sfscheduler ics file
appliesto: UI Component Suite, Scheduler SDK
---

# Import and Export iCalendar (.ICS) Files in .NET MAUI Scheduler

The .NET MAUI Scheduler supports importing and exporting appointments using the industry-standard iCalendar (.ics) format. This feature enables smooth data exchange between Syncfusion Scheduler and popular calendar applications such as Microsoft Outlook, Google Calendar, Apple Calendar, and Thunderbird. Appointment information remains intact when exported to an ICS file and imported back into the Scheduler.

## Platform Configuration

Before using ICS import and export functionality, configure the required permissions for your target platform.

### iOS

Add the following entries to `Info.plist`:

```
<key>ICSFileUsageDescription</key>
<string>Pick ICS file</string>
<key>UIFileSharingEnabled</key>
<true/>
<key>LSSupportsOpeningDocumentsInPlace</key>
<true/>
```

### macOS (Mac Catalyst)

Add the following entry to `Info.plist`:

```
<key>ICSFileUsageDescription</key>
<string>Pick ICS file</string>
```

Add the following permissions to `Entitlements.plist`:

```
<dict>
     <key>com.apple.security.app-sandbox</key>
     <true/>
     <!-- When App Sandbox is enabled, this value is required to open outgoing network connections. -->
     <key>com.apple.security.network.client</key>
     <true/>
     <key>com.apple.security.files.user-selected.read-write</key>
     <true/>
     <key>com.apple.security.files.downloads.read-write</key>
     <true/>
 </dict>
```

### Android

Add the following permissions to `AndroidManifest.xml`:

```
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
```
## Exporting Appointments to an ICS File

Use the [ExportToICalendar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_ExportToICalendar_System_String_) method to export all appointments in the scheduler to an iCalendar (.ics) file. The method accepts an optional fileName parameter that specifies the name of the exported file. If no file name is provided, a default file name is used. The exported file is saved to a platform-specific location.

### Export with a Custom File Name

{% tabs %}
{% highlight c# tabtitle="C#" hl_lines="5" %}
using Syncfusion.Maui.Scheduler;

...

await scheduler.ExportToICalendar("MyAppointments");

{% endhighlight %}
{% endtabs %}

This creates an ICS file named MyAppointments.ics.

### Export with the Default File Name

{% tabs %}
{% highlight c# tabtitle="C#" hl_lines="5" %}
using Syncfusion.Maui.Scheduler;

...

await scheduler.ExportToICalendar();

{% endhighlight %}
{% endtabs %}

This exports the appointments using the default file name.

### Export Location by Platform

The location of the exported ICS file varies depending on the platform:

- **Windows**: The exported file is saved in the `Downloads` folder.
- **Android**: The exported file is saved in the `Public Downloads` folder.
- **macOS**: The exported file is saved in the `Downloads` folder.
- **iOS**: The exported file can be accessed from `App Files > Recent` or by navigating to `Files > Browse > App Name > Exported file`.

## Importing Appointments from an ICS File

Use the [ImportICalendar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_ImportICalendar) method to select and import appointments from an existing `.ics` file.

{% tabs %}
{% highlight c# tabtitle="C#" hl_lines="5" %}
using Syncfusion.Maui.Scheduler;

...

await scheduler.ImportICalendar();

{% endhighlight %}
{% endtabs %}

The [ImportICalendar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_ImportICalendar) method opens the platform file picker for selecting an ICS file. Upon import, the appointments are automatically added to the scheduler data source.

## Supported Appointment Properties

The following appointment properties are preserved during ICS import and export:

<table border="1">
    <tr>
        <th>SchedulerAppointment<br/>
            <br/></th>        
        <th>ICS Property<br/>
            <br/></th>
    </tr>
   <tr>
      <td>Id</td>
      <td>UID</td>
    </tr>
    <tr>
      <td>Subject</td>
      <td>SUMMARY</td>
    </tr>
    <tr>
      <td>Notes</td>
      <td>DESCRIPTION</td>
    </tr>
    <tr>
      <td>Location</td>
      <td>LOCATION</td>
    </tr>
    <tr>
      <td>StartTime</td>
      <td>DTSTART</td>
    </tr>
    <tr>
      <td>EndTime</td>
      <td>DTEND</td>
    </tr>
    <tr>
      <td>StartTimeZone</td>
      <td>DTSTART;TZID</td>
    </tr>
    <tr>
      <td>EndTimeZone</td>
      <td>DTEND;TZID</td>
    </tr>
    <tr>
      <td>IsAllDay</td>
      <td>VALUE=DATE</td>
    </tr>
    <tr>
      <td>RecurrenceRule</td>
      <td>RRULE</td>
    </tr>
    <tr>
      <td>RecurrenceExceptionDates</td>
      <td>EXDATE</td>
    </tr>
    <tr>
      <td>RecurrenceId</td>
      <td>RECURRENCE-ID</td>
    </tr>
    <tr>
      <td>BufferBefore</td>
      <td>X-BUFFER-BEFORE</td>
    </tr>
    <tr>
      <td>BufferAfter</td>
      <td>X-BUFFER-AFTER</td>
    </tr>
</table>

The following example exports all appointments from the Scheduler and later imports appointments from an ICS file:

{% tabs %}
{% highlight c# tabtitle="C#" hl_lines="5" %}
using Syncfusion.Maui.Scheduler;

...

private async void OnExportClicked(object sender, EventArgs e)
{
    await scheduler.ExportToICalendar("SchedulerBackup");
}

private async void OnImportClicked(object sender, EventArgs e)
{
    await scheduler.ImportICalendar();
}

{% endhighlight %}
{% endtabs %}
