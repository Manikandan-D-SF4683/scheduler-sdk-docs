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
    { Id: 7, Subject: 'Release Check', StartTime: new Date(year, 0, 15, 9, 0), EndTime: new Date(year, 0, 15, 10, 0) },
    { Id: 8, Subject: 'Sprint Review', StartTime: new Date(year, 0, 16, 10, 0), EndTime: new Date(year, 0, 16, 11, 30) },
    { Id: 9, Subject: 'Backlog Refinement', StartTime: new Date(year, 0, 19, 13, 0), EndTime: new Date(year, 0, 19, 14, 30) },
    { Id: 10, Subject: 'Architecture Workshop', StartTime: new Date(year, 0, 22, 9, 30), EndTime: new Date(year, 0, 22, 12, 0) },
    { Id: 11, Subject: 'Stakeholder Update', StartTime: new Date(year, 0, 25, 14, 0), EndTime: new Date(year, 0, 25, 15, 0) },
    { Id: 12, Subject: 'Testing Session', StartTime: new Date(year, 0, 28, 10, 0), EndTime: new Date(year, 0, 28, 12, 0) },
    { Id: 13, Subject: 'Release Planning', StartTime: new Date(year, 0, 31, 9, 0), EndTime: new Date(year, 0, 31, 11, 0) }
];
