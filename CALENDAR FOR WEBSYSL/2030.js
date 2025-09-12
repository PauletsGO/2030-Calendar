         document.addEventListener('DOMContentLoaded', () => {
            const calendarGrid = document.getElementById('calendar-grid');
            const currentMonthYearEl = document.getElementById('current-month-year');
            const currentDayOfWeekEl = document.getElementById('current-day-of-week');
            const displayDateFullEl = document.getElementById('display-date-full');
            const displayYearFullEl = document.getElementById('display-year-full');
            const prevMonthBtn = document.getElementById('prev-month-btn');
            const nextMonthBtn = document.getElementById('next-month-btn');

            let currentDate = new Date('2030-01-01');

            const holidays = [
                { 
                    month: 0, 
                    date: 1, 
                    link: 'Newyear.html', 
                    name: "New Year's Day" 
                },
                { 
                    month: 3, 
                    date: 9, 
                    link: 'Kagitingan.html', 
                    name: "Araw ng Kagitingan" 
                },
                { 
                    month: 3, 
                    date: 14, 
                    link: 'Feastofsacrifice.html', 
                    name: "Eid al-Adha (Feast of the Sacrifice)" 
                },
                { 
                    month: 3, 
                    date: 18, 
                    link: 'Maundythu.html', 
                    name: "Holy Week" 
                },
                { 
                    month: 3, 
                    date: 19, 
                    link: 'Goodfriday.html', 
                    name: "Holy week" 
                },
                { 
                    month: 4, 
                    date: 1, 
                    link: 'Labor.html', 
                    name: "Labor Day" 
                },
                { 
                    month: 5, 
                    date: 12, 
                    link: 'Independence.html', 
                    name: "Independence Day" 
                },
                { 
                    month: 7, 
                    date: 26, 
                    link: 'Nationalheroes.html', 
                    name: "National Heroes Day" 
                },
                { 
                    month: 10, 
                    date: 30, 
                    link: 'Bonifacio.html', 
                    name: "Bonifacio Day" 
                },
                { 
                    month: 11, 
                    date: 25, 
                    link: 'Christmas.html', 
                    name: "Christmas Day" 
                },
                { 
                    month: 11, 
                    date: 30, 
                    link: 'Rizal.html', 
                    name: "Rizal Day" 
                },
            ];

            function getWeekNumber(d) {
                d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
                d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
                const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
                const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
                return weekNo;
            }

            const renderCalendar = () => {
                const year = currentDate.getFullYear();
                const month = currentDate.getMonth();

                currentMonthYearEl.textContent = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
                
                currentDayOfWeekEl.textContent = '';
                displayDateFullEl.textContent = '';
                displayYearFullEl.textContent = '';

                const today = new Date();
                const firstDayOfMonth = new Date(year, month, 1).getDay();

                calendarGrid.innerHTML = '';

                let startingDate = new Date(year, month, 1 - firstDayOfMonth);

                for (let i = 0; i < 42; i++) {
                    const dayDate = new Date(startingDate);
                    dayDate.setDate(startingDate.getDate() + i);

                    if (i % 7 === 0) {
                        const weekNumberDiv = document.createElement('div');
                        weekNumberDiv.className = 'week-number';
                        weekNumberDiv.textContent = getWeekNumber(dayDate);
                        calendarGrid.appendChild(weekNumberDiv);
                    }

                    const day = dayDate.getDate();
                    const isOtherMonth = dayDate.getMonth() !== month;
                    const isToday = dayDate.getDate() === today.getDate() && dayDate.getMonth() === today.getMonth() && dayDate.getFullYear() === today.getFullYear();
                    
                    const holidayForThisDay = holidays.find(h => h.month === dayDate.getMonth() && h.date === day);
                    const isHoliday = !!holidayForThisDay;

                    const dayEl = createDayElement(day, isOtherMonth, isToday, isHoliday, holidayForThisDay, dayDate);
                    calendarGrid.appendChild(dayEl);
                }
            };

            const createDayElement = (day, isOtherMonth, isToday = false, isHoliday = false, holidayData = null, dayDate) => {
                const dayDiv = document.createElement('div');
                dayDiv.className = 'day font-medium flex-col p-1';

                const daySpan = document.createElement('span');
                daySpan.textContent = day;
                daySpan.className = 'text-center'
                
                dayDiv.appendChild(daySpan);

                if (isOtherMonth) {
                    dayDiv.classList.add('is-other-month');
                } else if (isToday) {
                    dayDiv.classList.add('is-today');
                }
                
                if (isHoliday) {
                    dayDiv.title = holidayData.name;
                    daySpan.classList.add('is-holiday');
                    const dotDiv = document.createElement('div');
                    dotDiv.className = 'dot is-holiday-dot mt-1';
                    dayDiv.appendChild(dotDiv);
                    dayDiv.addEventListener('click', () => {
                        window.location.href = holidayData.link;
                    });
                }
                
                dayDiv.addEventListener('click', () => {
                    if (!isOtherMonth) {
                        currentDayOfWeekEl.textContent = dayDate.toLocaleString('default', { weekday: 'long' });
                        displayDateFullEl.textContent = dayDate.toLocaleString('default', { month: 'long', day: 'numeric' });
                        displayYearFullEl.textContent = dayDate.getFullYear();
                    }
                });

                return dayDiv;
            };
            
            prevMonthBtn.addEventListener('click', () => {
                currentDate.setMonth(currentDate.getMonth() - 1);
                renderCalendar();
            });

            nextMonthBtn.addEventListener('click', () => {
                currentDate.setMonth(currentDate.getMonth() + 1);
                renderCalendar();
            });

            renderCalendar();
        });