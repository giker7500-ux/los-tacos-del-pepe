import React, { useEffect, useState } from 'react';

const timeZones = {
    EST: 'America/New_York',
    CST: 'America/Chicago',
    PST: 'America/Los_Angeles',
    UTC: 'UTC',
};

const Clock = () => {
    const [time, setTime] = useState({});

    useEffect(() => {
        const updateTime = () => {
            const newTime = {};
            for (const [key, value] of Object.entries(timeZones)) {
                newTime[key] = new Date().toLocaleString('en-US', { timeZone: value });
            }
            setTime(newTime);
        };

        updateTime();
        const intervalId = setInterval(updateTime, 1000);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="flex space-x-4 p-4">
            {Object.entries(time).map(([zone, currentTime]) => (
                <div key={zone} className="text-center border p-4 rounded-xl shadow-lg">
                    <h3 className="text-lg font-semibold">{zone}</h3>
                    <p className="text-2xl">{currentTime}</p>
                </div>
            ))}
        </div>
    );
};

export default Clock;
