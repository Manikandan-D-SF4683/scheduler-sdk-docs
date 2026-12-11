---
layout: post
platform: scheduler-sdk
title: Appointment Editor in .NET MAUI Scheduler control | Syncfusion®
description: Use the built-in appointment editor popup to create, edit, and delete appointments with customization options in the .NET MAUI Scheduler.
control: SfScheduler
documentation: ug
keywords : .net maui scheduler, .net maui scheduler appointment editor, net maui appointment editing, .net maui create appointments, .net maui edit appointments, .net maui delete appointments, maui scheduler editor.
appliesto: UI Component Suite, Scheduler SDK
---

# Appointment Editor in .NET MAUI Scheduler

The Appointment Editor is a popup dialog used for adding, editing, or deleting appointments in the Scheduler. It provides fields for entering detailed event information, along with options for color customization, recurrence configuration, and timezone selection. The editor can be opened by double‑tapping a time slot or an existing appointment.

You can control when the editor is available by using the [AppointmentEditorMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorMode.html) property:

- [Add](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorMode.html#Syncfusion_Maui_Scheduler_AppointmentEditorMode_Add) – Allows users to create new appointments.
- [Edit](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorMode.html#Syncfusion_Maui_Scheduler_AppointmentEditorMode_Edit) – Allows users to modify existing appointments.
- [None](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorMode.html#Syncfusion_Maui_Scheduler_AppointmentEditorMode_None) – Disables the editor entirely.

By default, `AppointmentEditorMode` is set to `None`. To enable the Appointment Editor for user interaction, set the AppointmentEditorMode property to `Add`, `Edit`, or both.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="6" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="9" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.AppointmentEditorMode = AppointmentEditorMode.Add | AppointmentEditorMode.Edit;
    }
}
{% endhighlight %}
{% endtabs %}

![Appointment-Editor-In-.NET-MAUI-SfScheduler](images/appointment-editor/appointment-editor.gif)

## Adding Appointments

Appointments can be created using the appointment editor window.
 
Double-tapping a time slot opens the editor, where appointment details can be entered and saved.
 
To allow appointment creation, configure the [AppointmentEditorMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorMode.html) property with the `Add` option. If the `AppointmentEditorMode` does not include `Add`, double‑tapping a time slot will not open the editor.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="6" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="9" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.AppointmentEditorMode = AppointmentEditorMode.Add;
    }
}
{% endhighlight %}
{% endtabs %}

![Creating-Appointment-In-.NET-MAUI-SfScheduler](images/appointment-editor/add-appointment.png)

## Editing Appointment

Existing appointments can be modified through the appointment editor. To allow editing, set the [AppointmentEditorMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorMode.html) to `Edit`.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="6" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Edit">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="9" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.scheduler.AppointmentEditorMode = AppointmentEditorMode.Edit;
    }
}
{% endhighlight %}
{% endtabs %}
 
Double-tapping an appointment displays a dialog that shows the appointment details such as subject and time. The dialog includes the following options:
 
- **Edit** – Opens the appointment editor to modify the appointment.
- **Delete** – Deletes the appointment.
- **Close** – Closes the dialog.

![Editing-Appointment-In-.NET-MAUI-SfScheduler](images/appointment-editor/edit-appointment.png)
 
Selecting `Edit` opens the editor filled in with the current appointment details. After making changes, select `Save` to update the appointment or `Cancel` to discard changes.

![Edit-Appointment-In-.NET-MAUI-SfScheduler](images/appointment-editor/edit-event.png)
 
When the scheduler is bound to a data source, the updated values are automatically reflected in the underlying data object.

### Editing recurring appointment

When editing a recurring appointment, a dialog appears requesting confirmation on whether to modify:
 
- The entire series, or
- Only the selected occurrence

![Editing-Recurring-Appointment-In-.NET-MAUI-SfScheduler](images/appointment-editor/edit-recurring-appointment.png)
 
After selecting the required option, the appointment editor opens with the corresponding appointment details. Changes can then be applied to either the entire series or the selected occurrence.

## Open appointment editor popups programmatically

The Scheduler allows appointment-management popups to be opened programmatically. This enables the Add, Edit, Quick Info, and Delete Confirmation popups to be displayed from custom actions and application-specific workflows, providing greater flexibility when integrating scheduling functionality into an application. Programmatically opened popups follow the same workflow and behavior as popups opened through built-in Scheduler interactions.

N> These methods are applicable only when the appointment editor is enabled through the `AppointmentEditorMode` property. If the appointment editor is disabled, calling these methods has no effect.

### Open Add Appointment Popup

The add appointment popup is used to create a new appointment by entering details such as subject, start time, end time, location, recurrence information, and notes.

To open the add appointment popup, call the [OpenAddPopup](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_OpenAddPopup_System_DateTime_) method and specify the new appointment's start date and time using the `DateTime startDate` parameter. The popup is displayed with the specified start date and time preselected.

{% tabs %}
{% highlight xaml %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
        <Grid RowDefinitions="0.9*,0.1*">
            <scheduler:SfScheduler x:Name="Scheduler"
                                   View="Week"
                                   AppointmentEditorMode="Add,Edit"/>
            <Button Grid.Row="1" 
                    x:Name="Add" 
                    Text="Add" 
                    Clicked="Add_Clicked" 
                    HeightRequest="50"
                    HorizontalOptions="Center"
                    VerticalOptions="Center"/>
        </Grid>
</ContentPage>
{% endhighlight %}
{% highlight c# hl_lines="13" %}
using Syncfusion.Maui.Scheduler;

...
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void Add_Clicked(object sender, EventArgs e)
    {
        this.Scheduler.OpenAddPopup(DateTime.Today.AddHours(9));
    }
}
{% endhighlight %}
{% endtabs %}

### Open Edit Appointment Popup

The edit appointment popup is used to modify the details of an existing appointment.

Use the [OpenEditPopup(object appointment)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_OpenEditPopup_System_Object_) method to open the editor for the specified appointment. The appointment parameter specifies the appointment whose details are populated in the popup for editing. The appointment can be a SchedulerAppointment or a custom appointment object.

{% tabs %}
{% highlight xaml %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
        <Grid RowDefinitions="0.9*,0.1*">
            <scheduler:SfScheduler x:Name="Scheduler"
                                   View="Week"
                                   AppointmentEditorMode="Add,Edit"/>
            <Button Grid.Row="1" 
                    x:Name="Edit" 
                    Text="Edit" 
                    Clicked="Edit_Clicked" 
                    HeightRequest="50"
                    HorizontalOptions="Center"
                    VerticalOptions="Center"/>
        </Grid>
</ContentPage>
{% endhighlight %}
{% highlight c# hl_lines="25" %}
using Syncfusion.Maui.Scheduler;

...
public partial class MainPage : ContentPage
{
    public ObservableCollection<SchedulerAppointment> Events { get; set; }

    public MainPage()
    {
        InitializeComponent();
        this.Events = new ObservableCollection<SchedulerAppointment>();
        this.Events.Add(new SchedulerAppointment()
        {
            StartTime = DateTime.Today.AddHours(9),
            EndTime = DateTime.Today.AddHours(10),
            Subject = "Client Meeting",
            Location = "Hutchison road",
        });

        this.Scheduler.AppointmentsSource = this.Events;
    }

    private void Edit_Clicked(object sender, EventArgs e)
    {
        this.Scheduler.OpenEditPopup(this.Events[0]);
    }
}
{% endhighlight %}
{% endtabs %}

### Open Quick Info Popup

The quick info popup provides a compact view of appointment details.

Use the [OpenQuickInfoPopup(object appointment)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_OpenQuickInfoPopup_System_Object_) method to display the quick info popup. The appointment parameter specifies the appointment whose details are displayed in the popup. The appointment can be a SchedulerAppointment or a custom appointment object.

{% tabs %}
{% highlight xaml %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
        <Grid RowDefinitions="0.9*,0.1*">
            <scheduler:SfScheduler x:Name="Scheduler"
                                   View="Week"
                                   AppointmentEditorMode="Add,Edit"/>
            <Button Grid.Row="1" 
                    x:Name="QuickInfo" 
                    Text="QuickInfo" 
                    Clicked="QuickInfo_Clicked" 
                    HeightRequest="50"
                    HorizontalOptions="Center"
                    VerticalOptions="Center"/>
        </Grid>
</ContentPage>
{% endhighlight %}
{% highlight c# hl_lines="25" %}
using Syncfusion.Maui.Scheduler;

...
public partial class MainPage : ContentPage
{
    public ObservableCollection<SchedulerAppointment> Events { get; set; }

    public MainPage()
    {
        InitializeComponent();
        this.Events = new ObservableCollection<SchedulerAppointment>();
        this.Events.Add(new SchedulerAppointment()
        {
            StartTime = DateTime.Today.AddHours(9),
            EndTime = DateTime.Today.AddHours(10),
            Subject = "Client Meeting",
            Location = "Hutchison road",
        });

        this.Scheduler.AppointmentsSource = this.Events;
    }

     private void QuickInfo_Clicked(object sender, EventArgs e)
    {
        this.Scheduler.OpenQuickInfoPopup(this.Events[0]);
    }
}
{% endhighlight %}
{% endtabs %}

### Open Delete Confirmation Popup

The delete confirmation popup is used to confirm the removal of an appointment before it is deleted. 

Use the [DeleteAppointment(object appointment)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_DeleteAppointment_System_Object_) method to display the delete confirmation popup. The appointment parameter specifies the appointment for which the confirmation is displayed. The appointment can be a SchedulerAppointment or a custom appointment object.

{% tabs %}
{% highlight xaml %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
        <Grid RowDefinitions="0.9*,0.1*">
            <scheduler:SfScheduler x:Name="Scheduler"
                                   View="Week"
                                   AppointmentEditorMode="Add,Edit"/>
            <Button Grid.Row="1" 
                    x:Name="Delete" 
                    Text="Delete" 
                    Clicked="Delete_Clicked" 
                    HeightRequest="50"
                    HorizontalOptions="Center"
                    VerticalOptions="Center"/>
        </Grid>
</ContentPage>
{% endhighlight %}
{% highlight c# hl_lines="25" %}
using Syncfusion.Maui.Scheduler;

...
public partial class MainPage : ContentPage
{
    public ObservableCollection<SchedulerAppointment> Events { get; set; }

    public MainPage()
    {
        InitializeComponent();
        this.Events = new ObservableCollection<SchedulerAppointment>();
        this.Events.Add(new SchedulerAppointment()
        {
            StartTime = DateTime.Today.AddHours(9),
            EndTime = DateTime.Today.AddHours(10),
            Subject = "Client Meeting",
            Location = "Hutchison road",
        });

        this.Scheduler.AppointmentsSource = this.Events;
    }

     private void Delete_Clicked(object sender, EventArgs e)
    {
        this.Scheduler.DeleteAppointment(this.Events[0]);
    }
}
{% endhighlight %}
{% endtabs %}

## Appointment Editor Validation

The Scheduler provides built-in validation support for the default appointment editor through the `EditorValidation` property of `SfScheduler`. You can use the `SchedulerAppointmentEditorValidation` class to validate appointment details before they are saved.

Validation can be applied to the Subject, Location, and Description fields using the `SchedulerFieldValidationRule` class. The appointment editor also validates the selected start and end date/time values and prevents users from saving appointments with invalid date or time ranges.

When validation fails, the editor displays an error message and highlights the corresponding field until the validation errors are resolved.

### Enable appointment editor validation

Use the `SchedulerAppointmentEditorValidation` class to define validation rules and assign it to the `EditorValidation` property.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="6" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="10 11 12 14 17 19 22 24" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();

        scheduler.EditorValidation = new SchedulerAppointmentEditorValidation()
        {
            Subject = new SchedulerFieldValidationRule()
            {
                IsRequired = true,
            },
        };
    }
}
{% endhighlight %}
{% endtabs %}

### Field validation rules

The `SchedulerFieldValidationRule` class provides the following validation options for the Subject, Location, and Description fields.

<table border="1">
    <tr>
        <th>Property<br/>
            <br/></th>        
        <th>Description<br/>
            <br/></th>
    </tr>
   <tr>
      <td>IsRequired</td>
      <td>Specifies whether a value is required.</td>
    </tr>
    <tr>
      <td>MinLength</td>
      <td>Specifies the minimum number of characters allowed.</td>
    </tr>
    <tr>
      <td>MaxLength</td>
      <td>Specifies the maximum number of characters allowed.</td>
    </tr>
    <tr>
      <td>RegexPattern</td>
      <td>Specifies a regular expression pattern used to validate the input value.</td>
    </tr>
    <tr>
      <td>RequiredErrorMessage</td>
      <td>Specifies the error message displayed when a required field is empty.</td>
    </tr>
    <tr>
      <td>MinLengthErrorMessage</td>
      <td>Specifies the error message displayed when the input is shorter than the minimum length.</td>
    </tr>
    <tr>
      <td>MaxLengthErrorMessage</td>
      <td>Specifies the error message displayed when the input exceeds the maximum length.</td>
    </tr>
    <tr>
      <td>RegexErrorMessage</td>
      <td>Specifies the error message displayed when the input does not match the specified regular expression pattern.</td>
    </tr>
</table>

#### Required field validation

To require users to enter a value before saving an appointment, set the `IsRequired` property to `true`.

{% tabs %}
{% highlight xaml tabtitle="XAML" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="13" %}
using Syncfusion.Maui.Scheduler;
. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();

        scheduler.EditorValidation = new SchedulerAppointmentEditorValidation()
        {
            Subject = new SchedulerFieldValidationRule()
            {
                IsRequired = true,
            },

            Location = new SchedulerFieldValidationRule()
            {
                IsRequired = true
            }

            Description = new SchedulerFieldValidationRule()
            {
                IsRequired = true
            }
        };
    }
}
{% endhighlight %}
{% endtabs %}

When the field is left empty, the editor displays an error message and prevents the appointment from being saved.

![Appointment-editor-validation-in-.NET-MAUI-SfScheduler](images/appointment-editor/appointment-editor-validation.png)

#### Length validation

Use the `MinLength` and `MaxLength` properties to restrict the number of characters that can be entered.

{% tabs %}
{% highlight xaml tabtitle="XAML" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="14 15" %}
using Syncfusion.Maui.Scheduler;
. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();

        scheduler.EditorValidation = new SchedulerAppointmentEditorValidation()
        {
            Subject = new SchedulerFieldValidationRule()
            {
                IsRequired = true,
                MinLength = 5,
                MaxLength = 20
            },
        };
    }
}
{% endhighlight %}
{% endtabs %}

![Appointment-editor-length-validation-in-.NET-MAUI-SfScheduler](images/appointment-editor/appointment-editor-length-validation.png)

#### Pattern validation

Input values can be validated against a regular expression by using the `RegexPattern` property.

{% tabs %}
{% highlight xaml tabtitle="XAML" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="16" %}
using Syncfusion.Maui.Scheduler;
. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();

        scheduler.EditorValidation = new SchedulerAppointmentEditorValidation()
        {
            Subject = new SchedulerFieldValidationRule()
            {
                IsRequired = true,
                MinLength = 5,
                MaxLength = 20,
                RegexPattern = @"^[A-Za-z0-9\s]+$"
            },
        };
    }
}
{% endhighlight %}
{% endtabs %}

This configuration allows only letters, numbers, and spaces in the subject field.

![Appointment-editor-pattern-validation-in-.NET-MAUI-SfScheduler](images/appointment-editor/appointment-editor-pattern-validation.png)

#### Custom error messages

Each validation rule supports custom error messages that can be displayed when validation fails.

{% tabs %}
{% highlight xaml tabtitle="XAML" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="14 16 18 20" %}
using Syncfusion.Maui.Scheduler;
. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();

        scheduler.EditorValidation = new SchedulerAppointmentEditorValidation()
        {
            Subject = new SchedulerFieldValidationRule()
            {
                IsRequired = true,
                RequiredErrorMessage = "Please enter an appointment title.",
                MinLength = 5,
                MinLengthErrorMessage = "The subject must contain at least 5 characters.",
                MaxLength = 20,
                MaxLengthErrorMessage = "The subject must contain at most 20 characters.",
                RegexPattern = @"^[A-Za-z0-9\s]+$",
                RegexErrorMessage = "The subject can only contain letters, numbers, and spaces."
            },
        };
    }
}
{% endhighlight %}
{% endtabs %}

![Appointment-editor-custom-error-message-validation-in-.NET-MAUI-SfScheduler](images/appointment-editor/appointment-editor-custom-error-message.png)

#### Validate appointment date and time range

The built-in editor automatically validates the selected appointment start and end values. An appointment cannot be saved when the end date or time occurs before the start date or time.

{% tabs %}
{% highlight xaml tabtitle="XAML" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit">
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

        scheduler.EditorValidation = new SchedulerAppointmentEditorValidation()
        {
            EndTimeBeforeStartTimeErrorMessage = "End time must be later than start time."
        };
    }
}
{% endhighlight %}
{% endtabs %}

N> Appointment editor validation is not applicable when `AppointmentEditorTemplate` is used.

## Customize the appointment editor using template

The `AppointmentEditorTemplate` property of [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html) allows you to replace the built-in appointment editor with your own content. The template is used for both adding and editing appointments. The default value is `null`, which displays the built-in editor.

The binding context of the template is an `AppointmentEditorDetails` object, which has the following members.

<table>
    <tr>
        <th>Member</th>
        <th>Description</th>
    </tr>
    <tr>
        <td>HeaderText</td>
        <td>Gets the localized heading for the current operation, either create or edit appointment.</td>
    </tr>
    <tr>
        <td>SchedulerAppointment</td>
        <td>Gets the appointment that is being created or edited. Bind the editor fields to its properties.</td>
    </tr>
    <tr>
        <td>Save()</td>
        <td>Saves the appointment in the same way as the Save button of the built-in editor.</td>
    </tr>
    <tr>
        <td>Cancel()</td>
        <td>Discards the changes and closes the editor in the same way as the Cancel button of the built-in editor.</td>
    </tr>
    <tr>
        <td>Close()</td>
        <td>Closes the editor popup without saving or cancelling.</td>
    </tr>
</table>

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" hl_lines="4" %}

<scheduler:SfScheduler x:Name="Scheduler"
                       View="Week"
                       AppointmentEditorMode="Add,Edit">
    <scheduler:SfScheduler.AppointmentEditorTemplate>
        <DataTemplate>
            <ScrollView>
                <Border StrokeThickness="0"
                        Background="#F8FAFC"
                        StrokeShape="RoundRectangle 20"
                        Padding="20">
                    <VerticalStackLayout Spacing="16">
                        <!-- Header -->
                        <Border Background="#6750A4"
                                StrokeThickness="0"
                                StrokeShape="RoundRectangle 12"
                                Padding="12">
                        <Label Text="{Binding HeaderText}"
                               TextColor="White"
                               FontSize="20"
                               FontAttributes="Bold"
                               HorizontalOptions="Center"/>
                        </Border>
                        <!-- Subject -->
                        <VerticalStackLayout Spacing="4">
                            <Label Text="Subject"
                                FontAttributes="Bold"
                                TextColor="#334155" />
                            <Entry Placeholder="Enter subject"
                                Background="#FFFFFF"
                                Text="{Binding SchedulerAppointment.Subject, Mode=TwoWay}" />
                        </VerticalStackLayout>
                        <!-- Start Time -->
                        <Frame BackgroundColor="#EEF2FF"
                               CornerRadius="12"
                               Padding="12">
                            <VerticalStackLayout Spacing="8">
                                <Label Text="Start Time"
                                       FontAttributes="Bold"
                                       TextColor="#4338CA" />
                                <Grid ColumnDefinitions="*,*" ColumnSpacing="12">
                                    <DatePicker Date="{Binding SchedulerAppointment.StartTime, Mode=TwoWay}" />
                                    <TimePicker Grid.Column="1" Time="{Binding SchedulerAppointment.StartTime.TimeOfDay, Mode=TwoWay}" />
                                </Grid>
                            </VerticalStackLayout>
                        </Frame>
                        <!-- End Time -->
                        <Frame BackgroundColor="#ECFDF5"
                               CornerRadius="12"
                               Padding="12">
                            <VerticalStackLayout Spacing="8">
                                <Label Text="End Time"
                                       FontAttributes="Bold"
                                       TextColor="#047857" />
                                <Grid ColumnDefinitions="*,*" ColumnSpacing="12">
                                    <DatePicker Date="{Binding SchedulerAppointment.EndTime, Mode=TwoWay}" />
                                    <TimePicker Grid.Column="1" Time="{Binding SchedulerAppointment.EndTime.TimeOfDay, Mode=TwoWay}" />
                                </Grid>
                            </VerticalStackLayout>
                        </Frame>
                        <!-- All-day -->
                        <Grid ColumnDefinitions="*,Auto">
                            <Label Text="All-Day Event"
                                   VerticalOptions="Center"
                                   FontAttributes="Bold"
                                   TextColor="#334155" />
                            <Switch Grid.Column="1"
                                    IsToggled="{Binding SchedulerAppointment.IsAllDay, Mode=TwoWay}" />
                        </Grid>
                        <!-- Notes -->
                        <VerticalStackLayout Spacing="4">
                            <Label Text="Notes"
                                   FontAttributes="Bold"
                                   TextColor="#334155" />
                            <Editor HeightRequest="120"
                                    Placeholder="Add notes"
                                    Background="#FFFFFF"
                                    Text="{Binding SchedulerAppointment.Notes, Mode=TwoWay}" />
                        </VerticalStackLayout>
                        <!-- Action Buttons -->
                        <Grid ColumnDefinitions="*,*,*" ColumnSpacing="10">
                            <Button Text="Save"
                                    BackgroundColor="#4F46E5"
                                    TextColor="White"
                                    CornerRadius="10"
                                    Clicked="OnEditorSaveClicked" />
                            <Button Grid.Column="1"
                                    Text="Cancel"
                                    BackgroundColor="#EF4444"
                                    TextColor="White"
                                    CornerRadius="10"
                                    Clicked="OnEditorCancelClicked" />
                            <Button Grid.Column="2"
                                    Text="Close"
                                    BackgroundColor="#64748B"
                                    TextColor="White"
                                    CornerRadius="10"
                                    Clicked="OnEditorCloseClicked" />
                        </Grid>
                    </VerticalStackLayout>
                </Border>
            </ScrollView>
        </DataTemplate>
    </scheduler:SfScheduler.AppointmentEditorTemplate>
</scheduler:SfScheduler>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}
using Syncfusion.Maui.Scheduler;
. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void OnEditorSaveClicked(object sender, EventArgs e)
    {
        if ((sender as BindableObject)?.BindingContext is AppointmentEditorDetails details)
        {
            details.Save();
        }
    }

    private void OnEditorCancelClicked(object sender, EventArgs e)
    {
        if ((sender as BindableObject)?.BindingContext is AppointmentEditorDetails details)
        {
            details.Cancel();
        }
    }
    
    private void OnEditorCloseClicked(object sender, EventArgs e)
    {
        if ((sender as BindableObject)?.BindingContext is AppointmentEditorDetails details)
        {
            details.Close();
        }
    }
}
{% endhighlight %}
{% endtabs %}

![Appointment-editor-template-in-.NET-MAUI-SfScheduler](images/appointment-editor/appointment-editor-template.png)

N> The template edits a copy of the appointment. The changes are applied to the appointment and the data source only when `Save()` is called. The [AppointmentEditorOpening](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_AppointmentEditorOpening) and [AppointmentEditorClosing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_AppointmentEditorClosing) events are still raised, and canceling the closing event prevents `Save()` from committing the appointment.

## Quick Info Template

The [QuickInfoTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_QuickInfoTemplate) property of [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html) lets you customize the content displayed in the quick info popup. By default, `QuickInfoTemplate` is `null`, and the built‑in quick info UI is shown. When a custom template is provided, it replaces the default popup with developer‑defined content.

N> The [AppointmentEditorMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorMode.html) property should be set to `Add` or `Edit` for the quick info popup to be shown.

The binding context of the template is a [QuickInfoPopupDetails](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.QuickInfoPopupDetails.html) instance that provides the associated [SchedulerAppointment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerAppointment.html) through its `SchedulerAppointment` property and the `EditAppointment`, `DeleteAppointment`, and `ClosePopup` methods to perform edit, delete, and close actions with the same behavior as the built‑in quick info icons.

{% tabs %}
{% highlight xaml tabtitle="XAML" %}
<ContentPage
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">

    <scheduler:SfScheduler x:Name="Scheduler"
                           AppointmentEditorMode="Add,Edit">
        <scheduler:SfScheduler.QuickInfoTemplate>
                <DataTemplate>
                    <Border
                        Margin="4"
                        Padding="20"
                        BackgroundColor="White"
                        Stroke="#FF9800"
                        StrokeThickness="2">
                        <Border.StrokeShape>
                            <RoundRectangle CornerRadius="24" />
                        </Border.StrokeShape>
                        <Grid
                            RowDefinitions="Auto,*,Auto"
                            RowSpacing="15">
                            <!-- Header -->
                            <Grid
                                Grid.Row="0"
                                ColumnDefinitions="44,*,44">
                                <BoxView
                                    Grid.Column="0"
                                    BackgroundColor="Transparent" />
                                <Label
                                    Grid.Column="1"
                                    Text="Meeting Details"
                                    FontSize="20"
                                    FontAttributes="Bold"
                                    TextColor="Black"
                                    HorizontalTextAlignment="Center"
                                    VerticalTextAlignment="Center" />
                                <!-- Close button at top-right -->
                                <Button
                                    Grid.Column="2"
                                    Text="&#xE70B;"
                                    FontFamily="MauiMaterialAssets"
                                    FontSize="24"
                                    FontAttributes="Bold"
                                    TextColor="#555555"
                                    BackgroundColor="Transparent"
                                    Padding="0"
                                    WidthRequest="40"
                                    HeightRequest="40"
                                    HorizontalOptions="End"
                                    VerticalOptions="Start"
                                    Clicked="OnCloseClicked" />
                            </Grid>
                            <!-- Appointment details -->
                            <VerticalStackLayout
                                Grid.Row="1"
                                Padding="10,5"
                                Spacing="10"
                                HorizontalOptions="Center"
                                VerticalOptions="Center">
                                <Label
                                    FontSize="22"
                                    FontAttributes="Bold"
                                    TextColor="Black"
                                    HorizontalOptions="Center"
                                    HorizontalTextAlignment="Center"
                                    Text="{Binding SchedulerAppointment.Subject}" />
                                <Label
                                    FontSize="15"
                                    TextColor="#555555"
                                    HorizontalOptions="Center"
                                    HorizontalTextAlignment="Center"
                                    Text="{Binding SchedulerAppointment.StartTime,
                                                   StringFormat='Start: {0:dd MMM yyyy, hh:mm tt}'}" />
                                <Label
                                    FontSize="15"
                                    TextColor="#555555"
                                    HorizontalOptions="Center"
                                    HorizontalTextAlignment="Center"
                                    Text="{Binding SchedulerAppointment.EndTime,
                                                   StringFormat='End: {0:dd MMM yyyy, hh:mm tt}'}" />
                            </VerticalStackLayout>
                            <!-- Bottom action buttons -->
                            <Grid
                                Grid.Row="2"
                                Margin="0,10,0,0"
                                ColumnDefinitions="*,*"
                                ColumnSpacing="12">
                                <Button
                                    Grid.Column="0"
                                    Text="Edit"
                                    FontSize="16"
                                    TextColor="White"
                                    BackgroundColor="#512BD4"
                                    CornerRadius="10"
                                    HeightRequest="48"
                                    Clicked="OnEditClicked" />
                                <Button
                                    Grid.Column="1"
                                    Text="Delete"
                                    FontSize="16"
                                    TextColor="White"
                                    BackgroundColor="#D32F2F"
                                    CornerRadius="10"
                                    HeightRequest="48"
                                    Clicked="OnDeleteClicked" />
                            </Grid>
                        </Grid>
                    </Border>
                </DataTemplate>
            </scheduler:SfScheduler.QuickInfoTemplate>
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
        SfScheduler scheduler = new SfScheduler();
        scheduler.AppointmentEditorMode = AppointmentEditorMode.Edit;
        scheduler.QuickInfoTemplate = new DataTemplate(() =>
        {
            var border = new Border
            {
                Margin = 4,
                Padding = 20,
                BackgroundColor = Colors.White,
                Stroke = Color.FromArgb("#FF9800"),
                StrokeThickness = 2,
                StrokeShape = new RoundRectangle
                {
                    CornerRadius = new CornerRadius(24)
                }
            };

            var rootGrid = new Grid
            {
                RowDefinitions =
                {
                    new RowDefinition(GridLength.Auto),
                    new RowDefinition(GridLength.Star),
                    new RowDefinition(GridLength.Auto)
                },
                RowSpacing = 15
            };

            // Header
            var headerGrid = new Grid
            {
                ColumnDefinitions =
                {
                    new ColumnDefinition(44),
                    new ColumnDefinition(GridLength.Star),
                    new ColumnDefinition(44)
                }
            };

            headerGrid.Add(new BoxView
            {
                BackgroundColor = Colors.Transparent
            }, 0, 0);

            headerGrid.Add(new Label
            {
                Text = "Meeting Details",
                FontSize = 20,
                FontAttributes = FontAttributes.Bold,
                TextColor = Colors.Black,
                HorizontalTextAlignment = TextAlignment.Center,
                VerticalTextAlignment = TextAlignment.Center
            }, 1, 0);

            var closeButton = new Button
            {
                Text = "\uE70B",
                FontFamily = "MauiMaterialAssets",
                FontSize = 24,
                FontAttributes = FontAttributes.Bold,
                TextColor = Color.FromArgb("#555555"),
                BackgroundColor = Colors.Transparent,
                Padding = 0,
                WidthRequest = 40,
                HeightRequest = 40,
                HorizontalOptions = LayoutOptions.End,
                VerticalOptions = LayoutOptions.Start
            };

            closeButton.Clicked += OnCloseClicked;

            headerGrid.Add(closeButton, 2, 0);

            // Appointment details
            var detailsLayout = new VerticalStackLayout
            {
                Padding = new Thickness(10, 5),
                Spacing = 10,
                HorizontalOptions = LayoutOptions.Center,
                VerticalOptions = LayoutOptions.Center
            };

            var subjectLabel = new Label
            {
                FontSize = 22,
                FontAttributes = FontAttributes.Bold,
                TextColor = Colors.Black,
                HorizontalOptions = LayoutOptions.Center,
                HorizontalTextAlignment = TextAlignment.Center
            };
            subjectLabel.SetBinding(Label.TextProperty, "SchedulerAppointment.Subject");

            var startLabel = new Label
            {
                FontSize = 15,
                TextColor = Color.FromArgb("#555555"),
                HorizontalOptions = LayoutOptions.Center,
                HorizontalTextAlignment = TextAlignment.Center
            };
            startLabel.SetBinding(
                Label.TextProperty,
                new Binding(
                    "SchedulerAppointment.StartTime",
                    stringFormat: "Start: {0:dd MMM yyyy, hh:mm tt}"));

            var endLabel = new Label
            {
                FontSize = 15,
                TextColor = Color.FromArgb("#555555"),
                HorizontalOptions = LayoutOptions.Center,
                HorizontalTextAlignment = TextAlignment.Center
            };
            endLabel.SetBinding(
                Label.TextProperty,
                new Binding(
                    "SchedulerAppointment.EndTime",
                    stringFormat: "End: {0:dd MMM yyyy, hh:mm tt}"));

            detailsLayout.Children.Add(subjectLabel);
            detailsLayout.Children.Add(startLabel);
            detailsLayout.Children.Add(endLabel);

            // Bottom buttons
            var buttonGrid = new Grid
            {
                Margin = new Thickness(0, 10, 0, 0),
                ColumnDefinitions =
                {
                    new ColumnDefinition(GridLength.Star),
                    new ColumnDefinition(GridLength.Star)
                },
                ColumnSpacing = 12
            };

            var editButton = new Button
            {
                Text = "Edit",
                FontSize = 16,
                TextColor = Colors.White,
                BackgroundColor = Color.FromArgb("#512BD4"),
                CornerRadius = 10,
                HeightRequest = 48
            };
            editButton.Clicked += OnEditClicked;

            var deleteButton = new Button
            {
                Text = "Delete",
                FontSize = 16,
                TextColor = Colors.White,
                BackgroundColor = Color.FromArgb("#D32F2F"),
                CornerRadius = 10,
                HeightRequest = 48
            };
            deleteButton.Clicked += OnDeleteClicked;

            buttonGrid.Add(editButton, 0, 0);
            buttonGrid.Add(deleteButton, 1, 0);

            rootGrid.Add(headerGrid);
            Grid.SetRow(headerGrid, 0);

            rootGrid.Add(detailsLayout);
            Grid.SetRow(detailsLayout, 1);

            rootGrid.Add(buttonGrid);
            Grid.SetRow(buttonGrid, 2);

            border.Content = rootGrid;

            return border;
        });
    }

    private void OnEditClicked(object sender, EventArgs e)
    {
        if (((Button)sender).BindingContext is QuickInfoPopupDetails details)
        {
            details.EditAppointment();
        }
    }

    private void OnDeleteClicked(object sender, EventArgs e)
    {
        if (((Button)sender).BindingContext is QuickInfoPopupDetails details)
        {
            details.DeleteAppointment();
        }
    }

    private void OnCloseClicked(object sender, EventArgs e)
    {
        if (((Button)sender).BindingContext is QuickInfoPopupDetails details)
        {
            details.ClosePopup();
        }
    }
}
{% endhighlight %}
{% endtabs %}

![Quick-Info-Template-In-.NET-MAUI-SfScheduler](images/appointment-editor/quick-info-template.png)

### QuickInfoPopupDetails

The [QuickInfoPopupDetails](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.QuickInfoPopupDetails.html) class provides the data context and action methods available inside the `QuickInfoTemplate`. It exposes the [SchedulerAppointment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.QuickInfoPopupDetails.html#Syncfusion_Maui_Scheduler_QuickInfoPopupDetails_SchedulerAppointment) associated with the currently displayed quick info popup, along with three methods that mirror the built‑in quick info actions.

### SchedulerAppointment

Gets the [SchedulerAppointment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SchedulerAppointment.html) for which the quick info popup is displayed. Bind it inside the template to surface appointment details such as subject, start time, end time, location, and notes.

{% tabs %}
{% highlight xaml tabtitle="XAML" %}
<scheduler:SfScheduler.QuickInfoTemplate>
    <DataTemplate>
        <Label Text="{Binding SchedulerAppointment.Subject}" />
    </DataTemplate>
</scheduler:SfScheduler.QuickInfoTemplate>
{% endhighlight %}
{% endtabs %}

### EditAppointment

The `EditAppointment` method opens the appointment editor for the associated appointment, replicating the behavior of the built‑in edit icon of the quick info popup.

{% tabs %}
{% highlight c# tabtitle="C#" %}
private void OnEditClicked(object sender, EventArgs e)
{
    if (((Button)sender).BindingContext is QuickInfoPopupDetails details)
    {
        details.EditAppointment();
    }
}
{% endhighlight %}
{% endtabs %}

### DeleteAppointment

The `DeleteAppointment` method deletes the appointment associated with the quick info popup and closes the popup, the same behavior as the built‑in delete icon. If the appointment is recurring, the recurrence edit mode selection popup is displayed when required.

{% tabs %}
{% highlight c# tabtitle="C#" %}
private void OnDeleteClicked(object sender, EventArgs e)
{
    if (((Button)sender).BindingContext is QuickInfoPopupDetails details)
    {
        details.DeleteAppointment();
    }
}
{% endhighlight %}
{% endtabs %}

### ClosePopup

The `ClosePopup` method closes the quick info popup, the same behavior as the built‑in close icon.

{% tabs %}
{% highlight c# tabtitle="C#" %}
private void OnCloseClicked(object sender, EventArgs e)
{
    if (((Button)sender).BindingContext is QuickInfoPopupDetails details)
    {
        details.ClosePopup();
    }
}
{% endhighlight %}
{% endtabs %}

## Change the popup size

The size of the appointment editor and the quick info popup can be customized using the following properties of [SfScheduler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html). The default value of all of them is `-1`, which keeps the default size of the platform, including the full screen display on mobile devices.

<table>
    <tr>
        <th>Property</th>
        <th>Description</th>
    </tr>
    <tr>
        <td>AppointmentEditorWidth</td>
        <td>Sets the width of the appointment editor popup.</td>
    </tr>
    <tr>
        <td>AppointmentEditorHeight</td>
        <td>Sets the height of the appointment editor popup.</td>
    </tr>
    <tr>
        <td>QuickInfoPopupWidth</td>
        <td>Sets the width of the quick info popup.</td>
    </tr>
    <tr>
        <td>QuickInfoPopupHeight</td>
        <td>Sets the height of the quick info popup.</td>
    </tr>
</table>

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" hl_lines="3 4 5 6" %}

<scheduler:SfScheduler x:Name="Scheduler"
                       View="Week"
                       AppointmentEditorWidth="720"
                       AppointmentEditorHeight="640"
                       QuickInfoPopupWidth="420"
                       QuickInfoPopupHeight="360" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" hl_lines="9 10 11 12" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        this.Scheduler.AppointmentEditorWidth = 720;
        this.Scheduler.AppointmentEditorHeight = 640;
        this.Scheduler.QuickInfoPopupWidth = 420;
        this.Scheduler.QuickInfoPopupHeight = 360;
    }
}

{% endhighlight %}
{% endtabs %}

N> A value greater than zero is limited to the available window area, so that the popup is always visible. The sizes are applied to both the built-in and the custom editor, and they can be changed at runtime.

## Events

### Appointment Editor Opening

The [AppointmentEditorOpening](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_AppointmentEditorOpening) event is raised before the appointment editor dialog appears. It occurs when an appointment is double‑tapped for modification or when a time slot is double‑tapped to create a new appointment. Set the event args' `Cancel` property to `true` to prevent the editor from opening.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="7" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit"
                           AppointmentEditorOpening="Scheduler_AppointmentEditorOpening">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="13" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void Scheduler_AppointmentEditorOpening(object? sender, AppointmentEditorOpeningEventArgs e)
    {
        e.Cancel = true;
    }
}
{% endhighlight %}
{% endtabs %}

The [AppointmentEditorOpeningEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorOpeningEventArgs.html) provides information about the editor opening operation.

- [Appointment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorOpeningEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorOpeningEventArgs_Appointment) : Retrieves the appointment that is being edited. The value will be null when the editor is opened to create a new appointment.
- [DateTime](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorOpeningEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorOpeningEventArgs_DateTime) : Indicates the date and time of the selected time slot.
- [Resource](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorOpeningEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorOpeningEventArgs_Resource) : Returns the resource associated with the appointment. This is the single resource under the tapped time slot. When the editor is opened without a resource context, the value is null.
- [RecurringAppointmentEditMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorOpeningEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorOpeningEventArgs_RecurringAppointmentEditMode) : Specifies the edit mode applied when modifying a recurring appointment.
- [Cancel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorOpeningEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorOpeningEventArgs_Cancel) : Set to `true` to prevent the appointment editor from opening.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="7" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit"
                           AppointmentEditorOpening="Scheduler_AppointmentEditorOpening">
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
    }

    private void Scheduler_AppointmentEditorOpening(object? sender, AppointmentEditorOpeningEventArgs e)
    {
        var appointment = e.Appointment;
        var dateTime = e.DateTime;
        var resource = e.Resource;
        var recurringAppointmentEditMode = e.RecurringAppointmentEditMode;
        // To prevent the editor from opening, uncomment the line below.
        // e.Cancel = true;
    }
}
{% endhighlight %}
{% endtabs %}

### Appointment Editor Closing

The [AppointmentEditorClosing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_AppointmentEditorClosing) event is triggered when the appointment editor is about to close after performing an action such as Add, Edit, Delete, or Cancel. This event allows you to control the close operation and optionally handle the performed action. Set the event args' `Cancel` property to `true` to stop the editor from closing.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="7" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit"
                           AppointmentEditorClosing="Scheduler_AppointmentEditorClosing">
    </scheduler:SfScheduler>
</ContentPage>
{% endhighlight %}
{% highlight c# tabtitle="C#" hl_lines="13" %}
using Syncfusion.Maui.Scheduler;

. . .
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void Scheduler_AppointmentEditorClosing(object? sender, AppointmentEditorClosingEventArgs e)
    {
        e.Cancel = true;
    }
}
{% endhighlight %}
{% endtabs %}
 
The [AppointmentEditorClosingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorClosingEventArgs.html) contains details about the operation performed in the editor.

- [Action](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorClosingEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorClosingEventArgs_Action) : Indicates the action executed in the editor. Possible values are members of the [AppointmentEditorAction](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorAction.html) enum: `Add`, `Edit`, `Delete`, or `Cancel`.
- [Appointment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorClosingEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorClosingEventArgs_Appointment) : Contains the appointment details associated with the performed action.
- [Resources](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorClosingEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorClosingEventArgs_Resources) : Provides the collection of resources assigned to the appointment. Note the difference from the `Resource` property of `AppointmentEditorOpeningEventArgs` — this is a collection that contains all resources linked to the appointment, not the single resource under a tapped slot.
- [Handled](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorClosingEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorClosingEventArgs_Handled) : Determines whether the scheduler should process the action automatically. When set to `true`, the scheduler skips its default add/edit/delete logic and the action must be persisted manually in the event handler (for example, by writing to a database or remote service).
- [Cancel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.AppointmentEditorClosingEventArgs.html#Syncfusion_Maui_Scheduler_AppointmentEditorClosingEventArgs_Cancel) : Set to `true` to keep the editor open and prevent it from closing.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="7" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit"
                           AppointmentEditorClosing="Scheduler_AppointmentEditorClosing">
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
    }

    private void Scheduler_AppointmentEditorClosing(object? sender, AppointmentEditorClosingEventArgs e)
    {
        var appointment = e.Appointment;
        var action = e.Action;
        var resources = e.Resources;
    }
}
{% endhighlight %}
{% endtabs %}

### Recurring Appointment Beginning Edit

The [RecurringAppointmentBeginningEdit](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.SfScheduler.html#Syncfusion_Maui_Scheduler_SfScheduler_RecurringAppointmentBeginningEdit) event occurs when a recurring appointment is edited or deleted. This event lets you control how recurring appointments are modified.
 
The [RecurringAppointmentBeginningEditEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.RecurringAppointmentBeginningEditEventArgs.html) contains details about the editing behavior of a recurring appointment.

- [EditMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.RecurringAppointmentBeginningEditEventArgs.html#Syncfusion_Maui_Scheduler_RecurringAppointmentBeginningEditEventArgs_EditMode) : Defines how the recurring appointment should be edited.
 
#### RecurringAppointmentEditMode Options

- [User](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.RecurringAppointmentEditMode.html#Syncfusion_Maui_Scheduler_RecurringAppointmentEditMode_User) : Displays a dialog prompting whether to edit a single occurrence or the entire series.
- [Occurrence](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.RecurringAppointmentEditMode.html#Syncfusion_Maui_Scheduler_RecurringAppointmentEditMode_Occurrence) : Edits only the selected occurrence in the series.
- [Series](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Scheduler.RecurringAppointmentEditMode.html#Syncfusion_Maui_Scheduler_RecurringAppointmentEditMode_Series) : Edits the entire recurring appointment series.

{% tabs %}
{% highlight xaml tabtitle="XAML" hl_lines="7" %}
<ContentPage   
    . . .
    xmlns:scheduler="clr-namespace:Syncfusion.Maui.Scheduler;assembly=Syncfusion.Maui.Scheduler">
    <scheduler:SfScheduler x:Name="scheduler"
                           View="Day"
                           AppointmentEditorMode="Add,Edit"
                           RecurringAppointmentBeginningEdit="Scheduler_RecurringAppointmentBeginningEdit">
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
    }

    private void Scheduler_RecurringAppointmentBeginningEdit(object? sender, RecurringAppointmentBeginningEditEventArgs e)
    {
        var editMode = e.EditMode;
    }
}
{% endhighlight %}
{% endtabs %}
