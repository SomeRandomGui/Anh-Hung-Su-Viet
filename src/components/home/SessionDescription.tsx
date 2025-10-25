'use client';

import { Book1, DocumentText, Gallery } from 'iconsax-react';

const cardData = [
  {
    title: 'Kiến thức chuyên sâu',
    description:
      'Nội dung được biên soạn bởi các chuyên gia.',
    icon: <DocumentText size='32' color='#FF8A65' variant='Bold' />,
  },
  {
    title: 'Học qua câu chuyện',
    description:
      'Học qua những câu chuyện đầy cảm hứng.',
    icon: <Book1 size='32' color='#FF8A65' variant='Bold' />,
  },
  {
    title: 'Tư liệu sống động',
    description:
      'Sử dụng video, bản đồ tương tác, tư liệu quý.',
    icon: <Gallery size='32' color='#FF8A65' variant='Bold' />,
  },
];

export default function SessionDescription() {
  return (
    <div className='w-full pb-4 md:pb-10 px-4 sm:px-6 lg:px-8 xl:px-20 mt-16 sm:mt-24 lg:mt-32'>
      <div className='max-w-[1200px] mx-auto'>
        <div className='font-semibold flex justify-center w-full text-[#212B36]'>
          <div className="bg-primary-light px-3 py-1 rounded-full">
            Tổng quan
          </div>
        </div>
        <div className='text-3xl my-3 text-center font-bold'>
          Tại sao nên học lịch sử cùng chúng tôi?
        </div>
        <div className='mt-1 text-center mb-6'>
          Nền tảng duy nhất giúp bạn tiếp cận lịch sử qua những câu chuyện hấp dẫn và tư liệu độc đáo.
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'>
          {cardData.map((card, index) => (
            <div
              key={index}
              className='p-12
                rounded-xl sm:rounded-2xl
                w-full bg-white'
            >
              {/* Header với icon và title */}
              {card.icon}
              <div className='text-2xl font-semibold my-2'>{card.title}</div>

              {/* Description */}
              <div className='text-sm sm:text-base leading-relaxed sm:text-left'>
                {card.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
