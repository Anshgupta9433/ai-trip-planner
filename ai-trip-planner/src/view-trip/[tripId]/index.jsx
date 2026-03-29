import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../service/firebaseConfig'

function Viewtrip() {
    const { tripId } = useParams();
    const [trip, setTrip] = useState([]);

    useEffect(() => {
        tripId && GetTripData();
    }, [tripId])

    const GetTripData = async () => {
        const docRef = doc(db, 'AITrips', tripId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            console.log("Document data:", docSnap.data());
            setTrip(docSnap.data());
        } else {
            console.log("No such document!");
        }
    }

    return (
        <div className='p-10 md:px-20 lg:px-44 xl:px-56'>
            {/* Information Section */}
            <div className='my-5'>
                <h2 className='font-bold text-3xl'>{trip?.userSelection?.location?.label}</h2>
                <div className='flex gap-5 mt-3'>
                    <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>📅 {trip?.userSelection?.noOfDays} Days</h2>
                    <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>💰 {trip?.userSelection?.budget} Budget</h2>
                    <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>🥂 No. Of Traveler: {trip?.userSelection?.traveler} </h2>
                </div>
            </div>

            {/* Hotel Recommendations Section */}
            <h2 className='font-bold text-xl mt-10'>Hotel Recommendation</h2>
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-5'>
                {trip?.tripData?.hotels?.map((hotel, index) => (
                    <div key={index} className='hover:scale-105 transition-all cursor-pointer border rounded-xl p-3'>
                        <img src="/placeholder.jpg" className='rounded-xl' />
                        <div className='my-2 flex flex-col gap-2'>
                            <h2 className='font-medium'>{hotel?.hotelName}</h2>
                            <h2 className='text-xs text-gray-500'>📍 {hotel?.hotelAddress}</h2>
                            <h2 className='text-sm font-semibold'>💰 {hotel?.price}</h2>
                            <h2 className='text-sm'>⭐ {hotel?.rating} stars</h2>
                        </div>
                    </div>
                ))}
            </div>

            {/* Itinerary Section */}
            <h2 className='font-bold text-xl mt-10'>Daily Itinerary</h2>
            <div className='mt-5'>
                {trip?.tripData?.itinerary?.map((item, index) => (
                    <div key={index} className='mt-5'>
                        <h2 className='font-medium text-lg'>Day {item.day}</h2>
                        <div className='grid md:grid-cols-2 gap-5'>
                            {item.plan.map((place, index) => (
                                <div key={index} className='border p-3 rounded-xl flex gap-5 hover:shadow-md cursor-pointer'>
                                    <img src="/placeholder.jpg" className='w-[130px] h-[130px] rounded-xl object-cover' />
                                    <div>
                                        <h2 className='font-bold text-lg'>{place.placeName}</h2>
                                        <p className='text-sm text-gray-400'>{place.placeDetails}</p>
                                        <h2 className='mt-2 text-blue-500 text-sm'>🕙 {place.timeToVisit}</h2>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Viewtrip