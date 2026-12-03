<template>
    <div id='app'>
        <div id='container'>
            <ejs-schedule id='Schedule' width='100%' height='600px' :selectedDate='selectedDate'
                :currentView='currentView' :group='group' :eventSettings='eventSettings'
                :groupSummary='groupSummary' :summaryRow='summaryRow' :summaryColumn='summaryColumn'
                :renderSummaryCell='onRenderSummaryCell'>
                <e-views>
                    <e-view option='TimelineWeek'></e-view>
                </e-views>
                <e-resources>
                    <e-resource field='BuildingId' title='Building' name='Buildings' :dataSource='buildings'
                        textField='text' idField='id'>
                    </e-resource>
                    <e-resource field='RoomId' title='Room' name='Rooms' :dataSource='rooms'
                        textField='text' idField='id' groupIDField='buildingId'>
                    </e-resource>
                </e-resources>
            </ejs-schedule>
        </div>
    </div>
</template>
<script setup>
import { provide } from 'vue';
import { groupSummaryData, buildings, rooms } from './datasource.js';
import { ScheduleComponent as EjsSchedule, ViewsDirective as EViews, ViewDirective as EView, ResourcesDirective as EResources, ResourceDirective as EResource, TimelineViews, Summary } from '@syncfusion/ej2-vue-schedule';

const selectedDate = new Date();
const currentView = 'TimelineWeek';
const group = { resources: ['Buildings', 'Rooms'] };
const eventSettings = { dataSource: groupSummaryData };
const groupSummary = {
    enable: true,
    resources: ['Buildings'],
    cellUnit: 'Hour',
    template: '<strong class="group-summary-template">${eventData.length} events</strong>'
};
const summaryRow = { enable: true, cellUnit: 'Date' };
const summaryColumn = { enable: true };

const onRenderSummaryCell = (args) => {
    if (args.renderType === 'SummaryRow' ||
        args.renderType === 'SummaryColumn' ||
        args.renderType === 'SummaryTotal') {
        const count = args.eventData ? args.eventData.length : 0;
        args.text = `${count} events`;
    }
};

provide('schedule', [TimelineViews, Summary]);
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/schedule/index.css";
</style>
