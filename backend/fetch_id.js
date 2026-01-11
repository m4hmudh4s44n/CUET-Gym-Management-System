async function getScheduleId() {
    try {
        const response = await fetch('http://localhost:5000/api/schedule');
        const schedules = await response.json();
        if (schedules.length > 0) {
            console.log('ID_FOUND:' + schedules[0]._id);
        } else {
            console.log('No schedules found');
        }
    } catch (error) {
        console.error(error);
    }
}

getScheduleId();
