var buildings = [
    { Text: 'North', Id: 1, Color: '#cb6bb2', Fixed: true },
    { Text: 'South', Id: 2, Color: '#56ca85', Fixed: false },
    { Text: 'East', Id: 3, Color: '#1aaa55', Fixed: false }
];

var rooms = [
    { Text: 'North 1', Id: 11, BuildingId: 1, Color: '#cb6bb2', Fixed: false },
    { Text: 'North 2', Id: 12, BuildingId: 1, Color: '#cb6bb2', Fixed: false },
    { Text: 'South 1', Id: 21, BuildingId: 2, Color: '#56ca85', Fixed: false },
    { Text: 'South 2', Id: 22, BuildingId: 2, Color: '#56ca85', Fixed: false },
    { Text: 'East 1', Id: 31, BuildingId: 3, Color: '#1aaa55', Fixed: false },
    { Text: 'East 2', Id: 32, BuildingId: 3, Color: '#1aaa55', Fixed: false }
];

var scheduleData = [
    { Id: 1, Subject: 'Planning', RoomId: 11, StartTime: new Date(2018, 3, 1, 9, 0), EndTime: new Date(2018, 3, 1, 11, 0) },
    { Id: 2, Subject: 'Review', RoomId: 22, StartTime: new Date(2018, 3, 1, 13, 0), EndTime: new Date(2018, 3, 1, 15, 0) },
    { Id: 3, Subject: 'Training', RoomId: 31, StartTime: new Date(2018, 3, 1, 10, 0), EndTime: new Date(2018, 3, 1, 12, 0) },
    { Id: 4, Subject: 'Demo', RoomId: 12, StartTime: new Date(2018, 3, 1, 11, 0), EndTime: new Date(2018, 3, 1, 12, 30) },
    { Id: 5, Subject: 'Standup', RoomId: 21, StartTime: new Date(2018, 3, 1, 9, 0), EndTime: new Date(2018, 3, 1, 9, 30) },
    { Id: 6, Subject: 'Workshop', RoomId: 32, StartTime: new Date(2018, 3, 8, 14, 0), EndTime: new Date(2018, 3, 8, 16, 0) },
    { Id: 7, Subject: 'Audit', RoomId: 22, StartTime: new Date(2018, 3, 12, 10, 0), EndTime: new Date(2018, 3, 12, 11, 30) }
];
