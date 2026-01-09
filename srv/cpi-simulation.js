const cds = require('@sap/cds');

module.exports = cds.service.impl(async function() {
    const { Students } = this.entities;

    this.on('REGISTER_STUDENT', async (req) => {
        const { Name, Dept, Email } = req.data;
        return await cds.transaction(req).run(
            INSERT.into('Students').entries({ ID: cds.utils.uuid(), Name, Dept, Email })
        );
    });
});
