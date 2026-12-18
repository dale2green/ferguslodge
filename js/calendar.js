document.addEventListener("DOMContentLoaded", () => {

    // Calendar elements
    const monthTitle = document.getElementById("calendar-month");
    const calendarDays = document.getElementById("calendar-days");

    const prevMonthBtn = document.getElementById("prev-month");
    const nextMonthBtn = document.getElementById("next-month");
    const todayBtn = document.getElementById("today-btn");

    const selectedDateTitle = document.getElementById("selected-date");
    const selectedEvents = document.getElementById("selected-events");

    // Today's date
    const today = new Date();

    // Month currently being displayed
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();

    // Currently selected date
    let selectedDate = null;

    // =====================================
    // SPECIAL LODGE EVENTS
    // =====================================

    let specialEvents = [];

    // Load events from events.json
    async function loadSpecialEvents() {

        try {

            const response = await fetch("../data/events.json");

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const data = await response.json();

            if (!data || !Array.isArray(data.events)) {
                throw new Error("Invalid events.json format");
            }

            specialEvents = data.events;

            console.log("Special events loaded:", specialEvents);

            renderCalendar();
            displayUpcomingEvents();

            if (selectedDate) {
                displaySelectedDate();
            }

        } catch (error) {

            console.error("Error loading lodge events:", error);

            const upcomingContainer = document.getElementById(
                "upcoming-events-list"
            );

            if (upcomingContainer) {
                upcomingContainer.textContent =
                    "Special events could not be loaded.";
            }
        }
    }


    // =====================================
    // RECURRING LODGE MEETINGs
    // =====================================
    function isLodgeMeeting(date) {

        const day = date.getDate();
        const weekday = date.getDay();

        // Thursday = 4
        // First Thursday = days 1-7
        // Third thursday = days 15 - 21

        return weekday === 4 &&
        (
            (day >= 1 && day <= 7) ||
            (day >= 15 && day <= 21)
        );
    }


    // =====================================
    // GENERATE CALENDAR
    // =====================================

    function renderCalendar() {

        // Clear previous calendar
        calendarDays.innerHTML = "";

        // Display current month and year
        const monthName = new Date(
            currentYear,
            currentMonth,
            1
        ).toLocaleString("en-US", {
            month: "long",
            year: "numeric"
        });

        monthTitle.textContent = monthName;

        // First weekday of the month
        // Sunday = 0, Monday = 1, etc.
        const firstDay = new Date(
            currentYear,
            currentMonth,
            1
        ).getDay();

        // Number of days in the month
        const daysInMonth = new Date(
            currentYear,
            currentMonth + 1,
            0
        ).getDate();


        // =====================================
        // EMPTY CELLS BEFORE FIRST DAY
        // =====================================

        for (let i = 0; i < firstDay; i++) {

            const emptyCell = document.createElement("div");

            emptyCell.classList.add("calendar-day", "empty");

            calendarDays.appendChild(emptyCell);
        }


        // =====================================
        // GENERATE DAYS
        // =====================================

        for (let day = 1; day <= daysInMonth; day++) {

            const dayCell = document.createElement("button");

            dayCell.type = "button";

            dayCell.classList.add("calendar-day");

            dayCell.textContent = day;

            // Full date for this cell
            const cellDate = new Date(
                currentYear,
                currentMonth,
                day
            );

            // Display event title on lodge meeting dates
            if (isLodgeMeeting(cellDate)) {

                const eventTitle = document.createElement("span");

                eventTitle.classList.add("calendar-event-title");

                eventTitle.textContent = "Regular Stated Meeting";

                dayCell.setAttribute(
                    "aria-label",
                    `${day}, Regular Stated Meeting`
                );

                dayCell.appendChild(eventTitle);
            }


            // =====================================
            // DISPLAY SPECIAL EVENTS ON CALENDAR
            // =====================================

            // Format the date as YYYY-MM-DD
            const year = cellDate.getFullYear();

            const month = String(
                cellDate.getMonth() + 1
            ).padStart(2, "0");

            const date = String(
                cellDate.getDate()
            ).padStart(2, "0");

            const dateKey = `${year}-${month}-${date}`;

            // Find special events scheduled for this date
            const eventsForDay = specialEvents.filter(event => {
                return event.date === dateKey;
            });

            // Display each event title inside the calendar date
            eventsForDay.forEach(event => {

                const eventTitle = document.createElement("span");

                eventTitle.classList.add("calendar-event-title");

                eventTitle.textContent = event.title;

                dayCell.appendChild(eventTitle);

            });

            // Update the accessible date label
            if (eventsForDay.length > 0) {

                const titles = eventsForDay.map(event => event.title);

                if (isLodgeMeeting(cellDate)) {
                    titles.unshift("Regular Stated Meeting");
                }

                dayCell.setAttribute(
                    "aria-label",
                    `${cellDate.toDateString()}: ${titles.join(", ")}`
                );
            }

            // Highlight today's date
            if (
                day === today.getDate() &&
                currentMonth === today.getMonth() &&
                currentYear === today.getFullYear()
            ) {
                dayCell.classList.add("today");
            }

            // Highlight selected date
            if (
                selectedDate &&
                cellDate.toDateString() === selectedDate.toDateString()
            ) {
                dayCell.classList.add("selected");
            }

            // Click to select date
            dayCell.addEventListener("click", () => {

                selectedDate = cellDate;

                displaySelectedDate();

                renderCalendar();
            });

            calendarDays.appendChild(dayCell);
        }
    }


// =====================================
// DISPLAY SELECTED DATE AND EVENTS
// =====================================

function displaySelectedDate() {

    if (!selectedDate) return;

    const formattedDate = selectedDate.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }
    );

    selectedDateTitle.textContent = formattedDate;

    // Clear previous event details
    selectedEvents.innerHTML = "";

    // =====================================
    // REGULAR STATED MEETINGS
    // =====================================

    if (isLodgeMeeting(selectedDate)) {

        const meetingDetails = document.createElement("div");

        meetingDetails.classList.add("meeting-details");

        meetingDetails.innerHTML = `
            <h3>Regular Stated Meeting</h3>

            <p><strong>Location:</strong> Fergus Lodge #135</p>

            <p><strong>Supper:</strong> 6:30 PM</p>

            <p><strong>Meeting:</strong> 7:30 PM</p>

            <p>
                Regular stated communication of
                Fergus Lodge #135.
            </p>
        `;

        selectedEvents.appendChild(meetingDetails);
    }

    // =====================================
    // SPECIAL EVENTS
    // =====================================

    const year = selectedDate.getFullYear();

    const month = String(
        selectedDate.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        selectedDate.getDate()
    ).padStart(2, "0");

    const dateKey = `${year}-${month}-${day}`;

    const eventsForDay = specialEvents.filter(event => {
        return event.date === dateKey;
    });

    // Display each special event
    eventsForDay.forEach(event => {

        const eventDetails = document.createElement("div");

        eventDetails.classList.add("meeting-details");

        const title = document.createElement("h3");
        title.textContent = event.title;

        eventDetails.appendChild(title);

        if (event.time) {
            const time = document.createElement("p");
            time.textContent = `Time: ${event.time}`;
            eventDetails.appendChild(time);
        }

        if (event.location) {
            const location = document.createElement("p");
            location.textContent = `Location: ${event.location}`;
            eventDetails.appendChild(location);
        }

        if (event.description) {
            const description = document.createElement("p");
            description.textContent = event.description;
            eventDetails.appendChild(description);
        }

        // Scholarship application download link
        if (event.download && event.download.file) {

            const downloadParagraph = document.createElement("p");

            downloadParagraph.appendChild(
                document.createTextNode("Download the ")
            );

            const downloadLink = document.createElement("a");

            downloadLink.href = event.download.file;

            downloadLink.textContent = event.download.label || "application here";

            downloadLink.setAttribute("download", "");

            downloadLink.classList.add("event-download-link");

            downloadParagraph.appendChild(downloadLink);
            downloadParagraph.appendChild(
                document.createTextNode(".")
            );

            eventDetails.appendChild(downloadParagraph);
        }

        selectedEvents.appendChild(eventDetails);
    });

    // =====================================
    // NO EVENTS FOUND
    // =====================================

    if (
        !isLodgeMeeting(selectedDate) &&
        eventsForDay.length === 0
    ) {
        selectedEvents.innerHTML = `
            <p>No scheduled events for this date.</p>
        `;
    }
}


    // =====================================
    // MONTH NAVIGATION
    // =====================================

    prevMonthBtn.addEventListener("click", () => {

        currentMonth--;

        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }

        selectedDate = null;

        resetSelectedDate();

        renderCalendar();
    });


    nextMonthBtn.addEventListener("click", () => {

        currentMonth++;

        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }

        selectedDate = null;

        resetSelectedDate();

        renderCalendar();
    });


    // =====================================
    // RESET SELECTED DATE
    // =====================================

    function resetSelectedDate() {

        selectedDateTitle.textContent = "Select a Date";

        selectedEvents.innerHTML = `
            <p>
                Select a date on the calendar to view
                scheduled lodge activities.
            </p>
        `;
    }

    // =====================================
// UPCOMING LODGE EVENTS
// =====================================

function displayUpcomingEvents() {

    const upcomingContainer = document.getElementById(
        "upcoming-events-list"
    );

    if (!upcomingContainer) return;

    // Clear the existing list
    upcomingContainer.innerHTML = "";

    const allEvents = [];

    // Start searching from today at midnight
    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);

    // =====================================
    // GENERATE NEXT 5 REGULAR MEETINGS
    // =====================================

    const searchDate = new Date(todayDate);
    let meetingsFound = 0;

    while (meetingsFound < 5) {

        if (isLodgeMeeting(searchDate)) {

            allEvents.push({
                title: "Regular Stated Meeting",
                date: new Date(searchDate),
                time: "7:30 PM",
                supper: "6:30 PM",
                location: "Fergus Lodge #135",
                description: "Regular stated communication of Fergus Lodge #135."
            });

            meetingsFound++;
        }

        searchDate.setDate(searchDate.getDate() + 1);
    }

    // =====================================
    // ADD SPECIAL EVENTS FROM JSON
    // =====================================

    specialEvents.forEach(event => {

        // Expect YYYY-MM-DD
        if (
            typeof event.date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(event.date) ||
            typeof event.title !== "string" ||
            !event.title.trim()
        ) {
            return;
        }

        const [year, month, day] = event.date
            .split("-")
            .map(Number);

        // Construct a local date
        const eventDate = new Date(year, month - 1, day);

        // Reject invalid dates
        if (
            eventDate.getFullYear() !== year ||
            eventDate.getMonth() !== month - 1 ||
            eventDate.getDate() !== day
        ) {
            return;
        }

        // Only include today or future dates
        if (eventDate >= todayDate) {

            allEvents.push({
                ...event,
                date: eventDate
            });
        }
    });

    // =====================================
    // SORT EVENTS BY DATE
    // =====================================

    allEvents.sort((a, b) => {
        return a.date.getTime() - b.date.getTime();
    });

    // Display only the next five events
    const nextFiveEvents = allEvents.slice(0, 5);



    // =====================================
    // DISPLAY UPCOMING EVENTS
    // =====================================

    nextFiveEvents.forEach(event => {

        const formattedDate = event.date.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );

        const eventCard = document.createElement("div");
        eventCard.classList.add("upcoming-event-card");

        // Event title
        const title = document.createElement("h3");
        title.textContent = event.title;
        eventCard.appendChild(title);

        // Helper to create information lines
        function addInfo(label, value) {

            if (!value) return;

            const paragraph = document.createElement("p");

            const strong = document.createElement("strong");
            strong.textContent = `${label}: `;

            paragraph.appendChild(strong);
            paragraph.appendChild(
                document.createTextNode(value)
            );

            eventCard.appendChild(paragraph);
        }

        addInfo("Date", formattedDate);

        if (event.supper) {
            addInfo("Supper", event.supper);
            addInfo("Meeting", event.time);
        } else {
            addInfo("Time", event.time);
        }

        addInfo("Location", event.location);
        addInfo("Details", event.description);

        upcomingContainer.appendChild(eventCard);
    });

}


    // =====================================
    // RETURN TO TODAY
    // =====================================

    if (todayBtn) {

        todayBtn.addEventListener("click", () => {

            const currentToday = new Date();

            // Return to the current month and year
            currentMonth = currentToday.getMonth();
            currentYear = currentToday.getFullYear();

            // Select today's date
            selectedDate = currentToday;

            // Update the selected date information
            displaySelectedDate();

            // Refresh the calendar
            renderCalendar();

        });

    }

    // =====================================
    // INITIALIZE CALENDAR
    // =====================================

    renderCalendar();
    displayUpcomingEvents();
    loadSpecialEvents();

});