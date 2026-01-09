const cds = require('@sap/cds');

module.exports = cds.service.impl(async function() {
    const { Courses } = this.entities;

    this.on('READ', Courses, async () => {
        return [
            { ID: '1', Name: 'Math', Credits: 4 },
            { ID: '2', Name: 'Physics', Credits: 3 }
        ];
    });
});
