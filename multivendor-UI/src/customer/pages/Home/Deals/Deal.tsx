  import React from 'react';
import DealCard from './DealCard';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useAppSelector } from '../../../../State/Store';

const Deal = () => {
  const {homeCategory} = useAppSelector(store=>store)
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed:500,  
    // responsive: [
    //   {
    //     breakpoint: 1024,
    //     settings: { slidesToShow: 2 }
    //   },
    //   {
    //     breakpoint: 640,
    //     settings: { slidesToShow: 1 }
    //   }
    // ]
  };

  return (
    <div className="py-5 lg:px-20">
      <Slider {...settings}>
        {homeCategory.homePageDate?.deals.map((item:any, index:any) => (
          <div key={index} className="p-2 w-full">
            <DealCard item={item} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Deal;
