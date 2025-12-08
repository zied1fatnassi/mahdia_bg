import { useParams } from 'react-router-dom';
import { Calendar, MapPin, Clock } from 'lucide-react';
import CommentSection from '../components/CommentSection';
import Card from '../components/Card';
import Button from '../components/Button';

const EventDetail = () => {
    const { id } = useParams();

    const event = {
        title: 'Web Dev Summit 2023',
        date: 'Nov 15, 2023',
        time: '10:00 AM - 04:00 PM',
        location: 'Online',
        description: 'Join us for the annual Web Dev Summit where we discuss the latest trends in web development.',
        agenda: [
            { time: '10:00 AM', title: 'Keynote Speech' },
            { time: '11:30 AM', title: 'The State of CSS' },
            { time: '01:00 PM', title: 'Lunch Break' },
            { time: '02:00 PM', title: 'JavaScript Frameworks Panel' },
        ]
    };

    return (
        <div className="container mt-lg">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
                <div className="lg:col-span-2">
                    <h1 className="text-3xl font-bold mb-md">{event.title}</h1>
                    <p className="text-lg text-muted mb-lg">{event.description}</p>

                    <h2 className="text-2xl font-bold mb-md">Agenda</h2>
                    <div className="flex flex-col gap-md mb-xl">
                        {event.agenda.map((item, index) => (
                            <div key={index} className="flex gap-md p-md bg-background rounded-lg border border-border">
                                <span className="font-bold min-w-[100px]">{item.time}</span>
                                <span>{item.title}</span>
                            </div>
                        ))}
                    </div>

                    <CommentSection />
                </div>

                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <h3 className="text-xl font-bold mb-md">Event Details</h3>
                        <div className="flex flex-col gap-md mb-lg">
                            <div className="flex items-center gap-sm">
                                <Calendar className="text-primary" />
                                <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-sm">
                                <Clock className="text-primary" />
                                <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-sm">
                                <MapPin className="text-primary" />
                                <span>{event.location}</span>
                            </div>
                        </div>
                        <Button className="w-full">Register Now</Button>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
