/**
 * Schedule datasource spec
 */
export let resourceData: Object[] = [
    { Id: 1, Text: 'Amelia', Color: '#ea7a57', Fixed: true },
    { Id: 2, Text: 'Daniel', Color: '#357cd2', Fixed: false },
    { Id: 3, Text: 'Sophia', Color: '#7fa900', Fixed: false },
    { Id: 4, Text: 'Liam', Color: '#df5286', Fixed: false },
    { Id: 5, Text: 'Olivia', Color: '#00bdae', Fixed: false },
    { Id: 6, Text: 'Noah', Color: '#fec200', Fixed: false }
];

const now = new Date();
const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
const subjects = ['Planning', 'Review', 'Design Sync', 'Development', 'Testing'];

export let scheduleData: Object[] = [];
for (let i = 0; i < resourceData.length; i++) {
    for (let day = 0; day < 5; day++) {
        const start = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + day, 9 + (i % 3), 0);
        scheduleData.push({
            Id: scheduleData.length + 1,
            Subject: subjects[(i + day) % subjects.length],
            StartTime: start,
            EndTime: new Date(start.getTime() + 2 * 60 * 60 * 1000),
            ResourceId: resourceData[i].Id
        });
    }
}
