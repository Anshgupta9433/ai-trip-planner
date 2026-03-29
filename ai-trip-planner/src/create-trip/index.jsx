import { useNavigate } from 'react-router-dom';


import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { AI_PROMPT } from '../constants/options';

import { AIChatSession } from '../service/AIModal';
import { doc, setDoc } from "firebase/firestore"; 
import { db } from '../service/firebaseConfig';

const OnGenerateTrip = async () => {
    // 1. Check if user is logged in (we'll add Auth next)
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user) {
        console.log("Please Login First");
        return;
    }

    // 2. Simple Validation
    if (formData?.noOfDays > 5 && !formData?.location || !formData?.budget || !formData?.traveler) {
        alert("Please fill all details correctly");
        return;
    }

    const FINAL_PROMPT = AI_PROMPT
        .replace('{location}', formData?.location.label)
        .replace('{totalDays}', formData?.noOfDays)
        .replace('{traveler}', formData?.traveler)
        .replace('{budget}', formData?.budget);

    // 3. Call AI
    const result = await AIChatSession.sendMessage(FINAL_PROMPT);
    console.log(result?.response?.text());
    
    // 4. Save to Firebase
    const docId = Date.now().toString();
    await setDoc(doc(db, "AITrips", docId), {
        userSelection: formData,
        tripData: JSON.parse(result?.response?.text()),
        userEmail: user?.email,
        id: docId
    });
};

<button 
  onClick={OnGenerateTrip}
  className='bg-black text-white p-3 px-10 rounded-lg font-bold'>
  Generate Trip
</button>