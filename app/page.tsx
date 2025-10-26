import EventCard from './components/EventCard'
import ExploreBtn from './components/ExploreBtn'

const events = [
  { 
    image: '/images/event1.png',
    title: 'Tech Innovators Summit 2025',
    slug: 'tech-innovators-summit-2025',
    location: 'Chennai, IN',
    date: 'Nov 10, 2025',
    time: '10:00 AM'
  },
  { 
    image: '/images/event2.png',
    title: 'AI & Machine Learning Expo',
    slug: 'ai-ml-expo',
    location: 'Bengaluru, IN',
    date: 'Dec 02, 2025',
    time: '02:30 PM'
  },
  { 
    image: '/images/event3.png',
    title: 'Cloud Computing Conference',
    slug: 'cloud-computing-conference',
    location: 'Hyderabad, IN',
    date: 'Jan 15, 2026',
    time: '06:00 PM'
  },
  { 
    image: '/images/event4.png',
    title: 'Startup Growth Hackathon',
    slug: 'startup-growth-hackathon',
    location: 'Mumbai, IN',
    date: 'Feb 05, 2026',
    time: '11:00 AM'
  },
  { 
    image: '/images/event5.png',
    title: 'Cybersecurity Awareness Workshop',
    slug: 'cybersecurity-awareness-workshop',
    location: 'Pune, IN',
    date: 'Mar 20, 2026',
    time: '04:00 PM'
  },
  { 
    image: '/images/event6.png',
    title: 'Green Tech Sustainability Fair',
    slug: 'green-tech-sustainability-fair',
    location: 'Kochi, IN',
    date: 'Apr 08, 2026',
    time: '09:30 AM'
  }
];



const page = () => {
  return (
    <section>
      <h1 className='text-center'>the place where all dev <br/> Explore the dev Events</h1>
      <p className='text-center mt-5'>Hackathon,meetups and conference</p>

      <ExploreBtn />

      <div className='mt-20 space-y-7'>
        <h3>featured events</h3>
        <ul className='events'>
          {events.map((event) => (
              <EventCard key={event.title} {...event} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default page
