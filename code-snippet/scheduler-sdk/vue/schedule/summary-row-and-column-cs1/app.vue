<template>
    <div id='app'>
        <div id='container'>
            <ejs-schedule id='Schedule' width='100%' height='550px' :selectedDate='selectedDate'
                :currentView='currentView' :eventSettings='eventSettings' :summaryRow='summaryRow'
                :summaryColumn='summaryColumn' :renderSummaryCell='onRenderSummaryCell'>
                <e-views>
                    <e-view option='Week'></e-view>
                    <e-view option='TimelineWeek'></e-view>
                </e-views>
            </ejs-schedule>
        </div>
    </div>
</template>
<script>
import { summaryData } from './datasource.js';
import { ScheduleComponent, ViewsDirective, ViewDirective, Week, TimelineViews, Summary } from '@syncfusion/ej2-vue-schedule';

export default {
    name: 'App',
    components: {
        'ejs-schedule': ScheduleComponent,
        'e-views': ViewsDirective,
        'e-view': ViewDirective
    },
    data() {
        return {
            selectedDate: new Date(),
            currentView: 'Week',
            eventSettings: { dataSource: summaryData },
            summaryRow: { enable: true },
            summaryColumn: { enable: true, cellUnit: 'Slot' }
        }
    },
    methods: {
        onRenderSummaryCell(args) {
            if (args.renderType === 'SummaryRowLabel' || args.renderType === 'SummaryColumnLabel') {
                return;
            }
            const count = args.eventData ? args.eventData.length : 0;
            args.text = args.mode === 'Initial' ? 'Loading' : `${count} events`;
        }
    },
    provide: {
        schedule: [Week, TimelineViews, Summary]
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>
