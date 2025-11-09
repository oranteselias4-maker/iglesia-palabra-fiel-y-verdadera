// Calendario simple interactivo

document.addEventListener('DOMContentLoaded', function() {
    const calendarEl = document.getElementById('calendar');
    if (!calendarEl) return;

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    function generateCalendar(month, year) {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let calendarHTML = '<table class="calendar-table">';
        calendarHTML += '<thead><tr><th>Dom</th><th>Lun</th><th>Mar</th><th>Mié</th><th>Jue</th><th>Vie</th><th>Sáb</th></tr></thead><tbody><tr>';

        for (let i = 0; i < firstDay; i++) {
            calendarHTML += '<td></td>';
        }

        for (let day = 1; day <= daysInMonth; day++) {
            if ((day + firstDay - 1) % 7 === 0 && day !== 1) {
                calendarHTML += '</tr><tr>';
            }
            // Marcar el día actual con clase especial
            if (day === today.getDate()) {
                calendarHTML += `<td class="today">${day}</td>`;
            } else {
                calendarHTML += `<td>${day}</td>`;
            }
        }

        calendarHTML += '</tr></tbody></table>';
        calendarEl.innerHTML = calendarHTML;
    }

    generateCalendar(currentMonth, currentYear);
});