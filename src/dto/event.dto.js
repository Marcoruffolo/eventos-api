export const EventDTO = (event) => {
    return {
        id: event._id,
        title: event.title,
        description: event.description,
        category: event.category,
        date: event.date,
        location: event.location,
        capacity: event.capacity,
        price: event.price,
        image: event.image,
        status: event.status,
        organizer: event.organizer
    }
}