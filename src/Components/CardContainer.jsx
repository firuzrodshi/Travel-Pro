import React, {  useContext } from 'react';
import { APIProvider } from './ContextAPI';
import Card from './Card';

const CardContainer = () => {
    const { AllTour} = useContext(APIProvider);
    return (
        <div className='w-full mx-auto my-[100px]'>
            <div className="w-1/5 mx-auto text-center">
                <h1 className='text-sm text-red-600 font-bold'>Featured Tours</h1>
                <h1 className='text-3xl font-bold'>Most Popular Tours</h1><br />
            </div>
            <div className="w-3/4 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {
                AllTour.slice(0, 6).map(tour => <Card key={tour._id} tour={tour}></Card>)
              }
            </div>
        </div>
    );
};

export default CardContainer;