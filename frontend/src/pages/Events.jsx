import { useState, useEffect } from 'react';
import { eventsService } from '../services';
import { EventCard } from '../components/UI';

export default function Events() {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch events from API
    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await eventsService.getAll();
                console.log('Public events response:', response);
                if (response?.data?.data) {
                    setEvents(response.data.data);
                } else if (response?.data) {
                    setEvents(Array.isArray(response.data) ? response.data : []);
                }
            } catch (err) {
                console.error('Error fetching events:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    const eventDates = events.map(e => {
        const date = e.eventData?.startDate;
        return date ? new Date(date).toDateString() : null;
    }).filter(Boolean);

    const getCalendarDays = () => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        const firstDay = new Date(year, month, 1).getDay() || 7;
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const days = [];

        // Empty days before first of month
        for (let i = 1; i < firstDay; i++) {
            days.push({ day: null, isOther: true });
        }

        // Days of month
        for (let d = 1; d <= daysInMonth; d++) {
            const date = new Date(year, month, d);
            days.push({
                day: d,
                isToday: date.toDateString() === new Date().toDateString(),
                hasEvent: eventDates.includes(date.toDateString())
            });
        }

        return days;
    };

    const upcomingEvents = events.filter(e => {
        const startDate = e.eventData?.startDate;
        return startDate && new Date(startDate) > new Date();
    });

    const pastEvents = events.filter(e => {
        const startDate = e.eventData?.startDate;
        return startDate && new Date(startDate) <= new Date();
    });

    if (loading) {
        return (
            <section className="section">
                <div className="container" style={{ textAlign: 'center', padding: '3rem' }}>
                    <p>Chargement des événements...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="section">
            <div className="container">
                <h1 style={{ marginBottom: '2rem' }}>Événements</h1>

                <div className="events-layout">
                    {/* Calendar */}
                    <div className="calendar">
                        <div className="calendar__header">
                            <button
                                className="calendar__nav-btn"
                                onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
                                aria-label="Mois précédent"
                            >
                                ←
                            </button>
                            <span className="calendar__title">
                                {currentMonth.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                            </span>
                            <button
                                className="calendar__nav-btn"
                                onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
                                aria-label="Mois suivant"
                            >
                                →
                            </button>
                        </div>
                        <div className="calendar__weekdays">
                            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(d => (
                                <div key={d} className="calendar__weekday">{d}</div>
                            ))}
                        </div>
                        <div className="calendar__days">
                            {getCalendarDays().map((dayInfo, i) => (
                                <div
                                    key={i}
                                    className={`calendar__day ${dayInfo.isOther ? 'calendar__day--other' : ''} ${dayInfo.isToday ? 'calendar__day--today' : ''} ${dayInfo.hasEvent ? 'calendar__day--has-event' : ''}`}
                                >
                                    {dayInfo.day}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Events List */}
                    <div className="events-content">
                        <h2>À venir</h2>
                        {upcomingEvents.length > 0 ? (
                            <div className="events-grid" style={{ marginBottom: '3rem', marginTop: '1rem' }}>
                                {upcomingEvents.map(event => (
                                    <EventCard key={event._id} event={event} />
                                ))}
                            </div>
                        ) : (
                            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', marginBottom: '3rem' }}>
                                Aucun événement à venir pour le moment.
                            </p>
                        )}

                        {pastEvents.length > 0 && (
                            <>
                                <h2>Archives</h2>
                                <div className="events-grid" style={{ marginTop: '1rem' }}>
                                    {pastEvents.map(event => (
                                        <EventCard key={event._id} event={event} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
