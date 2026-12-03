/**
 * Schedule datasource spec
 */
const year = new Date().getFullYear();

export let scheduleData: Object[] = [
    { Id: 1, Subject: 'Kickoff', StartTime: new Date(year, 0, 2, 9, 0), EndTime: new Date(year, 0, 2, 10, 30) },
    { Id: 2, Subject: 'Design Review', StartTime: new Date(year, 0, 5, 13, 15), EndTime: new Date(year, 0, 5, 14, 45) },
    { Id: 3, Subject: 'Sprint Planning', StartTime: new Date(year, 0, 7, 9, 15), EndTime: new Date(year, 0, 7, 10, 45) },
    { Id: 4, Subject: 'Team Sync', StartTime: new Date(year, 0, 7, 11, 0), EndTime: new Date(year, 0, 7, 12, 0) },
    { Id: 5, Subject: 'Client Call', StartTime: new Date(year, 0, 8, 14, 0), EndTime: new Date(year, 0, 8, 15, 30) },
    { Id: 6, Subject: 'Retrospective', StartTime: new Date(year, 0, 12, 10, 0), EndTime: new Date(year, 0, 12, 11, 30) },
    { Id: 7, Subject: 'Release Check', StartTime: new Date(year, 0, 15, 9, 0), EndTime: new Date(year, 0, 15, 10, 0) }
];
