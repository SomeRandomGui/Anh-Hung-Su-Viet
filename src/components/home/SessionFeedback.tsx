'use client';

import CardFeedback from '@/components/home/component-home/CardFeedback';
import { useEffect, useState } from 'react';
import { getReviewHomeAPI } from '@/modules/courses/infrastructure/review.api';
import { Review } from '@/modules/courses/domain/types';

export default function SessionFeedback() {
  const [feedback, setFeedback] = useState<Review[]>([]);

  useEffect(() => {
    const getCategory = async () => {
      const response = await getReviewHomeAPI();
      console.log(response.data);
      if (response.data && response.data.length > 0) {
        setFeedback(response.data);
      }
    };
    getCategory();
  }, []);

  return (
    <div className='flex flex-col pt-28 items-center'>
      <div className='max-w-[1200px] mx-auto'>
        <div className='text-[#212B36] w-full flex justify-center text-center'>
          <div className="bg-primary-light w-max px-3 py-1 rounded-full">
            Nhận xét và đánh giá
          </div>
        </div>
        <div className='text-center font-semibold text-3xl mt-2'>
          Học viên nói gì về chúng tôi
        </div>
        <div className='text-center font-normal mt-2'>
          Lắng nghe những chia sẻ chân thực từ học viên và phụ huynh.
        </div>
        <div className='mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'>
          {feedback &&
            feedback.length > 0 &&
            feedback.slice(0, 3).map(it => (
              <div key={it.id} className='w-full'>
                <CardFeedback feedback={it} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
