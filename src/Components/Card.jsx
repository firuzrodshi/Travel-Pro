import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({tour}) => {
    const {country,description,image,name,id} = tour
    return (
        <div className="card bg-base-100 image-full w-full shadow-sm">
            <div className='relative'>
                <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>
                <img
                    className='w-full h-[300px] object-cover'
                    src={image}
                    alt={name} />
            </div>
            <div className="card-body">
                <h2 className="card-title">{country}</h2>
                <p>{description}</p>
                <div className="card-actions justify-end">
                    <Link to={`/tour/${id}`} className="btn bg-red-500 text-white">View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default Card;