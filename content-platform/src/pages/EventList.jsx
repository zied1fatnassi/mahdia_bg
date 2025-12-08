import { useState } from 'react';
import { Search, MapPin, Calendar, Clock } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Link } from 'react-router-dom';

const EventList = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const events = [
        { id: 1, title: 'Web Dev Summit 2023', date: 'Nov 15, 2023', time: '10:00 AM', location: 'Online', category: 'Conference', description: 'Annual summit for web developers.' },
        { id: 2, title: 'React Conf', date: 'Dec 05, 2023', time: '09:00 AM', location: 'San Francisco', category: 'Conference', description: 'The official React conference.' },
        { id: 3, title: 'Local Meetup: JS Night', date: 'Oct 30, 2023', time: '06:00 PM', location: 'New York', category: 'Meetup', description: 'Networking and lightning talks.' },
        { id: 4, title: 'Design Systems Workshop', date: 'Nov 20, 2023', time: '02:00 PM', location: 'London', category: 'Workshop', description: 'Hands-on workshop on building design systems.' },
    ];

    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container mt-lg">
            <div className="flex flex-col md:flex-row justify-between items-center mb-lg gap-md">
                <div>
                    <h1 className="text-3xl font-bold text-main mb-xs">Events</h1>
                    <p className="text-muted">Join our upcoming events and meetups.</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Input
                        placeholder="Search events..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="mb-0"
                    />
                    <Search size={18} className="absolute right-3 top-3 text-muted" />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-md">
                {filteredEvents.map((event) => (
                    <Card key={event.id} className="flex flex-col md:flex-row gap-md p-0 overflow-hidden">
                        <div className="bg-primary text-white p-md flex flex-col items-center justify-center min-w-[150px] text-center">
                            <span className="text-3xl font-bold">{event.date.split(' ')[1].replace(',', '')}</span>
                            <span className="text-lg uppercase">{event.date.split(' ')[0]}</span>
                            <span className="text-sm opacity-80">{event.date.split(' ')[2]}</span>
                        </div>
                        <div className="p-md flex-grow flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start">
                                    <h3 className="text-xl font-bold mb-xs">{event.title}</h3>
                                    <span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded text-muted">{event.category}</span>
                                </div>
                                <p className="text-muted mb-md">{event.description}</p>
                                <div className="flex flex-wrap gap-md text-sm text-muted mb-md">
                                    <div className="flex items-center gap-xs">
                                        <Clock size={16} /> {event.time}
                                    </div>
                                    <div className="flex items-center gap-xs">
                                        <MapPin size={16} /> {event.location}
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <Link to={`/events/${event.id}`}>
                                    <Button>View Details</Button>
                                </Link>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default EventList;
