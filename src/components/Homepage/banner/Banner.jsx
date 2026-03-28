import React from 'react';
import bannerIMG from '../../../assets/bg-shadow.png'

const Banner = () => {
    return (
        <div> 
            <img src={bannerIMG} alt=""  className='min-h-[50vh] bg-gra-to-r from-black-200 to bg-red-200 container mx-auto'/>
        </div>
    );
};

export default Banner;