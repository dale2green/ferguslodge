document.addEventListener("DOMContentLoaded", () => {
  // 🔹 Nav Toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-menu"); // FIXED

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }

// Active link highlight on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


  // 🔹 Officer List
  const officers = [
    { title: "Worshipful Master", name: "Rufus Rogers" },
    { title: "Senior Warden", name: "Ryan Franklin" },
    { title: "Junior Warden", name: "Bo Huff" },
    { title: "Senior Deacon", name: "Michael Kissel" },
    { title: "Junior Deacon", name: "Mark Henson" },
    { title: "Senior Steward", name: "Steve Bowers" },
    { title: "Junior Steward", name: "Dean Thrasher" },
    { title: "Tyler", name: "Rick Morris" },
    { title: "Secretary", name: "Brad Johnson" },
    { title: "Treasurer", name: "Tony Keys" },
    { title: "Chaplain", name: "Cledus Jones" },
    { title: "Director of Work", name: "Jarrod Rowe" }
  ];

  const officerList = document.getElementById("officer-list");
  if (officerList) {
    officers.forEach(officer => {
      if (!officer.name) return;
      const li = document.createElement("li");
      li.className = "chairs";
      li.innerHTML = `<strong>${officer.title}</strong>: ${officer.name}`;
      officerList.appendChild(li);
    });
  }

  // 🔹 Auto-update footer year
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});


document.addEventListener("DOMContentLoaded", () => {

    const events = [
      {
            title: "Fergus Lodge Scholarship Program",
            date: "December 19, 2026",
            time: "6:00pm",
            desc: [
                "The Fergus Lodge Scholarship Program is now accepting applications for the upcoming year.",
        "This opportunity is available to Fergus Lodge members and their families.",
        "Certain eligibility requirements and conditions apply.",
        "Download the scholarship application below."
            ],
            download: {
              "label": "application here",
              "file": "../downloads/fergus_scholarship_app.pdf"},
            type: "light"
        },
        {
            title: "Family Night Dinner",
            date: "August 15, 2026",
            time: "6:30 PM",
            desc: [
                "Join us for a night of fellowship, food, and family.",
                "All members and guests welcome."
            ],
            type: "blue"
        },
        {
            title: "Past Masters Night",
            date: "October 24, 2026",
            time: "6:00 PM",
            desc: [
                "A special evening honoring our Past Masters and their service to the lodge."
            ],
            type: "light"
        },
        {
            title: "Regular Communication Meeting",
            date: "1st and 3rd Thursday",
            time: "6:30 PM",
            desc: [
                "Regular stated meeting is the 1st and 3rd Thursday of the month.",
                "Supper: 6:30 PM", "Commincation: 7:30 PM"
            ],
            type: "blue"
        },
    ];

    const eventsContainer = document.getElementById("events-container");

    if (eventsContainer) {
        events.forEach(event => {

            const sectionClass =
                event.type === "blue"
                    ? "section section-blue events-section"
                    : "section section-light events-section";

            const descHTML = event.desc
                .map(line => `${line}<br>`)
                .join("");
            // Generate a download link when an event has an attachment
            const downloadHTML = event.download?.file
                ? `<p class="event-download">
                    <a href="${event.download.file}" download>
                        ${event.download.label || "Download File"}
                    </a>
                  </p>`
                : "";

            const eventHTML = `
                <section class="${sectionClass}">
                    <div class="events-inner">
                        <div class="event-block">
                            <h2>${event.title}</h2>
                            <p class="event-date">
                                <strong>Date:</strong> ${event.date}<br>
                                <strong>Time:</strong> ${event.time}
                            </p>
                            <p class="event-desc">${descHTML}</p>
                            ${downloadHTML}
                        </div>
                    </div>
                </section>
            `;

            eventsContainer.insertAdjacentHTML("beforeend", eventHTML);
        });
    }

});
