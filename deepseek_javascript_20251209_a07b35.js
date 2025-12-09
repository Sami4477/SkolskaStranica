// script.js - Osnovni JavaScript za interaktivnost

document.addEventListener('DOMContentLoaded', function() {
    // Inicijalizacija kalendara ako postoji na stranici
    if (document.getElementById('calendarGrid')) {
        initCalendar();
    }
});

// Kalendar
function initCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const monthYear = document.getElementById('monthYear');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    
    if (!calendarGrid) return;
    
    const today = new Date();
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();
    
    const monthNames = [
        "Januar", "Februar", "Mart", "April", "Maj", "Juni",
        "Juli", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"
    ];
    
    function renderCalendar() {
        // Očisti kalendar
        calendarGrid.innerHTML = '';
        
        // Postavi mjesec i godinu
        if (monthYear) {
            monthYear.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        }
        
        // Dodaj dane u sedmici
        const daysOfWeek = ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"];
        daysOfWeek.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day header';
            dayElement.textContent = day;
            calendarGrid.appendChild(dayElement);
        });
        
        // Prvi dan u mjesecu
        const firstDay = new Date(currentYear, currentMonth, 1);
        // Zadnji dan u mjesecu
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        // Dan u sedmici za prvi dan (0 = nedjelja, 1 = ponedjeljak)
        let startingDay = firstDay.getDay();
        // Prilagodi za naš format (ponedjeljak = 0)
        startingDay = startingDay === 0 ? 6 : startingDay - 1;
        
        // Prazni dani prije početka mjeseca
        for (let i = 0; i < startingDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day';
            calendarGrid.appendChild(emptyDay);
        }
        
        // Dani u mjesecu
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;
            
            // Označi današnji dan
            if (day === today.getDate() && 
                currentMonth === today.getMonth() && 
                currentYear === today.getFullYear()) {
                dayElement.classList.add('today');
            }
            
            // Dodaj event za određene dane
            if ((day === 5 || day === 15 || day === 25) && currentMonth === 8) {
                dayElement.classList.add('event');
                dayElement.title = 'Školski događaj';
            }
            
            calendarGrid.appendChild(dayElement);
        }
    }
    
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', function() {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        });
    }
    
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', function() {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar();
        });
    }
    
    // Inicijalno renderovanje
    renderCalendar();
}